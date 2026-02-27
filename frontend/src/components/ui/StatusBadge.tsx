import { clsx } from 'clsx';

export interface StatusConfig {
  label: string;
  className: string;
}

export interface StatusBadgeProps {
  status: string;
  statusMap: Record<string, StatusConfig>;
  fallbackLabel?: string;
  fallbackClassName?: string;
  className?: string;
}

export function StatusBadge({ status, statusMap, fallbackLabel, fallbackClassName, className }: StatusBadgeProps) {
  const config = statusMap[status];
  const label = config?.label ?? fallbackLabel ?? status;
  const badgeClass = config?.className ?? fallbackClassName ?? 'bg-gray-100 text-gray-600';

  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', badgeClass, className)}>
      {label}
    </span>
  );
}
