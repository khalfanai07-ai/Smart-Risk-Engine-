import React from 'react';

interface WatchlistCardProps {
  label: string;
  count: number;
  icon: React.ReactNode;
}

export const WatchlistCard: React.FC<WatchlistCardProps> = ({ label, count, icon }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
          {icon}
        </div>
        <span className="text-xs font-medium text-slate-700">{label}</span>
      </div>
      <span className="text-sm font-bold text-slate-800">{count}</span>
    </div>
  );
};
