'use client';

import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { GitBranch, GitCommit, ExternalLink } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDuration } from '@/lib/utils';

interface Run {
  id: string;
  githubRunId: number;
  workflowName: string;
  status: string;
  conclusion: string | null;
  branch: string;
  commitSha: string;
  author: string | null;
  avatarUrl: string | null;
  htmlUrl: string | null;
  duration: number | null;
  createdAt: string;
}

interface RecentRunsProps {
  runs: Run[];
}

export function RecentRuns({ runs }: RecentRunsProps) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-slate-300">Recent Pipeline Runs</h3>
          <Link href="/pipelines" className="text-xs text-blue-400 hover:text-blue-300">
            View all
          </Link>
        </div>
      </div>
      <div className="divide-y divide-slate-800/50">
        {runs.map((run) => (
          <Link
            key={run.id}
            href={`/pipelines/${run.id}`}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-800/30 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-slate-200 truncate">
                  {run.workflowName}
                </span>
                <StatusBadge status={run.status} conclusion={run.conclusion} size="sm" />
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  {run.branch}
                </span>
                <span className="flex items-center gap-1">
                  <GitCommit className="w-3 h-3" />
                  {run.commitSha.slice(0, 7)}
                </span>
                {run.author && <span>by {run.author}</span>}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-slate-400">{formatDuration(run.duration)}</p>
              <p className="text-[10px] text-slate-500">
                {formatDistanceToNow(new Date(run.createdAt), { addSuffix: true })}
              </p>
            </div>
            {run.htmlUrl && (
              <ExternalLink className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
            )}
          </Link>
        ))}
        {runs.length === 0 && (
          <div className="px-5 py-10 text-center text-sm text-slate-500">
            No pipeline runs yet. Push code to trigger your first pipeline.
          </div>
        )}
      </div>
    </div>
  );
}
