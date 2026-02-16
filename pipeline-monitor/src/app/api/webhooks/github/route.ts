import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { sseManager } from '@/lib/sse';
import { notifyPullRequest, notifyWorkflowRun } from '@/lib/discord';
import { getProjectConfig } from '@/lib/config';

export const dynamic = 'force-dynamic';

async function verifySignature(payload: string, signature: string | null): Promise<boolean> {
  const cfg = await getProjectConfig();
  const secret = cfg.webhookSecret || process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) {
    console.error('Webhook secret is not configured - rejecting all webhooks');
    return false;
  }
  if (!signature) return false;

  const hmac = crypto.createHmac('sha256', secret);
  const digest = 'sha256=' + hmac.update(payload).digest('hex');
  const sig = Buffer.from(signature);
  const dig = Buffer.from(digest);
  if (sig.length !== dig.length) return false;
  return crypto.timingSafeEqual(dig, sig);
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('x-hub-signature-256');
  const event = request.headers.get('x-github-event');

  if (!(await verifySignature(body, signature))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  await prisma.webhookLog.create({
    data: { event: event || (payload.event as string) || 'unknown', payload: body },
  });

  try {
    if (event === 'workflow_run' || payload.event === 'workflow_run') {
      await handleWorkflowRun(payload);
    } else if (event === 'workflow_job' || payload.event === 'workflow_jobs') {
      await handleWorkflowJobs(payload);
    } else if (event === 'pull_request') {
      await handlePullRequest(payload);
    } else if (payload.event === 'deployment_stage' || payload.event === 'deployment_completed') {
      await handleDeploymentEvent(payload);
    } else if (payload.event === 'job_completed') {
      await handleJobEvent(payload);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}

async function handleWorkflowRun(payload: Record<string, unknown>) {
  const run = payload.workflow_run as Record<string, unknown>;
  if (!run) return;

  const startedAt = run.run_started_at ? new Date(run.run_started_at as string) : null;
  const completedAt =
    run.status === 'completed' && run.updated_at ? new Date(run.updated_at as string) : null;
  const duration =
    startedAt && completedAt
      ? Math.round((completedAt.getTime() - startedAt.getTime()) / 1000)
      : null;

  const actor = run.actor as Record<string, string> | undefined;
  const pullRequests = run.pull_requests as Array<Record<string, unknown>> | undefined;
  const pr = pullRequests?.[0] as Record<string, unknown> | undefined;

  const data = {
    workflowName: run.name as string,
    status: run.status as string,
    conclusion: (run.conclusion as string) || null,
    branch: (run.head_branch as string) || 'unknown',
    commitSha: (run.head_sha as string) || '',
    author: actor?.login || null,
    avatarUrl: actor?.avatar_url || null,
    htmlUrl: (run.html_url as string) || null,
    event: (run.event as string) || null,
    prNumber: pr ? (pr.number as number) : null,
    prTitle: null,
    startedAt,
    completedAt,
    duration,
  };

  const pipelineRun = await prisma.pipelineRun.upsert({
    where: { githubRunId: run.id as number },
    update: data,
    create: { githubRunId: run.id as number, ...data },
  });

  sseManager.broadcast('pipeline_update', pipelineRun);

  // Send Discord notification for completed workflows
  if (run.status === 'completed') {
    await notifyWorkflowRun({
      workflowName: data.workflowName,
      status: data.status,
      conclusion: data.conclusion,
      branch: data.branch,
      author: data.author,
      avatarUrl: data.avatarUrl,
      htmlUrl: data.htmlUrl,
      prNumber: data.prNumber,
      prTitle: data.prTitle,
      duration: data.duration,
      commitSha: data.commitSha,
      event: data.event,
    });
  }
}

async function handleWorkflowJobs(payload: Record<string, unknown>) {
  const runId = payload.run_id as number;
  const jobs = payload.jobs as Array<Record<string, unknown>>;
  if (!runId || !jobs) return;

  const pipelineRun = await prisma.pipelineRun.findUnique({
    where: { githubRunId: runId },
  });
  if (!pipelineRun) return;

  for (const job of jobs) {
    const startedAt = job.started_at ? new Date(job.started_at as string) : null;
    const completedAt = job.completed_at ? new Date(job.completed_at as string) : null;
    const duration =
      startedAt && completedAt
        ? Math.round((completedAt.getTime() - startedAt.getTime()) / 1000)
        : null;

    const stageData = {
      name: job.name as string,
      status: job.status as string,
      conclusion: (job.conclusion as string) || null,
      startedAt,
      completedAt,
      duration,
      runId: pipelineRun.id,
    };

    const stage = await prisma.stage.upsert({
      where: { githubJobId: job.id as number },
      update: stageData,
      create: { githubJobId: job.id as number, ...stageData },
    });

    const steps = job.steps as Array<Record<string, unknown>> | undefined;
    if (steps) {
      for (const step of steps) {
        await prisma.step.upsert({
          where: {
            id: `${stage.id}-${step.number}`,
          },
          update: {
            name: step.name as string,
            status: step.status as string,
            conclusion: (step.conclusion as string) || null,
          },
          create: {
            id: `${stage.id}-${step.number}`,
            number: step.number as number,
            name: step.name as string,
            status: step.status as string,
            conclusion: (step.conclusion as string) || null,
            stageId: stage.id,
          },
        });
      }
    }
  }

  sseManager.broadcast('stages_update', { runId, jobCount: jobs.length });
}

async function handleDeploymentEvent(payload: Record<string, unknown>) {
  const runId = payload.run_id as number;
  if (!runId) return;

  sseManager.broadcast('deployment', {
    stage: payload.stage,
    status: payload.status,
    environment: payload.environment,
    version: payload.version,
    runId,
  });
}

async function handleJobEvent(payload: Record<string, unknown>) {
  sseManager.broadcast('job_update', {
    workflow: payload.workflow,
    job: payload.job,
    status: payload.status,
    runId: payload.run_id,
  });
}

async function handlePullRequest(payload: Record<string, unknown>) {
  const pr = payload.pull_request as Record<string, unknown>;
  const action = payload.action as string;
  const repository = payload.repository as Record<string, unknown>;

  if (!pr || !action) return;

  // Determine if PR was merged
  const isMerged = pr.merged === true;
  const prAction = isMerged ? 'merged' : action;

  // Only notify for these actions
  if (!['opened', 'closed', 'reopened', 'merged'].includes(prAction)) {
    return;
  }

  const user = pr.user as Record<string, string> | undefined;
  const head = pr.head as Record<string, unknown> | undefined;
  const base = pr.base as Record<string, unknown> | undefined;

  await notifyPullRequest({
    action: prAction as 'opened' | 'closed' | 'reopened' | 'merged',
    prNumber: pr.number as number,
    prTitle: pr.title as string,
    prUrl: pr.html_url as string,
    author: user?.login || 'unknown',
    authorAvatar: user?.avatar_url,
    branch: (head?.ref as string) || 'unknown',
    baseBranch: (base?.ref as string) || 'main',
    description: (pr.body as string) || undefined,
    repository: (repository.full_name as string) || 'unknown/unknown',
  });
}
