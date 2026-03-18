import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Ship, 
  Package, 
  Bell, 
  Search, 
  Menu, 
  MessageSquare, 
  Send, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRightLeft,
  Map as MapIcon,
  User,
  ChevronDown,
  ShieldAlert,
  Fingerprint,
  FileSearch,
  Activity,
  AlertTriangle,
  Gavel,
  History,
  Info,
  Cpu,
  Truck,
  Zap,
  Eye,
  Lightbulb,
  Users,
  ArrowRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { DubaiMap } from './components/DubaiMap';
import { LiveRiskFeed } from './components/LiveRiskFeed';
import { StatCard } from './components/StatCard';
import { IntelligenceItem } from './components/IntelligenceItem';
import { WatchlistCard } from './components/WatchlistCard';
import { CaseRow } from './components/CaseRow';
import { NavItem } from './components/NavItem';
import { RiskEngineView } from './components/RiskEngineView';
import { TimeAnalyticsView } from './components/TimeAnalyticsView';
import { TransitDashboardView } from './components/TransitDashboardView';
import { LiveTrackingView } from './components/LiveTrackingView';
import { SmartObserverView } from './components/SmartObserverView';
import { ExecutiveDashboardView } from './components/ExecutiveDashboardView';
import { MeetingManagementView } from './components/MeetingManagementView';
import { getCustomsAssistantResponse } from './services/geminiService';
import { ShipmentDetails, RiskLevel, ActionType, IntelligenceAlert, Case, RiskHotspot } from './types';
import { calculateRisk, getIntelligenceAlerts } from './services/riskService';

// Mock Data
const statsData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 700 },
];

const riskDistributionData = [
  { name: 'منخفض', value: 65, color: '#10B981' },
  { name: 'متوسط', value: 25, color: '#F59E0B' },
  { name: 'عالي', value: 10, color: '#EF4444' },
];

const intelligenceTrends = [
  { name: 'W1', cases: 12 },
  { name: 'W2', cases: 18 },
  { name: 'W3', cases: 15 },
  { name: 'W4', cases: 25 },
  { name: 'W5', cases: 32 },
  { name: 'W6', cases: 28 },
];

const mockHotspots: RiskHotspot[] = [
  { id: 'h1', name: 'Jebel Ali Area', x: 85, y: 215, intensity: 80, type: 'SMUGGLING' },
  { id: 'h2', name: 'Hatta Border', x: 355, y: 225, intensity: 60, type: 'CONGESTION' },
  { id: 'h3', name: 'Airport Cargo', x: 265, y: 115, intensity: 45, type: 'SECURITY' },
  { id: 'h4', name: 'Strait of Hormuz (Transit)', x: 380, y: 50, intensity: 95, type: 'GEOPOLITICAL', description: 'توترات ملاحية متزايدة' },
];

const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

interface Message {
  role: 'user' | 'model';
  text: string;
}

