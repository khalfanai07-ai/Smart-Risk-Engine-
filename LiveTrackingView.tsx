import React from 'react';
import { 
  ShieldAlert, 
  Clock, 
  Package, 
  Bell, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Zap, 
  Activity, 
  Map as MapIcon,
  ArrowRight,
  Lightbulb,
  CheckCircle2,
  ChevronLeft,
  Users
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { DubaiMap } from './DubaiMap';
import { StatCard } from './StatCard';
import { ShipmentDetails, RiskHotspot, ActionItem } from '../types';

const delayTrendsData = [
  { name: '08:00', delay: 12 },
  { name: '10:00', delay: 25 },
  { name: '12:00', delay: 45 },
  { name: '14:00', delay: 30 },
  { name: '16:00', delay: 55 },
  { name: '18:00', delay: 40 },
  { name: '20:00', delay: 20 },
];

const riskHeatmapData = [
  { name: 'منفذ حتا', risk: 85, color: '#ef4444' },
  { name: 'جبل علي', risk: 45, color: '#f59e0b' },
  { name: 'مطار دبي', risk: 30, color: '#10b981' },
  { name: 'الوجاجة', risk: 75, color: '#f97316' },
  { name: 'ميناء راشد', risk: 20, color: '#10b981' },
];

const mockHotspots: RiskHotspot[] = [
  { id: '1', name: 'منفذ حتا', x: 85, y: 70, intensity: 90, type: 'CONGESTION', description: 'ازدحام شديد في حركة الشاحنات' },
  { id: '2', name: 'جبل علي', x: 25, y: 45, intensity: 40, type: 'SECURITY', description: 'تدقيق أمني مكثف' },
];

interface ExecutionItemProps {
  item: {
    id: string;
    title: string;
    assignee: string;
    deadline: string;
    status: 'COMPLETED' | 'PENDING';
    priority: 'HIGH' | 'CRITICAL';
  };
}

const ExecutionItem: React.FC<ExecutionItemProps> = ({ item }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
      <div className="flex items-center gap-4">
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
          item.status === 'COMPLETED' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 text-transparent'
        }`}>
          <CheckCircle2 size={14} />
        </div>
        <div>
          <h5 className={`text-sm font-bold ${item.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {item.title}
          </h5>
          <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <Users size={10} />
              {item.assignee}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={10} />
              {item.deadline}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
          item.priority === 'CRITICAL' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
        }`}>
          {item.priority === 'CRITICAL' ? 'حرج' : 'عالي'}
        </span>
        <button className="p-2 text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

const executionItems = [
  { id: 'E1', title: 'تفعيل الممر الأخضر (حتا)', assignee: 'فريق العمليات', deadline: '2024-03-18', status: 'PENDING', priority: 'CRITICAL' },
  { id: 'E2', title: 'تفتيش شحنات الإلكترونيات', assignee: 'مركز جبل علي', deadline: '2024-03-18', status: 'COMPLETED', priority: 'HIGH' },
  { id: 'E3', title: 'تحديث القائمة السوداء', assignee: 'إدارة الاستخبارات', deadline: '2024-03-19', status: 'PENDING', priority: 'HIGH' },
];

export function ExecutiveDashboardView() {
  return (
    <div className="space-y-6 pb-10" dir="rtl">
      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="متوسط درجة المخاطر" 
          value="42%" 
          icon={<ShieldAlert className="text-red-500" />} 
          trend="+5%" 
          description="ارتفاع طفيف في المخاطر الإقليمية"
        />
        <StatCard 
          label="متوسط زمن التأخير" 
          value="38 دقيقة" 
          icon={<Clock className="text-amber-500" />} 
          trend="+12%" 
          description="بسبب الازدحام في منفذ حتا"
        />
        <StatCard 
          label="إجمالي الشحنات (24h)" 
          value="12,450" 
          icon={<Package className="text-blue-500" />} 
          trend="+3%" 
          description="نمو مستقر في حركة التجارة"
        />
        <StatCard 
          label="التنبيهات النشطة" 
          value="18" 
          icon={<Bell className="text-red-600" />} 
          trend="+2" 
          description="تتطلب تدخل فوري"
        />
      </section>

      {/* Main Visuals: Heatmap & Map */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500" />
            خريطة حرارة المخاطر (Risk Heatmap)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskHeatmapData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="risk" radius={[0, 4, 4, 0]}>
                  {riskHeatmapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">تحليل التوزيع</p>
            <p className="text-xs text-slate-700 leading-relaxed">
              يتركز الخطر الأكبر حالياً في <span className="font-bold text-red-600">منفذ حتا</span> بنسبة 85% نتيجة لزيادة الانحرافات في المسارات المخططة.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <MapIcon size={18} className="text-blue-600" />
              تتبع الشحنات المباشر (Executive Map)
            </h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                1,240 شحنة نشطة
              </span>
            </div>
          </div>
          <DubaiMap hotspots={mockHotspots} />
        </div>
      </section>

      {/* Trends & Risk Shipments */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" />
              اتجاهات التأخير (Delay Trends)
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-[10px] text-slate-500">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                المتوسط المعتاد
              </div>
              <div className="flex items-center gap-1 text-[10px] text-amber-500">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                اليوم
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={delayTrendsData}>
                <defs>
                  <linearGradient id="colorDelay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Area type="monotone" dataKey="delay" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorDelay)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600" />
            متابعة تنفيذ القرارات (Execution Tracking)
          </h3>
          <div className="space-y-4">
            {executionItems.map(item => (
              <ExecutionItem key={item.id} item={item} />
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-slate-800 transition-colors">
            فتح مركز متابعة القرارات
          </button>
        </div>
      </section>

      {/* Realtime Alerts & AI Recommendations */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Bell size={18} className="text-red-600" />
            تنبيهات فورية (Realtime Feed)
          </h3>
          <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
            <AlertItem 
              type="CRITICAL" 
              title="انحراف مسار شحنة CN4-8821" 
              time="منذ دقيقتين" 
              description="تم رصد خروج الشحنة عن المسار المعتمد بمسافة 15 كم."
            />
            <AlertItem 
              type="WARNING" 
              title="ازدحام في منفذ حتا" 
              time="منذ 10 دقائق" 
              description="وقت الانتظار يتجاوز 120 دقيقة حالياً."
            />
            <AlertItem 
              type="INFO" 
              title="تحديث نظام EDI" 
              time="منذ ساعة" 
              description="تمت مزامنة بيانات 400 شحنة جديدة مع جمارك عمان."
            />
          </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Zap size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-600 rounded-xl">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-2xl font-bold">توصيات الذكاء الاصطناعي (AI Insights)</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
                    <TrendingUp size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded">أولوية عالية</span>
                </div>
                <h4 className="font-bold mb-2">توقع ازدحام حرج</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  "ارتفاع المخاطر في مسار عمان → حتا بنسبة 35%. يتوقع النظام تأخيراً يصل لـ 4 ساعات خلال المساء."
                </p>
                <div className="mt-4 flex items-center gap-2 text-blue-400 text-[10px] font-bold">
                  <span>اتخاذ إجراء وقائي</span>
                  <ChevronLeft size={14} />
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">تحسين أداء</span>
                </div>
                <h4 className="font-bold mb-2">تفعيل الممر الأخضر التلقائي</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  "بناءً على سجل الامتثال، يمكن تحويل 15% من شحنات المواد الغذائية للمسار السريع لتقليل الضغط."
                </p>
                <div className="mt-4 flex items-center gap-2 text-blue-400 text-[10px] font-bold">
                  <span>تطبيق التوصية</span>
                  <ChevronLeft size={14} />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                      U{i}
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400">3 خبراء يراجعون هذه التوصيات حالياً</p>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors">
                فتح مركز التحليل المتقدم
                <ArrowRight size={18} className="rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function RiskShipmentItem({ id, risk, status }: { id: string, risk: number, status: string }) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
          risk > 90 ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
        }`}>
          {risk}%
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">{id}</p>
          <p className="text-[10px] text-slate-400">{status}</p>
        </div>
      </div>
      <ChevronLeft size={16} className="text-slate-300" />
    </div>
  );
}

function AlertItem({ type, title, time, description }: { type: 'CRITICAL' | 'WARNING' | 'INFO', title: string, time: string, description: string }) {
  const colors = {
    CRITICAL: 'bg-red-50 border-red-100 text-red-800',
    WARNING: 'bg-amber-50 border-amber-100 text-amber-800',
    INFO: 'bg-blue-50 border-blue-100 text-blue-800'
  };

  return (
    <div className={`p-4 rounded-2xl border ${colors[type]} relative overflow-hidden`}>
      <div className="flex justify-between items-start mb-1">
        <h5 className="text-xs font-bold">{title}</h5>
        <span className="text-[9px] opacity-60">{time}</span>
      </div>
      <p className="text-[10px] leading-relaxed opacity-80">{description}</p>
    </div>
  );
}
