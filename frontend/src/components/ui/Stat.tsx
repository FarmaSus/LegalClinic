import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

export interface StatProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: { value: number; isPositive: boolean };
  className?: string;
  iconColor?: string;
  iconBg?: string;
}

export function Stat({ icon: Icon, label, value, trend, className, iconColor, iconBg }: StatProps) {
  return (
    <div className={clsx('bg-white rounded-xl border border-gray-200/80 p-5 shadow-sm', className)}>
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium text-gray-500 truncate">{label}</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-gray-900">{value}</p>
          {trend && (
            <div className="mt-1.5 flex items-center gap-1">
              {trend.isPositive ? (
                <TrendingUp className="size-3.5 text-emerald-600" />
              ) : (
                <TrendingDown className="size-3.5 text-red-600" />
              )}
              <span className={clsx('text-xs font-semibold', trend.isPositive ? 'text-emerald-600' : 'text-red-600')}>
                {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-gray-400">vs mês anterior</span>
            </div>
          )}
        </div>
        <div className={clsx('shrink-0 rounded-xl p-2.5', iconBg || 'bg-blue-50')}>
          <Icon className={clsx('size-5', iconColor || 'text-blue-600')} />
        </div>
      </div>
    </div>
  );
}
