import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatDistanceToNow } from 'date-fns';
import { GitBranch, GitCommit, ExternalLink } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDuration } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function PipelinesPage({
  searchParams,
}: {
  searchParams: { status?: string; page?: string };
}) {
  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const status = searchParams.status;

  const where: Record<string, unknown> = {};
  if (status && status !== 'all') where.conclusion = status;

  const [runs, total] = await Promise.all([
    prisma.pipelineRun.findMany({
      where,
      include: { stages: true },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.pipelineRun.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);
  const filters = ['all', 'success', 'failure', 'cancelled'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Pipelines</h1>
        <p className="text-sm text-slate-400 mt-1">All workflow runs</p>
      </div>

      <div className="flex gap-2">
        {filters.map((f) => (
          <Link
            key={f}
            href={`/pipelines?status=${f}`}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
              (status || 'all') === f
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                : 'border-slate-700 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Link>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Workflow</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Status</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Branch</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Commit</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Duration</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Time</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {runs.map((run) => (
              <tr key={run.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-5 py-3">
                  <Link
                    href={`/pipelines/${run.id}`}
                    className="text-sm font-medium text-slate-200 hover:text-white"
                  >
                    {run.workflowName}
                    {run.author && (
                      <span className="text-xs text-slate-500 ml-2">by {run.author}</span>
                    )}
                  </Link>
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={run.status} conclusion={run.conclusion} size="sm" />
                </td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <GitBranch className="w-3 h-3" /> {run.branch}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                    <GitCommit className="w-3 h-3" /> {run.commitSha.slice(0, 7)}
                  </span>
                </td>
                <td className="px-5 py-3 text-xs text-slate-400">
                  {formatDuration(run.duration)}
                </td>
                <td className="px-5 py-3 text-xs text-slate-500">
                  {formatDistanceToNow(run.createdAt, { addSuffix: true })}
                </td>
                <td className="px-5 py-3">
                  {run.htmlUrl && (
                    <a
                      href={run.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-slate-400"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {runs.length === 0 && (
          <div className="px-5 py-16 text-center text-sm text-slate-500">
            No pipeline runs found. Push code to trigger pipelines.
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <Link
              key={i + 1}
              href={`/pipelines?page=${i + 1}&status=${status || 'all'}`}
              className={`px-3 py-1 text-xs rounded-lg border ${
                page === i + 1
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'border-slate-700 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {i + 1}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
