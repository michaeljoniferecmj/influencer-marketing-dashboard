'use client';

import { Rocket, Clock, RotateCcw, AlertTriangle } from 'lucide-react';

interface DORAMetricsProps {
  deploymentFrequency: number;
  leadTime: number;
  mttr: number;
  changeFailureRate: number;
}

function getRating(metric: string, value: number): { label: string; color: string } {
  if (metric === 'deploymentFrequency') {
    if (value >= 1) return { label: 'Elite', color: 'text-pipeline-success' };
    if (value >= 0.14) return { label: 'High', color: 'text-blue-400' };
    if (value >= 0.03) return { label: 'Medium', color: 'text-amber-400' };
    return { label: 'Low', color: 'text-pipeline-failure' };
  }
  if (metric === 'leadTime') {
    if (value < 60) return { label: 'Elite', color: 'text-pipeline-success' };
    if (value < 1440) return { label: 'High', color: 'text-blue-400' };
    if (value < 10080) return { label: 'Medium', color: 'text-amber-400' };
    return { label: 'Low', color: 'text-pipeline-failure' };
  }
  if (metric === 'mttr') {
    if (value < 60) return { label: 'Elite', color: 'text-pipeline-success' };
    if (value < 1440) return { label: 'High', color: 'text-blue-400' };
    return { label: 'Needs Work', color: 'text-pipeline-failure' };
  }
  if (metric === 'changeFailureRate') {
    if (value < 5) return { label: 'Elite', color: 'text-pipeline-success' };
    if (value < 15) return { label: 'High', color: 'text-blue-400' };
    if (value < 30) return { label: 'Medium', color: 'text-amber-400' };
    return { label: 'Low', color: 'text-pipeline-failure' };
  }
  return { label: 'N/A', color: 'text-slate-400' };
}

export function DORAMetrics({ deploymentFrequency, leadTime, mttr, changeFailureRate }: DORAMetricsProps) {
  const metrics = [
    {
      key: 'deploymentFrequency',
      label: 'Deployment Frequency',
      value: `${deploymentFrequency}/day`,
      numValue: deploymentFrequency,
      icon: Rocket,
      description: 'How often code is deployed to production',
    },
    {
      key: 'leadTime',
      label: 'Lead Time',
      value: `${leadTime} min`,
      numValue: leadTime,
      icon: Clock,
      description: 'Time from commit to production',
    },
    {
      key: 'mttr',
      label: 'Mean Time to Recovery',
      value: `${mttr} min`,
      numValue: mttr,
      icon: RotateCcw,
      description: 'Time to recover from failures',
    },
    {
      key: 'changeFailureRate',
      label: 'Change Failure Rate',
      value: `${changeFailureRate}%`,
      numValue: changeFailureRate,
      icon: AlertTriangle,
      description: 'Percentage of deployments causing failures',
    },
  ];

  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-medium text-slate-400 mb-4">DORA Metrics</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const rating = getRating(metric.key, metric.numValue);

          return (
            <div key={metric.key} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-medium text-slate-300">{metric.label}</span>
              </div>
              <p className="text-xl font-bold text-white mb-1">{metric.value}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-500">{metric.description}</span>
                <span className={`text-[10px] font-semibold ${rating.color}`}>{rating.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
