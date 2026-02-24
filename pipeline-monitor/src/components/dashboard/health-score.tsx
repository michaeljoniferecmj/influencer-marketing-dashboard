'use client';

interface HealthScoreProps {
  score: number;
}

export function HealthScore({ score }: HealthScoreProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color =
    score >= 90
      ? '#22c55e'
      : score >= 70
        ? '#f59e0b'
        : score >= 50
          ? '#f97316'
          : '#ef4444';

  return (
    <div className="glass-card p-6 flex flex-col items-center justify-center">
      <h3 className="text-sm font-medium text-slate-400 mb-4">Pipeline Health</h3>
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            className="text-slate-800"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke={color}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="text-3xl font-bold text-white">{score}</span>
            <span className="text-sm text-slate-400 block">/ 100</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">Last 30 days success rate</p>
    </div>
  );
}
