import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  tone?: 'blue' | 'teal' | 'amber' | 'slate';
  showPercent?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  tone = 'blue',
  showPercent = true,
}) => {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));

  const fills: Record<NonNullable<ProgressBarProps['tone']>, string> = {
    blue: 'bg-[#1D4ED8]',
    teal: 'bg-[#0D9488]',
    amber: 'bg-amber-600',
    slate: 'bg-slate-600',
  };

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-xs mb-1.5">
          {label ? <span className="font-medium text-slate-700">{label}</span> : <span />}
          {showPercent && (
            <span className="font-mono tabular-nums font-medium text-slate-600">
              {pct}%
            </span>
          )}
        </div>
      )}
      <div
        className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-200 ${fills[tone]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
