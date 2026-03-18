
import React, { useState } from 'react';
import { 
  Truck, 
  Map as MapIcon, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRightLeft,
  Navigation,
  Activity,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { ShipmentMovement } from '../types';

const mockTransits = [
  {
    id: 'TR-8821',
    declarationId: 'DEC-2026-001',
    origin: 'ميناء صحار (عمان)',
    destination: 'ميناء جبل علي (دبي)',
    currentLocation: 'منفذ حتا الحدودي',
    status: 'IN_TRANSIT',
    sealIntact: true,
    startTime: '2026-03-18T06:00:00Z',
    eta: '2026-03-18T14:00:00Z',
    progress: 65,
    riskScore: 25,
    movements: [
      { id: 'm1', from: 'ميناء صحار', to: 'منفذ الوجاجة', status: 'COMPLETED', transportType: 'TRUCK', sealIntact: true, arrivalTime: '2026-03-18T07:30:00Z' },
      { id: 'm2', from: 'منفذ الوجاجة', to: 'منفذ حتا', status: 'COMPLETED', transportType: 'TRUCK', sealIntact: true, arrivalTime: '2026-03-18T09:15:00Z' },
      { id: 'm3', from: 'منفذ حتا', to: 'جبل علي', status: 'IN_TRANSIT', transportType: 'TRUCK', sealIntact: true }
    ]
  },
  {
    id: 'TR-9912',
    declarationId: 'DEC-2026-002',
    origin: 'ميناء خورفكان',
    destination: 'ميناء جبل علي',
    currentLocation: 'طريق الشارقة - دبي',
    status: 'DELAYED',
    sealIntact: false,
    startTime: '2026-03-18T05:00:00Z',
    eta: '2026-03-18T11:00:00Z',
    progress: 80,
    riskScore: 85,
    movements: [
      { id: 'm1', from: 'خورفكان', to: 'دبي', status: 'DELAYED', transportType: 'TRUCK', sealIntact: false, arrivalTime: '2026-03-18T10:00:00Z' }
    ]
  },
  {
    id: 'TR-5521',
    declarationId: 'DEC-2026-003',
    origin: 'مطار دبي الدولي',
    destination: 'المنطقة الحرة بجبل علي',
    currentLocation: 'شارع الشيخ زايد',
    status: 'IN_TRANSIT',
    sealIntact: true,
    startTime: '2026-03-18T10:30:00Z',
    eta: '2026-03-18T12:00:00Z',
    progress: 40,
    riskScore: 15,
    movements: [
      { id: 'm1', from: 'مطار دبي', to: 'جبل علي', status: 'IN_TRANSIT', transportType: 'TRUCK', sealIntact: true }
    ]
  }
];

const transitPerformanceData = [
  { route: 'صحار - جبل علي', avgTime: 320, current: 345 },
  { route: 'خورفكان - جبل علي', avgTime: 180, current: 240 },
  { route: 'المطار - جبل علي', avgTime: 90, current: 85 },
  { route: 'الغويفات - جبل علي', avgTime: 480, current: 510 },
];

export const TransitDashboardView: React.FC = () => {
  const [selectedTransit, setSelectedTransit] = useState(mockTransits[0]);

  return (
    <div className="space-y-6 pb-20" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <Truck className="text-blue-600" size={28} />
            لوحة تتبع العبور (Transit Dashboard)
          </h2>
          <p className="text-sm text-slate-500 mt-1">مراقبة حركة الشحنات بين المراكز الجمركية والمنافذ الحدودية</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="بحث عن رقم عبور..." 
              className="bg-white border border-slate-200 rounded-xl py-2 pr-10 pl-4 text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <TransitStatCard label="إجمالي الرحلات النشطة" value="124" icon={<Navigation className="text-blue-500" />} trend="+12" />
        <TransitStatCard label="تنبيهات كسر الرصاص" value="3" icon={<ShieldAlert className="text-red-500" />} trend="+1" isAlert />
        <TransitStatCard label="رحلات متأخرة" value="8" icon={<Clock className="text-amber-500" />} trend="-2" />
        <TransitStatCard label="متوسط زمن العبور" value="4.2h" icon={<Activity className="text-emerald-500" />} trend="-15m" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Transits List */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">الرحلات النشطة</h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {mockTransits.map((transit) => (
              <div 
                key={transit.id}
                onClick={() => setSelectedTransit(transit)}
                className={`p-4 border-b border-slate-50 cursor-pointer transition-colors ${
                  selectedTransit.id === transit.id ? 'bg-blue-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{transit.id}</p>
                    <p className="text-[10px] text-slate-400">بيان: {transit.declarationId}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    transit.status === 'DELAYED' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {transit.status === 'DELAYED' ? 'متأخر' : 'في الطريق'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-600 mb-3">
                  <MapIcon size={12} className="text-slate-400" />
                  <span>{transit.origin} ← {transit.destination}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>التقدم</span>
                    <span>{transit.progress}%</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${transit.status === 'DELAYED' ? 'bg-red-500' : 'bg-blue-500'}`}
                      style={{ width: `${transit.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transit Details & Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-800">تفاصيل رحلة العبور: {selectedTransit.id}</h3>
                  {selectedTransit.riskScore > 70 && (
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-[10px] font-bold animate-pulse">
                      مخاطر عالية
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500">الحالة الحالية: {selectedTransit.currentLocation}</p>
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-400">الوقت المتوقع للوصول (ETA)</p>
                <p className="text-lg font-bold text-blue-600">
                  {new Date(selectedTransit.eta).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Route Visualization */}
            <div className="relative py-10 mb-10">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>
              <div className="relative flex justify-between items-center">
                {selectedTransit.movements.map((move, i) => (
                  <div key={i} className="relative z-10 flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md ${
                      move.status === 'COMPLETED' ? 'bg-emerald-500 text-white' :
                      move.status === 'IN_TRANSIT' ? 'bg-blue-600 text-white animate-pulse' :
                      'bg-slate-200 text-slate-400'
                    }`}>
                      {move.status === 'COMPLETED' ? <CheckCircle2 size={18} /> : <Navigation size={18} />}
                    </div>
                    <div className="mt-3 text-center">
                      <p className="text-[10px] font-bold text-slate-700">{move.from}</p>
                      {move.arrivalTime && (
                        <p className="text-[9px] text-blue-500 font-mono mt-1">
                          {new Date(move.arrivalTime).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      )}
                      {!move.sealIntact && (
                        <div className="mt-2 flex items-center justify-center gap-1 text-[8px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                          <AlertTriangle size={10} />
                          رصاص مكسور
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <div className="relative z-10 flex flex-col items-center flex-1">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md bg-slate-100 text-slate-400">
                    <MapIcon size={18} />
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-[10px] font-bold text-slate-400">{selectedTransit.destination}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Factors for Transit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">تحليل المخاطر (Transit Risk)</h4>
                <div className="space-y-4">
                  <RiskFactorRow label="سلامة الرصاص الجمركي" status={selectedTransit.sealIntact ? 'SAFE' : 'CRITICAL'} />
                  <RiskFactorRow label="الالتزام بالمسار المحدد" status="SAFE" />
                  <RiskFactorRow label="التوقفات غير المبررة" status={selectedTransit.status === 'DELAYED' ? 'WARNING' : 'SAFE'} />
                  <RiskFactorRow label="تطابق البيانات (Manifest)" status="SAFE" />
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <h4 className="text-xs font-bold text-blue-400 uppercase mb-4 tracking-wider">تنبيهات ذكية</h4>
                <div className="space-y-3">
                  {selectedTransit.status === 'DELAYED' && (
                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center shrink-0">
                        <Clock size={16} />
                      </div>
                      <p className="text-[10px] text-red-800 leading-relaxed">
                        تأخير غير مبرر في منطقة "الشارقة - دبي". تم رصد توقف لمدة 45 دقيقة خارج المسار المعتمد.
                      </p>
                    </div>
                  )}
                  {!selectedTransit.sealIntact && (
                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center shrink-0">
                        <ShieldAlert size={16} />
                      </div>
                      <p className="text-[10px] text-red-800 leading-relaxed">
                        تنبيه: كسر في الرصاص الجمركي رقم (S-9921). يجب التفتيش الفوري عند الوصول.
                      </p>
                    </div>
                  )}
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <ArrowRightLeft size={16} />
                    </div>
                    <p className="text-[10px] text-blue-800 leading-relaxed">
                      تم ربط بيانات البيان الجمركي (DEC-2026-001) مع مانيفست الشحن بنجاح.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Chart */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">مقارنة أداء المسارات (دقيقة)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={transitPerformanceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="route" type="category" tick={{ fill: '#64748b', fontSize: 10 }} width={120} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="avgTime" name="المتوسط" fill="#e2e8f0" radius={[0, 4, 4, 0]} barSize={12} />
                  <Bar dataKey="current" name="الحالي" radius={[0, 4, 4, 0]} barSize={12}>
                    {transitPerformanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.current > entry.avgTime ? '#EF4444' : '#10B981'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function TransitStatCard({ label, value, icon, trend, isAlert }: { label: string, value: string, icon: React.ReactNode, trend: string, isAlert?: boolean }) {
  return (
    <div className={`bg-white rounded-3xl p-6 border border-slate-200 shadow-sm ${isAlert ? 'ring-2 ring-red-100' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
          {icon}
        </div>
        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
          trend.startsWith('+') ? (isAlert ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600') : 'bg-emerald-100 text-emerald-600'
        }`}>
          {trend}
        </span>
      </div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{label}</p>
    </div>
  );
}

function RiskFactorRow({ label, status }: { label: string, status: 'SAFE' | 'WARNING' | 'CRITICAL' }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-[10px] text-slate-600 font-medium">{label}</span>
      <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
        status === 'SAFE' ? 'bg-emerald-100 text-emerald-700' :
        status === 'WARNING' ? 'bg-amber-100 text-amber-700' :
        'bg-red-100 text-red-700'
      }`}>
        {status === 'SAFE' ? 'آمن' : status === 'WARNING' ? 'تنبيه' : 'حرج'}
      </span>
    </div>
  );
}
