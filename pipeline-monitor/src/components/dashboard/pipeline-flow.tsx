'use client';

import { CheckCircle2, XCircle, Loader2, Code2, TestTube2, Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Stage {
  name: string;
  status: 'success' | 'failure' | 'running' | 'pending';
}

interface PipelineFlowProps {
  stages?: Stage[];
}

const defaultStages: Stage[] = [
  { name: 'Build', status: 'success' },
  { name: 'Test', status: 'success' },
  { name: 'Deploy', status: 'running' },
];

const stageIcons = {
  Build: Code2,
  Test: TestTube2,
  Deploy: Rocket,
};

export function PipelineFlow({ stages = defaultStages }: PipelineFlowProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-medium text-slate-400 mb-6">Pipeline Flow</h3>
      <div className="flex items-center justify-between">
        {stages.map((stage, i) => {
          const StageIcon = stageIcons[stage.name as keyof typeof stageIcons] || Code2;
          const isLast = i === stages.length - 1;

          return (
            <div key={stage.name} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center border-2 transition-all',
                    stage.status === 'success' && 'border-pipeline-success bg-pipeline-success/10',
                    stage.status === 'failure' && 'border-pipeline-failure bg-pipeline-failure/10',
                    stage.status === 'running' && 'border-pipeline-running bg-pipeline-running/10',
                    stage.status === 'pending' && 'border-slate-700 bg-slate-800',
                  )}
                >
                  {stage.status === 'success' && (
                    <CheckCircle2 className="w-6 h-6 text-pipeline-success" />
                  )}
                  {stage.status === 'failure' && (
                    <XCircle className="w-6 h-6 text-pipeline-failure" />
                  )}
                  {stage.status === 'running' && (
                    <Loader2 className="w-6 h-6 text-pipeline-running animate-spin" />
                  )}
                  {stage.status === 'pending' && (
                    <StageIcon className="w-6 h-6 text-slate-500" />
                  )}
                </div>
                <span className="mt-2 text-xs font-medium text-slate-400">{stage.name}</span>
              </div>

              {!isLast && (
                <div className="flex-shrink-0 w-16 h-0.5 mx-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-slate-700" />
                  <div
                    className={cn(
                      'absolute inset-y-0 left-0 transition-all duration-500',
                      stage.status === 'success' && 'w-full bg-pipeline-success',
                      stage.status === 'running' &&
                        'w-1/2 bg-pipeline-running animate-flow',
                      stage.status === 'failure' && 'w-full bg-pipeline-failure',
                      stage.status === 'pending' && 'w-0',
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
