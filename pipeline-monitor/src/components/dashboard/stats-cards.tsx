'use client';

import { Activity, CheckCircle2, Clock, Rocket } from 'lucide-react';
import { formatDuration } from '@/lib/utils';

interface StatsCardsProps {
  totalRuns: number;
  successRate: number;
  avgDuration: number;
  deploymentsToday: number;
}

const cards = [
  {
    key: 'totalRuns',
    label: 'Total Runs',
    icon: Activity,
    color: 'text-blue-400',
    bg: 'from-blue-500/20 to-blue-600/5',
  },
  {
    key: 'successRate',
    label: 'Success Rate',
    icon: CheckCircle2,
    color: 'text-emerald-400',
    bg: 'from-emerald-500/20 to-emerald-600/5',
    suffix: '%',
  },
  {
    key: 'avgDuration',
    label: 'Avg Duration',
    icon: Clock,
    color: 'text-amber-400',
    bg: 'from-amber-500/20 to-amber-600/5',
    format: true,
  },
  {
    key: 'deploymentsToday',
    label: 'Deploys Today',
    icon: Rocket,
    color: 'text-purple-400',
    bg: 'from-purple-500/20 to-purple-600/5',
  },
];

export function StatsCards({ totalRuns, successRate, avgDuration, deploymentsToday }: StatsCardsProps) {
  const values: Record<string, number> = { totalRuns, successRate, avgDuration, deploymentsToday };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const value = values[card.key];
        const display = card.format ? formatDuration(value) : `${value}${card.suffix || ''}`;

        return (
          <div
            key={card.key}
            className="glass-card p-5 bg-gradient-to-br hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">{card.label}</span>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${card.bg}`}>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{display}</p>
          </div>
        );
      })}
    </div>
  );
}
