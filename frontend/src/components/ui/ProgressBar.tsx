import { clsx } from 'clsx';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  showPercentage?: boolean;
  className?: string;
}

const barColors: Record<string, string> = {
  default: 'bg-[#1E63D6]',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
};

export function ProgressBar({ value, max = 100, label, variant = 'default', showPercentage, className }: ProgressBarProps) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={clsx('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
          {showPercentage && <span className="text-sm text-gray-500">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        <div
          className={clsx('h-full rounded-full transition-all duration-500 ease-out', barColors[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
