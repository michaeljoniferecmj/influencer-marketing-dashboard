import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, Loader2, Clock, Ban } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  conclusion?: string | null;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, conclusion, size = 'md' }: StatusBadgeProps) {
  const getConfig = () => {
    if (status === 'in_progress')
      return {
        label: 'Running',
        icon: Loader2,
        className: 'bg-pipeline-running/10 text-pipeline-running border-pipeline-running/30',
        iconClass: 'animate-spin',
      };
    if (status === 'queued')
      return {
        label: 'Queued',
        icon: Clock,
        className: 'bg-pipeline-queued/10 text-pipeline-queued border-pipeline-queued/30',
        iconClass: '',
      };
    if (conclusion === 'success')
      return {
        label: 'Success',
        icon: CheckCircle2,
        className: 'bg-pipeline-success/10 text-pipeline-success border-pipeline-success/30',
        iconClass: '',
      };
    if (conclusion === 'failure')
      return {
        label: 'Failed',
        icon: XCircle,
        className: 'bg-pipeline-failure/10 text-pipeline-failure border-pipeline-failure/30',
        iconClass: '',
      };
    if (conclusion === 'cancelled')
      return {
        label: 'Cancelled',
        icon: Ban,
        className:
          'bg-pipeline-cancelled/10 text-pipeline-cancelled border-pipeline-cancelled/30',
        iconClass: '',
      };
    return {
      label: conclusion || status,
      icon: Clock,
      className: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
      iconClass: '',
    };
  };

  const config = getConfig();
  const Icon = config.icon;
  const isSmall = size === 'sm';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-medium',
        isSmall ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs',
        config.className,
      )}
    >
      <Icon className={cn(isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5', config.iconClass)} />
      {config.label}
    </span>
  );
}
