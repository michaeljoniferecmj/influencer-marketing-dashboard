import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import {
  GitBranch,
  GitCommit,
  Clock,
  User,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Loader2,
} from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDuration } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function PipelineDetailPage({ params }: { params: { id: string } }) {
  const run = await prisma.pipelineRun.findUnique({
    where: { id: params.id },
    include: {
      stages: {
        include: { steps: { orderBy: { number: 'asc' } } },
        orderBy: { startedAt: 'asc' },
      },
    },
  });

  if (!run) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{run.workflowName}</h1>
          <p className="text-sm text-slate-400 mt-1">Run #{run.githubRunId}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={run.status} conclusion={run.conclusion} />
          {run.htmlUrl && (
            <a
              href={run.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
            >
              View on GitHub <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <GitBranch className="w-3.5 h-3.5" /> Branch
          </div>
          <p className="text-sm font-medium text-white">{run.branch}</p>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <GitCommit className="w-3.5 h-3.5" /> Commit
          </div>
          <p className="text-sm font-mono text-white">{run.commitSha.slice(0, 12)}</p>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Clock className="w-3.5 h-3.5" /> Duration
          </div>
          <p className="text-sm font-medium text-white">{formatDuration(run.duration)}</p>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <User className="w-3.5 h-3.5" /> Author
          </div>
          <p className="text-sm font-medium text-white">{run.author || 'Unknown'}</p>
        </div>
      </div>

      {run.commitMessage && (
        <div className="glass-card p-4">
          <p className="text-xs text-slate-400 mb-1">Commit Message</p>
          <p className="text-sm text-slate-200">{run.commitMessage}</p>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Pipeline Stages</h2>
        <div className="space-y-3">
          {run.stages.map((stage) => (
            <div key={stage.id} className="glass-card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/50">
                <div className="flex items-center gap-3">
                  {stage.conclusion === 'success' && (
                    <CheckCircle2 className="w-5 h-5 text-pipeline-success" />
                  )}
                  {stage.conclusion === 'failure' && (
                    <XCircle className="w-5 h-5 text-pipeline-failure" />
                  )}
                  {!stage.conclusion && stage.status === 'in_progress' && (
                    <Loader2 className="w-5 h-5 text-pipeline-running animate-spin" />
                  )}
                  {!stage.conclusion && stage.status !== 'in_progress' && (
                    <Clock className="w-5 h-5 text-slate-500" />
                  )}
                  <span className="text-sm font-medium text-slate-200">{stage.name}</span>
                  <StatusBadge status={stage.status} conclusion={stage.conclusion} size="sm" />
                </div>
                <span className="text-xs text-slate-400">{formatDuration(stage.duration)}</span>
              </div>

              {stage.steps.length > 0 && (
                <div className="px-5 py-2 divide-y divide-slate-800/30">
                  {stage.steps.map((step) => (
                    <div key={step.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-600 w-5 text-right">
                          {step.number}
                        </span>
                        {step.conclusion === 'success' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-pipeline-success" />
                        )}
                        {step.conclusion === 'failure' && (
                          <XCircle className="w-3.5 h-3.5 text-pipeline-failure" />
                        )}
                        {!step.conclusion && (
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                        )}
                        <span className="text-xs text-slate-300">{step.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {run.stages.length === 0 && (
            <div className="glass-card p-8 text-center text-sm text-slate-500">
              No stage details available yet. Job data will appear when the pipeline monitor
              receives webhook events.
            </div>
          )}
        </div>
      </div>

      {run.startedAt && (
        <div className="glass-card p-4">
          <h3 className="text-xs text-slate-400 mb-2">Timeline</h3>
          <div className="flex gap-6 text-xs text-slate-300">
            <div>
              <span className="text-slate-500">Started: </span>
              {format(run.startedAt, 'PPpp')}
            </div>
            {run.completedAt && (
              <div>
                <span className="text-slate-500">Completed: </span>
                {format(run.completedAt, 'PPpp')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
