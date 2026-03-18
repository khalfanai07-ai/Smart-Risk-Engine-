import React from 'react';

interface IntelligenceItemProps {
  title: string;
  description: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const IntelligenceItem: React.FC<IntelligenceItemProps> = ({ title, description, severity }) => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
          severity === 'HIGH' ? 'bg-red-100 text-red-700' :
          severity === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
          'bg-emerald-100 text-emerald-700'
        }`}>
          {severity === 'HIGH' ? 'خطير' : severity === 'MEDIUM' ? 'متوسط' : 'تنبيه'}
        </span>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      <div className="mt-3 flex gap-2">
        <button className="text-[10px] font-bold text-blue-600 hover:underline">عرض التفاصيل</button>
        <button className="text-[10px] font-bold text-slate-400 hover:underline">تجاهل</button>
      </div>
    </div>
  );
};