type AppView = 'DASHBOARD' | 'SHIPMENTS' | 'INTELLIGENCE' | 'CASES' | 'RISK_ENGINE' | 'TIME_ANALYTICS' | 'TRANSIT_DASHBOARD' | 'LIVE_TRACKING' | 'SMART_OBSERVER' | 'EXECUTIVE_DASHBOARD' | 'MEETINGS';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('DASHBOARD');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'مرحباً 👋 أنا المراقب الذكي الجمركي. لقد تم تحديثي بمحرك المخاطر (Risk Engine) وأنظمة الاستخبارات الجمركية. كيف أقدر أساعدك اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeShipment, setActiveShipment] = useState<ShipmentDetails | null>(null);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.toUpperCase().startsWith('CN4')) {
      const baseShipment: Partial<ShipmentDetails> = {
        id: query,
        type: 'GREEN_CORRIDOR',
        origin: 'سلطنة عمان (ميناء صحار)',
        destination: 'ميناء جبل علي',
        company: 'Oman Logistics Co',
        goodsType: 'Vegetables',
        weight: 12000,
        value: 45000,
        frequency: 15,
        timestamps: {
          arrival: '2026-03-18T08:30:00Z',
          gateIn: '2026-03-18T09:15:00Z',
          waitingDuration: 45,
          performanceStatus: 'ON_TIME'
        },
        compliance: {
          sanctionCheck: 'PASSED',
          ultimateBeneficiary: 'Oman Food Group',
          restrictedEntityMatch: false
        },
        movements: [
          { id: 'm1', from: 'ميناء صحار', to: 'منفذ الوجاجة', status: 'COMPLETED', transportType: 'TRUCK', sealIntact: true, arrivalTime: '2026-03-18T07:00:00Z' },
          { id: 'm2', from: 'منفذ الوجاجة', to: 'منفذ حتا', status: 'COMPLETED', transportType: 'TRUCK', sealIntact: true, arrivalTime: '2026-03-18T08:15:00Z' },
          { id: 'm3', from: 'منفذ حتا', to: 'جبل علي', status: 'IN_TRANSIT', transportType: 'TRUCK', sealIntact: true }
        ]
      };
      
      const risk = calculateRisk(baseShipment);
      const intel = getIntelligenceAlerts(baseShipment);

      setActiveShipment({
        ...baseShipment as ShipmentDetails,
        currentLocation: 'منفذ حتا الحدودي',
        status: 'قيد الفحص الجمركي',
        riskAssessment: risk,
        intelligenceAlerts: intel,
        alerts: [
          '⚠️ الشحنة حالياً في مرحلة التحقق من الرصاص الجمركي (حسب CN4)',
          '⚠️ يجب التأكد من تطابق بوليصة الشحن مع المانيفست',
          '🌍 تنبيه: الشحنة تمر عبر مسار مراقب جيو-سياسياً'
        ],
        steps: [
          { label: 'وصول الشحنة لعمان', status: 'completed', description: 'تم الاستلام في ميناء صحار', time: '06:00 AM' },
          { label: 'بيان عبور جمركي', status: 'completed', description: 'تم تنظيم البيان في عمان', time: '07:15 AM' },
          { label: 'ترصيص الشحنة', status: 'completed', description: 'وضع الرصاص الجمركي (Custom Seal)', time: '07:45 AM' },
          { label: 'منفذ الوجاجة', status: 'completed', description: 'تم التحقق من سلامة الرصاص', time: '08:15 AM' },
          { label: 'منفذ حتا', status: 'current', description: 'فحص المستندات والأجهزة (Screening)', time: '09:15 AM' },
          { label: 'جبل علي', status: 'pending', description: 'التفريغ والتخليص النهائي' },
        ]
      });
    } else if (query.toUpperCase().startsWith('CN3')) {
      const baseShipment: Partial<ShipmentDetails> = {
        id: query,
        type: 'DIRECT_TRANSFER',
        origin: 'ميناء خورفكان',
        destination: 'ميناء جبل علي',
        company: 'Global Traders X',
        goodsType: 'Electronics',
        weight: 500,
        value: 1500000,
        frequency: 1,
        timestamps: {
          arrival: '2026-03-18T07:00:00Z',
          gateIn: '2026-03-18T10:30:00Z',
          waitingDuration: 210, // 3.5 hours (Delayed)
          performanceStatus: 'DELAYED'
        },
        compliance: {
          sanctionCheck: 'FAILED',
          ultimateBeneficiary: 'Unknown Entity Z',
          restrictedEntityMatch: true
        },
        movements: [
          { id: 'm1', from: 'خورفكان', to: 'دبي', status: 'DELAYED', transportType: 'TRUCK', sealIntact: false, arrivalTime: '2026-03-18T10:00:00Z' }
        ]
      };

      const risk = calculateRisk(baseShipment);
      const intel = getIntelligenceAlerts(baseShipment);

      setActiveShipment({
        ...baseShipment as ShipmentDetails,
        currentLocation: 'طريق الشارقة - دبي',
        status: 'نقل مباشر (Bonded)',
        riskAssessment: risk,
        intelligenceAlerts: intel,
        alerts: [
          '✅ نقل مباشر إلى جبل علي بدون تخليص مبدئي (حسب CN3)',
          '⚠️ تأكد من ربط بيانات المانيفست عبر دبي تريد',
          '🔴 تنبيه: زمن الانتظار تجاوز المتوسط بنسبة 40%',
          '🚨 تحذير: رصد كسر في الرصاص الجمركي أثناء النقل'
        ],
        steps: [
          { label: 'تفريغ الحاويات', status: 'completed', description: 'ميناء خورفكان', time: '05:00 AM' },
          { label: 'تحميل الشاحنات', status: 'completed', description: 'نقل بري مباشر', time: '06:30 AM' },
          { label: 'عبور جمركي بالضمان', status: 'current', description: 'تحت وضع العبور الجمركي', time: '10:30 AM' },
          { label: 'وصول جبل علي', status: 'pending', description: 'الاستلام في الساحات المخصصة' },
          { label: 'التخليص النهائي', status: 'pending', description: 'إصدار إذن التسليم' },
        ]
      });
    } else {
      setActiveShipment(null);
    }
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const response = await getCustomsAssistantResponse(userMessage, history);
      setMessages(prev => [...prev, { role: 'model', text: response || 'عذراً، حدث خطأ ما.' }]);
      
      // Smart Trigger: If user asks about a specific ID, trigger search
      const match = userMessage.match(/(CN3|CN4)-\d+/i);
      if (match) {
        handleSearch(match[0]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'عذراً، واجهت مشكلة في الاتصال.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans" dir="rtl">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-l border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
            <Ship size={24} />
          </div>
          <span className="font-bold text-lg text-slate-800">جمارك دبي</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="لوحة التحكم" active={activeView === 'DASHBOARD'} onClick={() => setActiveView('DASHBOARD')} />
          <NavItem icon={<TrendingUp size={20} />} label="لوحة التنفيذيين" active={activeView === 'EXECUTIVE_DASHBOARD'} onClick={() => setActiveView('EXECUTIVE_DASHBOARD')} />
          <NavItem icon={<Eye size={20} />} label="المراقب الذكي" active={activeView === 'SMART_OBSERVER'} onClick={() => setActiveView('SMART_OBSERVER')} />
          <NavItem icon={<Users size={20} />} label="الاجتماعات" active={activeView === 'MEETINGS'} onClick={() => setActiveView('MEETINGS')} />
          <NavItem icon={<MapIcon size={20} />} label="التتبع المباشر" active={activeView === 'LIVE_TRACKING'} onClick={() => setActiveView('LIVE_TRACKING')} />
          <NavItem icon={<Cpu size={20} />} label="محرك المخاطر" active={activeView === 'RISK_ENGINE'} onClick={() => setActiveView('RISK_ENGINE')} />
          <NavItem icon={<Clock size={20} />} label="الأداء الزمني" active={activeView === 'TIME_ANALYTICS'} onClick={() => setActiveView('TIME_ANALYTICS')} />
          <NavItem icon={<Truck size={20} />} label="تتبع العبور" active={activeView === 'TRANSIT_DASHBOARD'} onClick={() => setActiveView('TRANSIT_DASHBOARD')} />
          <NavItem icon={<Package size={20} />} label="الشحنات" active={activeView === 'SHIPMENTS'} onClick={() => setActiveView('SHIPMENTS')} />
          <NavItem icon={<ShieldAlert size={20} />} label="الاستخبارات" active={activeView === 'INTELLIGENCE'} onClick={() => setActiveView('INTELLIGENCE')} />
          <NavItem icon={<Gavel size={20} />} label="إدارة القضايا" active={activeView === 'CASES'} onClick={() => setActiveView('CASES')} />
        </nav>

        <div className="mt-auto p-4 bg-blue-50 rounded-2xl">
          <p className="text-xs text-blue-600 font-semibold mb-1">المراقب الذكي</p>
          <p className="text-[10px] text-blue-400">متاح دائماً لخدمتكم</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4 lg:hidden">
            <Menu size={24} className="text-slate-600" />
            <span className="font-bold text-blue-600">جمارك دبي</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-2 text-slate-500">
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">لوحة تحكم المستخدم</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="مثال: CN4-123 أو CN3-456" 
                className="bg-slate-100 border-none rounded-full py-2 pr-10 pl-4 text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-2 border-r pr-4 border-slate-200">
              <div className="w-8 h-8 bg-slate-200 rounded-full overflow-hidden">
                <img src="https://picsum.photos/seed/user/100/100" alt="Profile" referrerPolicy="no-referrer" />
              </div>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {activeView === 'DASHBOARD' && (
            <>
              {/* Shipment Journey Section - Conditional */}
              <AnimatePresence>
                {activeShipment && (
                  <motion.section 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white rounded-3xl p-8 border-2 border-blue-500 shadow-xl"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                                activeShipment.type === 'GREEN_CORRIDOR' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                              }`}>
                                {activeShipment.type === 'GREEN_CORRIDOR' ? 'الممر الأخضر (CN4)' : 'نقل مباشر (CN3)'}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                                activeShipment.timestamps.performanceStatus === 'ON_TIME' ? 'bg-emerald-100 text-emerald-700' :
                                activeShipment.timestamps.performanceStatus === 'DELAYED' ? 'bg-amber-100 text-amber-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {activeShipment.timestamps.performanceStatus === 'ON_TIME' ? 'ضمن الوقت' :
                                 activeShipment.timestamps.performanceStatus === 'DELAYED' ? 'تأخير متوسط' :
                                 'تأخير حرج'}
                              </span>
                              <h2 className="text-2xl font-bold text-slate-800">رحلة الشحنة: {activeShipment.id}</h2>
                            </div>
                            <p className="text-sm text-slate-500">من {activeShipment.origin} إلى {activeShipment.destination}</p>
                            <p className="text-xs text-slate-400 mt-1">الشركة: {activeShipment.company} | البضاعة: {activeShipment.goodsType}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-left">
                              <p className="text-xs text-slate-400">الحالة الحالية</p>
                              <p className="font-bold text-blue-600">{activeShipment.status}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                              <ArrowRightLeft size={24} />
                            </div>
                          </div>
                        </div>

                        {/* Stepper */}
                        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 mb-8">
                          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden md:block"></div>
                          {activeShipment.steps.map((step, i) => (
                            <div key={i} className="relative z-10 flex flex-row md:flex-col items-center gap-4 md:gap-2 flex-1">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm ${
                                step.status === 'completed' ? 'bg-emerald-500 text-white' :
                                step.status === 'current' ? 'bg-blue-600 text-white animate-pulse' :
                                'bg-slate-200 text-slate-400'
                              }`}>
                                {step.status === 'completed' ? <CheckCircle2 size={18} /> : (i + 1)}
                              </div>
                              <div className="text-right md:text-center">
                                <p className={`text-xs font-bold ${step.status === 'current' ? 'text-blue-600' : 'text-slate-700'}`}>{step.label}</p>
                                <p className="text-[10px] text-slate-400 max-w-[120px]">{step.description}</p>
                                {step.time && <p className="text-[9px] font-mono text-blue-500 mt-1">{step.time}</p>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Risk Engine Side Panel */}
                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <ShieldAlert size={18} className="text-blue-600" />
                            محرك المخاطر
                          </h3>
                          <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                            activeShipment.riskAssessment?.level === 'HIGH' ? 'bg-red-100 text-red-700' :
                            activeShipment.riskAssessment?.level === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                            'bg-emerald-100 text-emerald-700'
                          }`}>
                            {activeShipment.riskAssessment?.level === 'HIGH' ? 'مخاطر عالية' :
                             activeShipment.riskAssessment?.level === 'MEDIUM' ? 'مخاطر متوسطة' :
                             'مخاطر منخفضة'}
                          </div>
                        </div>

                        <div className="mb-6">
                          <div className="flex justify-between items-end mb-2">
                            <span className="text-xs text-slate-500">درجة الخطورة</span>
                            <span className="text-2xl font-bold text-slate-800">{activeShipment.riskAssessment?.score}%</span>
                          </div>
                          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${activeShipment.riskAssessment?.score}%` }}
                              className={`h-full ${
                                (activeShipment.riskAssessment?.score || 0) > 70 ? 'bg-red-500' :
                                (activeShipment.riskAssessment?.score || 0) > 40 ? 'bg-amber-500' :
                                'bg-emerald-500'
                              }`}
                            />
                          </div>
                        </div>

                        {/* Time Metrics in Risk Panel */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                          <div className="bg-white p-3 rounded-xl border border-slate-100">
                            <p className="text-[9px] text-slate-400 uppercase font-bold">زمن الانتظار</p>
                            <p className="text-sm font-bold text-slate-800">{activeShipment.timestamps.waitingDuration || '--'} دقيقة</p>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-100">
                            <p className="text-[9px] text-slate-400 uppercase font-bold">زمن التخليص</p>
                            <p className="text-sm font-bold text-slate-800">{activeShipment.timestamps.clearanceDuration || '--'} دقيقة</p>
                          </div>
                        </div>

                        {/* Geopolitical Context */}
                        {activeShipment.riskAssessment?.geopoliticalContext && (
                          <div className="mb-6 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                            <p className="text-[10px] font-bold text-amber-700 uppercase mb-1 flex items-center gap-1">
                              <MapIcon size={12} />
                              السياق الجيوسياسي
                            </p>
                            <p className="text-xs text-amber-800">{activeShipment.riskAssessment.geopoliticalContext}</p>
                          </div>
                        )}

                        {/* Compliance Status */}
                        {activeShipment.compliance && (
                          <div className="mb-6 space-y-3">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">الامتثال والعقوبات</p>
                            <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] text-slate-500">فحص العقوبات</span>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                  activeShipment.compliance.sanctionCheck === 'PASSED' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {activeShipment.compliance.sanctionCheck === 'PASSED' ? 'مجتاز' : 'فشل'}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] text-slate-500">المستفيد النهائي</span>
                                <span className="text-[10px] font-bold text-slate-700">{activeShipment.compliance.ultimateBeneficiary}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Transit Movements */}
                        {activeShipment.movements && activeShipment.movements.length > 0 && (
                          <div className="mb-6 space-y-3">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">تتبع العبور (Inter-Customs)</p>
                            <div className="space-y-2">
                              {activeShipment.movements.map((move, i) => (
                                <div key={i} className="bg-white p-2 rounded-lg border border-slate-100 flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${
                                      move.status === 'COMPLETED' ? 'bg-emerald-500' :
                                      move.status === 'DELAYED' ? 'bg-red-500' : 'bg-blue-500'
                                    }`}></div>
                                    <span className="text-[10px] text-slate-600">{move.from} ← {move.to}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {!move.sealIntact && (
                                      <span className="text-[8px] bg-red-100 text-red-600 px-1 rounded font-bold">رصاص مكسور</span>
                                    )}
                                    <span className="text-[9px] font-mono text-slate-400">{move.status}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="space-y-3">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">الإجراء المقترح</p>
                          <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              activeShipment.riskAssessment?.action === 'PHYSICAL_INSPECTION' ? 'bg-red-50 text-red-600' :
                              activeShipment.riskAssessment?.action === 'DOCUMENT_AUDIT' ? 'bg-amber-50 text-amber-600' :
                              'bg-emerald-50 text-emerald-600'
                            }`}>
                              {activeShipment.riskAssessment?.action === 'PHYSICAL_INSPECTION' ? <Fingerprint size={18} /> :
                               activeShipment.riskAssessment?.action === 'DOCUMENT_AUDIT' ? <FileSearch size={18} /> :
                               <CheckCircle2 size={18} />}
                            </div>
                            <p className="text-xs font-bold text-slate-700">
                              {activeShipment.riskAssessment?.action === 'PHYSICAL_INSPECTION' ? 'تفتيش فعلي + تنبيه' :
                               activeShipment.riskAssessment?.action === 'DOCUMENT_AUDIT' ? 'تدقيق مستندي' :
                               'مرور سريع (Auto Clearance)'}
                            </p>
                          </div>
                        </div>

                        {/* Intelligence Alerts in Risk Panel */}
                        {activeShipment.intelligenceAlerts.length > 0 && (
                          <div className="mt-6 pt-6 border-t border-slate-200">
                            <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-3">تنبيهات استخباراتية 🚨</p>
                            <div className="space-y-2">
                              {activeShipment.intelligenceAlerts.map((alert, i) => (
                                <div key={i} className="p-2 bg-red-50 border border-red-100 rounded-lg">
                                  <p className="text-[10px] font-bold text-red-800">{alert.message}</p>
                                  <p className="text-[9px] text-red-600 mt-0.5">{alert.details}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>

              {/* Top Banner & Facilitation Widget */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-200">
                  <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">نظام الرقابة الجمركي الذكي</h1>
                    <p className="text-blue-100 max-w-md">دمج محرك المخاطر للاستخبارا مع المراكز الجمركية لضمان امن المنافذ وتسهيل التجارة المشروعة وتسهيل التجارة المشروعة..</p>
                    <div className="flex gap-4 mt-6">
                      <button 
                        onClick={() => setIsChatOpen(true)}
                        className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors"
                      >
                        <MessageSquare size={20} />
                        المساعد الاستخباراتي
                      </button>
                      <button className="bg-blue-500 text-white px-6 py-3 rounded-xl font-bold border border-blue-400 hover:bg-blue-400 transition-colors">
                        إدارة الحالات
                      </button>
                    </div>
                  </div>
                  <div className="absolute left-0 bottom-0 opacity-10 pointer-events-none">
                    <ShieldAlert size={300} />
                  </div>
                </div>

                {/* Risk Distribution Widget */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-800">توزيع المخاطر</h3>
                    <Activity size={18} className="text-blue-600" />
                  </div>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={riskDistributionData}
                          innerRadius={40}
                          outerRadius={60}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {riskDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {riskDistributionData.map((item, i) => (
                      <div key={i} className="text-center">
                        <p className="text-xs font-bold text-slate-800">{item.value}%</p>
                        <p className="text-[9px] text-slate-400">{item.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Middle Section: Map & Intelligence Trends */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-800">خريطة المخاطر (Risk Map)</h3>
                    <div className="flex gap-2">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                        <AlertTriangle size={12} />
                        Hotspots Detected
                      </span>
                    </div>
                  </div>
                  <DubaiMap 
                    activePort={activeShipment?.currentLocation === 'منفذ حتا الحدودي' ? 'hatta' : undefined} 
                    hotspots={mockHotspots}
                  />
                </div>

                <div className="space-y-6">
                  <LiveRiskFeed />
                  
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col h-[250px]">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-slate-800">اتجاهات الاستخبارات</h3>
                      <TrendingUp size={18} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={intelligenceTrends}>
                          <defs>
                            <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0071BC" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#0071BC" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" hide />
                          <YAxis hide />
                          <Tooltip />
                          <Area type="monotone" dataKey="cases" stroke="#0071BC" fillOpacity={1} fill="url(#colorCases)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4">
                      <p className="text-2xl font-bold text-slate-800">124</p>
                      <p className="text-xs text-slate-500">قضية استخباراتية هذا الشهر</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bottom Stats Grid */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  label="شحنات تم معالجتها (Processed)" 
                  value="1,240" 
                  icon={<Package className="text-blue-500" />} 
                  trend="+8%" 
                />
                <StatCard 
                  label="شحنات عالية المخاطر (High-Risk)" 
                  value="42" 
                  icon={<ShieldAlert className="text-red-500" />} 
                  trend="+5%" 
                />
                <StatCard 
                  label="رؤى الذكاء الاصطناعي (AI Insights)" 
                  value="156" 
                  icon={<Lightbulb className="text-amber-500" />} 
                  trend="+24" 
                />
                <StatCard 
                  label="نسبة التفتيش الذكي" 
                  value="94%" 
                  icon={<CheckCircle2 className="text-emerald-500" />} 
                  trend="+3%" 
                />
              </section>

              {/* System Integration Status */}
              <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Activity size={18} className="text-blue-600" />
                    حالة الربط مع الأنظمة الخارجية (Government Integration)
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">متصل بالكامل (Fully Sync)</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <IntegrationStatusRow name="جمارك دبي (Dubai Customs)" status="ONLINE" latency="12ms" />
                  <IntegrationStatusRow name="جمارك عمان (Oman Customs)" status="ONLINE" latency="45ms" />
                  <IntegrationStatusRow name="دبي تريد (Dubai Trade)" status="ONLINE" latency="18ms" />
                  <IntegrationStatusRow name="أنظمة الموانئ (DP World)" status="ONLINE" latency="8ms" />
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-4">
                  <div className="p-2 bg-blue-600 text-white rounded-xl">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-900">نظام التبادل الإلكتروني للبيانات (EDI)</p>
                    <p className="text-[10px] text-blue-700 mt-0.5">يعمل بكفاءة عالية. تم استقبال 4,210 حدث (Event) خلال الـ 60 دقيقة الماضية بنسبة نجاح 100%.</p>
                  </div>
                </div>
              </section>

              {/* Smart Observer Summary Widget */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-12 opacity-10">
                    <Eye size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-blue-600 rounded-xl">
                        <Zap size={20} />
                      </div>
                      <h3 className="text-xl font-bold">المراقب الذكي: تحليل استباقي</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <AlertTriangle size={20} className="text-amber-400 shrink-0 mt-1" />
                        <div>
                          <p className="text-sm font-bold">تنبيه: ازدحام متوقع في منفذ حتا</p>
                          <p className="text-xs text-slate-400 mt-1">يتوقع النظام زيادة في وقت الانتظار بنسبة 30% خلال الساعتين القادمتين.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <Lightbulb size={20} className="text-blue-400 shrink-0 mt-1" />
                        <div>
                          <p className="text-sm font-bold">توصية: تحويل مسار الشحنات</p>
                          <p className="text-xs text-slate-400 mt-1">يوصى بتحويل شحنات الترانزيت إلى منفذ الوجاجة لتقليل الضغط الحالي.</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveView('SMART_OBSERVER')}
                      className="mt-8 flex items-center gap-2 text-blue-400 font-bold text-sm hover:text-blue-300 transition-colors"
                    >
                      فتح لوحة المراقب الذكي بالكامل
                      <ArrowRight size={16} className="rotate-180" />
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Users size={18} className="text-blue-600" />
                    دعم اتخاذ القرار
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">الاجتماع القادم</p>
                      <p className="text-sm font-bold text-slate-800">مراجعة أداء المنافذ البرية</p>
                      <p className="text-[10px] text-blue-600 mt-1">اليوم، 14:00 | قاعة الاجتماعات 1</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <p className="text-[10px] text-emerald-600 font-bold uppercase mb-1">آخر القرارات</p>
                      <p className="text-xs font-bold text-emerald-800 italic">"تفعيل الممر الأخضر للشحنات الغذائية"</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveView('SMART_OBSERVER')}
                    className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
                  >
                    تجهيز التقرير الذكي
                  </button>
                </div>
              </section>
            </>
          )}

          {activeView === 'EXECUTIVE_DASHBOARD' && <ExecutiveDashboardView />}
          {activeView === 'MEETINGS' && <MeetingManagementView />}

          {activeView === 'INTELLIGENCE' && (
            <section className="space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-blue-600 text-white rounded-2xl">
                    <Fingerprint size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800">إدارة الاستخبارات الجمركية</h2>
                    <p className="text-sm text-slate-500">تحليل الأنماط واكتشاف محاولات التهريب عبر البيانات الضخمة</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                        <AlertTriangle size={18} className="text-red-500" />
                        الأنماط المشبوهة والتهديدات الجيوسياسية
                      </h3>
                      <div className="space-y-4">
                        <IntelligenceItem 
                          title="تهديد ملاحي: مضيق هرمز" 
                          description="رصد زيادة في التوترات العسكرية بمحيط مضيق هرمز، مما قد يؤثر على سلاسل الإمداد المتجهة لجبل علي."
                          severity="HIGH"
                        />
                        <IntelligenceItem 
                          title="تطابق مع قوائم العقوبات" 
                          description="رصد محاولة استيراد من شركة 'Frontier Solutions' المرتبطة بكيانات خاضعة للعقوبات الدولية."
                          severity="HIGH"
                        />
                        <IntelligenceItem 
                          title="تكرار استيراد بقيم متغيرة" 
                          description="رصد 3 شركات تقوم بتغيير قيمة نفس البضاعة (إلكترونيات) بنسبة تفاوت 40%."
                          severity="HIGH"
                        />
                        <IntelligenceItem 
                          title="تغيير متكرر لبلد المنشأ" 
                          description="شحنات من 'دولة X' يتم إعادة توجيهها عبر مسارات بديلة لتجنب الرسوم."
                          severity="MEDIUM"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                      <h3 className="font-bold text-blue-800 flex items-center gap-2 mb-4">
                        <Activity size={18} />
                        تحليل الأنماط المتقدم (AI Analytics)
                      </h3>
                      <div className="space-y-3">
                        <PatternMetric label="معدل دقة التنبؤ" value="88%" />
                        <PatternMetric label="الأنماط المكتشفة (24h)" value="12" />
                        <PatternMetric label="توفير الرسوم المحتمل" value="2.4M AED" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4">قاعدة بيانات المراقبة</h3>
                    <div className="space-y-3">
                      <WatchlistCard label="شركات عالية المخاطر" count={12} icon={<Package size={16} />} />
                      <WatchlistCard label="بضائع حساسة" count={45} icon={<ShieldAlert size={16} />} />
                      <WatchlistCard label="مسارات مشبوهة" count={8} icon={<MapIcon size={16} />} />
                      <WatchlistCard label="دول تحت المراقبة" count={5} icon={<AlertCircle size={16} />} />
                    </div>
                    <button className="w-full mt-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">
                      تحديث قاعدة البيانات
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeView === 'CASES' && (
            <section className="space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-amber-500 text-white rounded-2xl">
                      <Gavel size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-800">إدارة القضايا (Case Management)</h2>
                      <p className="text-sm text-slate-500">متابعة التحقيقات الجمركية والنتائج النهائية</p>
                    </div>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold">إنشاء قضية جديدة</button>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <table className="w-full text-right">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">رقم القضية</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">رقم الشحنة</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">تاريخ البدء</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">الحالة</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">المحقق</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500">الإجراء</th>
                      </tr>
                    </thead>
                      <tbody className="divide-y divide-slate-100">
                        <CaseRow 
                          id="CASE-2024-001" 
                          shipment="CN3-8821" 
                          date="2024-03-15" 
                          status="INVESTIGATING" 
                          investigator="أحمد المنصوري" 
                          onClick={() => setSelectedCase({
                            id: "CASE-2024-001",
                            shipmentId: "CN3-8821",
                            status: "INVESTIGATING",
                            investigator: "أحمد المنصوري",
                            notes: ["تم رصد تلاعب في الفواتير", "جاري التحقق من بلد المنشأ"],
                            createdAt: "2024-03-15",
                            updatedAt: "2024-03-15"
                          })}
                        />
                        <CaseRow 
                          id="CASE-2024-002" 
                          shipment="CN4-1102" 
                          date="2024-03-16" 
                          status="OPEN" 
                          investigator="سارة الكعبي" 
                          onClick={() => setSelectedCase({
                            id: "CASE-2024-002",
                            shipmentId: "CN4-1102",
                            status: "OPEN",
                            investigator: "سارة الكعبي",
                            notes: ["فتح ملف جديد بناءً على تنبيه استخباراتي"],
                            createdAt: "2024-03-16",
                            updatedAt: "2024-03-16"
                          })}
                        />
                      </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {activeView === 'RISK_ENGINE' && (
            <RiskEngineView />
          )}

          {activeView === 'TIME_ANALYTICS' && (
            <TimeAnalyticsView />
          )}

          {activeView === 'TRANSIT_DASHBOARD' && (
            <TransitDashboardView />
          )}

          {activeView === 'LIVE_TRACKING' && (
            <LiveTrackingView />
          )}

          {activeView === 'SMART_OBSERVER' && (
            <SmartObserverView />
          )}
        </div>
      </main>

      {/* Case Details Modal */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 bg-amber-500 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Gavel size={24} />
                  <div>
                    <h3 className="font-bold text-lg">تفاصيل القضية: {selectedCase.id}</h3>
                    <p className="text-xs text-amber-100">شحنة مرتبطة: {selectedCase.shipmentId}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedCase(null)} className="p-2 hover:bg-white/10 rounded-full">
                  <ChevronDown size={24} className="rotate-90" />
                </button>
              </div>
              
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">الحالة</p>
                    <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
                      {selectedCase.status === 'INVESTIGATING' ? 'قيد التحقيق' : 'مفتوحة'}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">المحقق المسؤول</p>
                    <p className="text-sm font-bold text-slate-800">{selectedCase.investigator}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">سجل الملاحظات</p>
                  <div className="space-y-3">
                    {selectedCase.notes.map((note, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm">إضافة ملاحظة</button>
                  <button className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm">إغلاق القضية</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Chat Assistant - Floating */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 left-6 w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden"
          >
            {/* Chat Header */}
            <div className="p-4 bg-blue-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm">المراقب الذكي الجمركي</p>
                  <p className="text-[10px] text-blue-100">خبير الأنظمة CN3/CN4</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full"
              >
                <ChevronDown size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-end">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex items-center gap-2 bg-slate-100 rounded-2xl p-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="اسأل عن شحنة أو نظام جمركي..." 
                  className="flex-1 bg-transparent border-none outline-none px-2 text-sm"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading}
                  className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Send size={18} className="rotate-180" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Toggle Button (Mobile/Hidden when chat open) */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 left-6 w-16 h-16 bg-blue-600 text-white rounded-2xl shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40"
        >
          <MessageSquare size={28} />
        </button>
      )}
    </div>
  );
}

function IntegrationStatusRow({ name, status, latency }: { name: string, status: 'ONLINE' | 'OFFLINE', latency: string }) {
  return (
    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
      <div>
        <p className="text-[10px] font-bold text-slate-700">{name}</p>
        <p className="text-[9px] text-slate-400 mt-0.5">زمن الاستجابة: {latency}</p>
      </div>
      <div className={`px-2 py-0.5 rounded text-[8px] font-bold ${
        status === 'ONLINE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
      }`}>
        {status === 'ONLINE' ? 'نشط' : 'غير متصل'}
      </div>
    </div>
  );
}

function CenterCategory({ title, centers }: { title: string, centers: string[] }) {
  return (
    <div className="space-y-4">
      <h4 className="font-bold text-blue-600 border-b border-blue-100 pb-2">{title}</h4>
      <ul className="space-y-2">
        {centers.map((center, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors cursor-default">
            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
            {center}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PatternMetric({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-blue-700">{label}</span>
      <span className="text-sm font-bold text-blue-900">{value}</span>
    </div>
  );
}
