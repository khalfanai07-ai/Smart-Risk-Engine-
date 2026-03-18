
import React from 'react';
import { 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Ship, 
  ArrowRightLeft,
  Calendar,
  BarChart3,
  Timer
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell
} from 'recharts';
import { motion } from 'motion/react';

const timePerformanceData = [
  { name: '00:00', avg: 45 },
  { name: '04:00', avg: 30 },
  { name: '08:00', avg: 120 },
  { name: '12:00', avg: 180 },
  { name: '16:00', avg: 150 },
  { name: '20:00', avg: 60 },
];

const portPerformance = [
  { name: 'جبل علي', clearance: 120, waiting: 45 },
  { name: 'مطار دبي', clearance: 45, waiting: 15 },
  { name: 'منفذ حتا', clearance: 90, waiting: 60 },
  { name: 'خورفكان', clearance: 110, waiting: 30 },
];

const slaData = [
  { name: 'On Time', value: 85, color: '#10B981' },
  { name: 'Delayed', value: 10, color: '#F59E0B' },
  { name: 'Critical', value: 5, color: '#EF4444' },
];

export const TimeAnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-20" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Timer className="text-blue-600" />
            تحليل الأداء الزمني (Time Analytics)
          </h2>
          <p className="text-sm text-slate-500">مراقبة زمن التخليص ومؤشرات الأداء اللوجستي</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
            <Calendar size={16} />
            آخر 24 ساعة
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <TimeStatCard 
          label="متوسط زمن التخليص" 
          value="115 دقيقة" 
          trend="-8%" 
          trendType="positive"
          icon={<Clock className="text-blue-600" />} 
        />
        <TimeStatCard 
          label="متوسط زمن الانتظار" 
          value="38 دقيقة" 
          trend="+12%" 
          trendType="negative"
          icon={<ArrowRightLeft className="text-amber-600" />} 
        />
        <TimeStatCard 
          label="شحنات متأخرة" 
          value="14" 
          trend="-2" 
          trendType="positive"
          icon={<AlertCircle className="text-red-600" />} 
        />
        <TimeStatCard 
          label="نسبة الالتزام (SLA)" 
          value="92.4%" 
          trend="+1.2%" 
          trendType="positive"
          icon={<CheckCircle2 className="text-emerald-600" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart: Peak Hours */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">أوقات الذروة (Peak Hours Analysis)</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
              <span className="text-[10px] text-slate-400">متوسط زمن التخليص (بالدقائق)</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timePerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="avg" 
                  stroke="#2563eb" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SLA Distribution */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">مؤشر الالتزام الزمني</h3>
          <div className="space-y-6">
            {slaData.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-600">{item.name}</span>
                  <span className="text-xs font-bold text-slate-800">{item.value}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    className="h-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">توقع ETA القادم</p>
            <p className="text-sm font-bold text-slate-700">تحسن متوقع بنسبة 5% في الساعات القادمة</p>
          </div>
        </div>
      </div>

      {/* Port Performance Comparison */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-800">أداء المنافذ (Port Comparison)</h3>
          <BarChart3 size={18} className="text-blue-600" />
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={portPerformance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="clearance" name="زمن التخليص" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="waiting" name="زمن الانتظار" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

interface TimeStatCardProps {
  label: string;
  value: string;
  trend: string;
  trendType: 'positive' | 'negative';
  icon: React.ReactNode;
}

const TimeStatCard: React.FC<TimeStatCardProps> = ({ label, value, trend, trendType, icon }) => {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 rounded-2xl">
          {icon}
        </div>
        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
          trendType === 'positive' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
        }`}>
          {trend}
        </span>
      </div>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
      <p className="text-xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
  );
};
