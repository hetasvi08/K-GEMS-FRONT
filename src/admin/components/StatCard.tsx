import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendUp }) => {
  return (
    <div className="bg-bg-card rounded-2xl shadow-sm border border-border-light p-6 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        <div className="p-2 bg-[#C9A46C]/10 rounded-lg">
          <Icon className="w-5 h-5 text-[#C9A46C]" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-heading font-semibold text-text-primary">{value}</p>
        {trend && (
          <span className={`text-xs font-medium tracking-wide ${trendUp ? 'text-status-success' : 'text-status-error'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
    </div>
  );
};
