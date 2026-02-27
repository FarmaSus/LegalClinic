import type { ReactNode, ComponentType } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export interface TabItem {
  id: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
  count?: number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
  children?: ReactNode;
  className?: string;
}

export function Tabs({ tabs, activeTabId, onTabChange, children, className }: TabsProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-0 border-b border-gray-200 overflow-x-auto" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={clsx(
                'relative flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors',
                isActive ? 'text-[#1E63D6]' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              {TabIcon && <TabIcon className="size-4" />}
              {tab.label}
              {tab.count !== undefined && (
                <span className={clsx(
                  'px-1.5 py-0.5 text-[11px] font-semibold rounded-full',
                  isActive ? 'bg-[#1E63D6]/10 text-[#1E63D6]' : 'bg-gray-100 text-gray-500'
                )}>
                  {tab.count}
                </span>
              )}
              {isActive && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1E63D6] rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </div>
      {children && <div className="pt-5">{children}</div>}
    </div>
  );
}
