import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number | null | undefined): string {
  if (!seconds) return '--';
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return `${hours}h ${remainingMins}m`;
}

export function getStatusColor(status: string, conclusion?: string | null): string {
  if (status === 'in_progress') return 'text-pipeline-running';
  if (status === 'queued') return 'text-pipeline-queued';
  if (conclusion === 'success') return 'text-pipeline-success';
  if (conclusion === 'failure') return 'text-pipeline-failure';
  if (conclusion === 'cancelled') return 'text-pipeline-cancelled';
  return 'text-gray-400';
}

export function getStatusBg(status: string, conclusion?: string | null): string {
  if (status === 'in_progress') return 'bg-pipeline-running/10 border-pipeline-running/30';
  if (status === 'queued') return 'bg-pipeline-queued/10 border-pipeline-queued/30';
  if (conclusion === 'success') return 'bg-pipeline-success/10 border-pipeline-success/30';
  if (conclusion === 'failure') return 'bg-pipeline-failure/10 border-pipeline-failure/30';
  if (conclusion === 'cancelled') return 'bg-pipeline-cancelled/10 border-pipeline-cancelled/30';
  return 'bg-gray-500/10 border-gray-500/30';
}
