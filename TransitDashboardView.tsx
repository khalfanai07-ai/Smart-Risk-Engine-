import React from 'react';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, trend }) => (
  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold">
        <TrendingUp size={12} />
        {trend}
      </div>
    </div>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
    <p className="text-xs text-slate-500 font-medium">{label}</p>
  </div>
);
