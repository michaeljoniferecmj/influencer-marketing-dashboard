import { Octokit } from '@octokit/rest';
import { getProjectConfig } from './config';

/**
 * Create an Octokit instance using the saved project config (DB → env fallback).
 */
async function getClient() {
  const cfg = await getProjectConfig();
  const token = cfg.githubToken || process.env.GITHUB_TOKEN;
  return {
    octokit: new Octokit({ auth: token || undefined }),
    owner: cfg.githubOwner || process.env.GITHUB_OWNER || '',
    repo: cfg.githubRepo || process.env.GITHUB_REPO || '',
  };
}

export async function getWorkflowRuns(page = 1, perPage = 20) {
  const { octokit, owner, repo } = await getClient();
  const { data } = await octokit.actions.listWorkflowRunsForRepo({
    owner,
    repo,
    page,
    per_page: perPage,
  });
  return data;
}

export async function getWorkflowRun(runId: number) {
  const { octokit, owner, repo } = await getClient();
  const { data } = await octokit.actions.getWorkflowRun({
    owner,
    repo,
    run_id: runId,
  });
  return data;
}

export async function getWorkflowJobs(runId: number) {
  const { octokit, owner, repo } = await getClient();
  const { data } = await octokit.actions.listJobsForWorkflowRun({
    owner,
    repo,
    run_id: runId,
  });
  return data;
}

export async function getRepoInfo() {
  const { octokit, owner, repo } = await getClient();
  const { data } = await octokit.repos.get({ owner, repo });
  return data;
}

export { getClient };
