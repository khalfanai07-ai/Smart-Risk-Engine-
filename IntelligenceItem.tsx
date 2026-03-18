import React from 'react';

interface CaseRowProps {
  id: string;
  shipment: string;
  date: string;
  status: string;
  investigator: string;
  onClick?: () => void;
}

export const CaseRow: React.FC<CaseRowProps> = ({ id, shipment, date, status, investigator, onClick }) => {
  const getStatusStyle = (s: string) => {
    switch (s) {
      case 'INVESTIGATING': return 'bg-blue-100 text-blue-700';
      case 'OPEN': return 'bg-amber-100 text-amber-700';
      case 'CLOSED': return 'bg-emerald-100 text-emerald-700';
      case 'ESCALATED': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusLabel = (s: string) => {
    switch (s) {
      case 'INVESTIGATING': return 'قيد التحقيق';
      case 'OPEN': return 'مفتوحة';
      case 'CLOSED': return 'مغلقة';
      case 'ESCALATED': return 'تصعيد';
      default: return s;
    }
  };

  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-6 py-4 text-sm font-bold text-slate-800">{id}</td>
      <td className="px-6 py-4 text-sm text-blue-600 font-medium">{shipment}</td>
      <td className="px-6 py-4 text-xs text-slate-500">{date}</td>
      <td className="px-6 py-4">
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${getStatusStyle(status)}`}>
          {getStatusLabel(status)}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-slate-700">{investigator}</td>
      <td className="px-6 py-4">
        <button 
          onClick={onClick}
          className="text-xs font-bold text-blue-600 hover:underline"
        >
          إدارة
        </button>
      </td>
    </tr>
  );
};
