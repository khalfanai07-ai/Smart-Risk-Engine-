
import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  AlertTriangle, 
  Zap, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Map as MapIcon, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Calendar,
  FileText,
  Bell,
  Activity,
  ArrowRight,
  Target,
  Lightbulb,
  AlertCircle,
  MoreVertical,
  Download,
  Share2,
  Play,
  ArrowRightLeft,
  UserPlus,
  History,
  Navigation,
  Lock,
  Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Challenge, Recommendation, SmartAlert, DecisionMeeting, ActionItem, IntelligenceAlert } from '../types';

const MOCK_INTELLIGENCE_ALERTS: IntelligenceAlert[] = [
  {
    id: 'INT-001',
    type: 'SMUGGLING_PATTERN',
    severity: 'CRITICAL',
    message: 'نمط تهريب محتمل رصد في جبل علي',
    details: 'تم رصد زيادة غير مبررة في شحنات السلع الإلكترونية من منشأ عالي الخطورة عبر مسارات غير تقليدية.',
    detectedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    region: 'منطقة جبل علي الحرة'
  },
  {
    id: 'INT-002',
    type: 'VALUE_DISCREPANCY',
    severity: 'WARNING',
    message: 'تضارب في القيمة المصرح عنها',
    details: 'شحنة معدات صناعية بقيمة مصرح عنها تقل بنسبة 60% عن القيمة السوقية العادلة.',
    detectedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    region: 'مطار دبي الدولي'
  },
  {
    id: 'INT-003',
    type: 'GEOPOLITICAL_THREAT',
    severity: 'INFO',
    message: 'تحديث المخاطر الجيوسياسية',
    details: 'تغيير في بروتوكولات الشحن في الموانئ المجاورة قد يؤدي إلى تحويل مسارات الشحن نحو منافذنا.',
    detectedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    region: 'إقليمي'
  },
  {
    id: 'INT-004',
    type: 'BLACKLISTED_COMPANY',
    severity: 'CRITICAL',
    message: 'محاولة استيراد من شركة مدرجة',
    details: 'رصد محاولة إنشاء بيان جمركي لشركة مرتبطة بكيانات مدرجة في القائمة السوداء الدولية.',
    detectedAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    region: 'منفذ حتا'
  }
];

const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'CHL-001',
    type: 'OPERATIONAL',
    title: 'تأخير غير طبيعي في منفذ حتا',
    description: 'رصد زيادة بنسبة 45% في وقت الانتظار مقارنة بالمتوسط التاريخي خلال الـ 3 ساعات الماضية.',
    severity: 'HIGH',
    detectedAt: new Date().toISOString(),
    location: 'منفذ حتا الحدودي',
    impactScore: 82,
    relatedShipmentsCount: 124
  },
  {
    id: 'CHL-002',
    type: 'SECURITY',
    title: 'ارتفاع مفاجئ في مؤشر المخاطر',
    description: 'رصد نمط مشبوه في شحنات الإلكترونيات القادمة من مسار معين عبر ميناء صحار.',
    severity: 'CRITICAL',
    detectedAt: new Date().toISOString(),
    location: 'ميناء صحار',
    impactScore: 95,
    relatedShipmentsCount: 12
  },
  {
    id: 'CHL-003',
    type: 'EXTERNAL',
    title: 'توترات إقليمية تؤثر على مسارات الشحن',
    description: 'تغيير مسارات 15% من الشحنات المتجهة لجبل علي بسبب تحذيرات ملاحية في مضيق هرمز.',
    severity: 'MEDIUM',
    detectedAt: new Date().toISOString(),
    location: 'مضيق هرمز / جبل علي',
    impactScore: 65,
    relatedShipmentsCount: 450
  }
];

const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'REC-001',
    challengeId: 'CHL-001',
    title: 'إعادة توزيع الموارد',
    action: 'توجيه 4 مفتشين إضافيين من مركز الوجاجة إلى منفذ حتا بشكل مؤقت.',
    benefit: 'تقليل وقت الانتظار بنسبة 30% خلال الساعة القادمة.',
    category: 'OPERATIONAL',
    priority: 'URGENCY'
  },
  {
    id: 'REC-002',
    challengeId: 'CHL-002',
    title: 'تفتيش مركّز',
    action: 'تفعيل التفتيش اليدوي بنسبة 100% لشحنات الإلكترونيات من المسار المشبوه.',
    benefit: 'إحباط محاولات تهريب محتملة وضمان سلامة المجتمع.',
    category: 'SECURITY',
    priority: 'URGENCY'
  },
  {
    id: 'REC-003',
    challengeId: 'CHL-001',
    title: 'تفعيل الممر الأخضر الذكي',
    action: 'تحويل الشحنات ذات المخاطر المنخفضة تلقائياً للممر الأخضر لتقليل الازدحام.',
    benefit: 'تخفيف الضغط على بوابات التفتيش الرئيسية.',
    category: 'LOGISTICS',
    priority: 'STRATEGIC'
  }
];

const MOCK_MEETING: DecisionMeeting = {
  id: 'MTG-2026-001',
  title: 'اجتماع طوارئ: إدارة أزمة الازدحام في منفذ حتا',
  date: new Date().toISOString().split('T')[0],
  time: '14:00',
  status: 'SCHEDULED',
  participants: ['مدير العمليات', 'رئيس قسم المخاطر', 'مسؤول منفذ حتا'],
  agenda: [
    'استعراض الوضع الحالي في منفذ حتا',
    'تحليل أسباب الزيادة المفاجئة في وقت الانتظار',
    'مراجعة المخاطر الأمنية المرتبطة بالازدحام',
    'مناقشة توصيات إعادة توزيع الموارد',
    'اتخاذ قرارات فورية وتحديد المسؤوليات'
  ],
  report: {
    currentStatus: 'يوجد حالياً 124 شاحنة في منطقة الانتظار بمتوسط تأخير 140 دقيقة.',
    topChallenges: ['نقص في عدد المفتشين بالمناوبة الحالية', 'عطل فني جزئي في أحد أجهزة الفحص بالأشعة'],
    trendAnalysis: 'DETERIORATING'
  },
  recommendations: [
    'زيادة عدد المفتشين',
    'تحويل الشحنات للمنافذ البديلة',
    'تفعيل الممر الأخضر'
  ],
  actionItems: [] as ActionItem[]
};

const MOCK_ALERTS: SmartAlert[] = [
  {
    id: 'ALT-001',
    type: 'URGENT',
    title: 'انحراف عن المسار',
    message: 'الشحنة رقم SHP-782 انحرفت عن المسار المحدد في منطقة البريمي بنسبة 15 كم.',
    timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    target: 'OPERATIONS',
    isRead: false
  },
  {
    id: 'ALT-002',
    type: 'MEDIUM',
    title: 'تأخير في الوصول',
    message: 'تأخير متوقع لمدة 45 دقيقة لشحنة المواد الغذائية المتجهة لميناء صحار بسبب أعمال صيانة.',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    target: 'CUSTOMS_CENTERS',
    isRead: false
  },
  {
    id: 'ALT-003',
    type: 'URGENT',
    title: 'تنبيه أمني: تلاعب بالقفل',
    message: 'رصد محاولة فتح قفل إلكتروني غير مصرح بها في منطقة جبل علي للشحنة SHP-901.',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    target: 'INTELLIGENCE',
    isRead: false
  },
  {
    id: 'ALT-004',
    type: 'INFO',
    title: 'تحديث حالة المسار',
    message: 'فتح مسار إضافي في منفذ حتا لتسهيل حركة الشاحنات العالقة.',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    target: 'OPERATIONS',
    isRead: true
  }
];

export const SmartObserverView: React.FC = () => {
  const [challenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [recommendations] = useState<Recommendation[]>(MOCK_RECOMMENDATIONS);
  const [meeting] = useState<DecisionMeeting>(MOCK_MEETING);
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'CHALLENGES' | 'MEETINGS'>('DASHBOARD');

  return (
    <div className="space-y-8" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <div className="p-2 bg-blue-600 text-white rounded-2xl">
              <Eye size={28} />
            </div>
            المراقب الذكي (Smart Observer)
          </h2>
          <p className="text-slate-500 mt-2">نظام متقدم للتحليل الاستباقي، اكتشاف التحديات، ودعم اتخاذ القرار</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Bell size={18} className="text-blue-600" />
            تنبيهات النظام (12)
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
            <Zap size={18} />
            تفعيل الإنذار المبكر
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 border-b border-slate-200">
        <TabButton 
          active={activeTab === 'DASHBOARD'} 
          onClick={() => setActiveTab('DASHBOARD')} 
          label="لوحة المراقبة" 
          icon={<Activity size={18} />} 
        />
        <TabButton 
          active={activeTab === 'CHALLENGES'} 
          onClick={() => setActiveTab('CHALLENGES')} 
          label="تحليل التحديات والتوصيات" 
          icon={<AlertTriangle size={18} />} 
        />
        <TabButton 
          active={activeTab === 'MEETINGS'} 
          onClick={() => setActiveTab('MEETINGS')} 
          label="دعم اتخاذ القرار (الاجتماعات)" 
          icon={<Users size={18} />} 
        />
      </div>

      {activeTab === 'DASHBOARD' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Early Warning System Status */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Zap size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold uppercase tracking-wider opacity-80">نظام الإنذار المبكر (EWS) نشط</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">توقعات الازدحام خلال الـ 3 ساعات القادمة</h3>
                <p className="text-blue-100 max-w-md leading-relaxed">
                  بناءً على تحليل حركة الشحنات الحالية من مسقط وصحار، يتوقع النظام زيادة في الازدحام بنسبة 25% في منفذ حتا عند الساعة 14:00.
                </p>
                <div className="mt-8 flex gap-4">
                  <button className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-50 transition-colors">
                    عرض التحليل التنبؤي
                  </button>
                  <button className="bg-blue-500/30 backdrop-blur-md border border-blue-400/30 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-500/40 transition-colors">
                    تجاهل التنبيه
                  </button>
                </div>
              </div>
            </div>

            {/* Intelligence-Risk Integration (New Section) */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                  <ShieldAlert size={24} className="text-blue-600" />
                  تكامل محرك المخاطر مع الاستخبارات الجمركية
                </h3>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">تحديث لحظي</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="text-blue-600" size={20} />
                    <h4 className="font-bold text-blue-900 text-sm">دقة الاستهداف</h4>
                  </div>
                  <div className="text-2xl font-bold text-blue-700 mb-1">94.2%</div>
                  <p className="text-[10px] text-blue-600 leading-relaxed">نسبة نجاح محرك المخاطر في تحديد الشحنات عالية الخطورة بناءً على بيانات الاستخبارات.</p>
                </div>
                
                <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="text-emerald-600" size={20} />
                    <h4 className="font-bold text-emerald-900 text-sm">تسهيل التجارة</h4>
                  </div>
                  <div className="text-2xl font-bold text-emerald-700 mb-1">15%</div>
                  <p className="text-[10px] text-emerald-600 leading-relaxed">زيادة في سرعة الإفراج عن الشحنات الموثوقة (المسار الأخضر) نتيجة الربط الذكي.</p>
                </div>
                
                <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="text-amber-600" size={20} />
                    <h4 className="font-bold text-amber-900 text-sm">تنبيهات استباقية</h4>
                  </div>
                  <div className="text-2xl font-bold text-amber-700 mb-1">28</div>
                  <p className="text-[10px] text-amber-600 leading-relaxed">تنبيه أمني تم إرساله للمراكز الجمركية خلال الـ 24 ساعة الماضية.</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 mb-4">حالة الربط مع المراكز الجمركية (Center Integration)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <CenterStatusCard name="منفذ حتا" risk="مرتفع" sync="مستقر" />
                  <CenterStatusCard name="ميناء جبل علي" risk="منخفض" sync="مستقر" />
                  <CenterStatusCard name="مطار دبي" risk="متوسط" sync="مستقر" />
                  <CenterStatusCard name="ميناء صحار" risk="منخفض" sync="مستقر" />
                </div>
              </div>
            </div>

            {/* Intelligence Alerts Section (New) */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                  <Fingerprint size={24} className="text-red-600" />
                  تنبيهات الاستخبارات الجمركية (Intelligence Alerts)
                </h3>
                <button className="text-xs font-bold text-blue-600 hover:underline">عرض السجل الكامل</button>
              </div>
              
              <div className="space-y-4">
                {MOCK_INTELLIGENCE_ALERTS.map((alert) => (
                  <IntelligenceAlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            </div>

            {/* Heatmap & Real-time Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <MapIcon size={18} className="text-blue-600" />
                  خريطة حرارة المخاطر (Risk Heatmap)
                </h4>
                <div className="aspect-video bg-slate-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <svg viewBox="0 0 400 200" className="w-full h-full">
                      <path d="M 0 50 Q 100 20 200 80 T 400 120" fill="none" stroke="#3B82F6" strokeWidth="2" />
                    </svg>
                  </div>
                  {/* Mock Heatmap Circles */}
                  <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-red-500/40 rounded-full animate-ping"></div>
                  <div className="absolute top-1/4 right-1/4 w-8 h-8 bg-red-600 rounded-full"></div>
                  <div className="absolute bottom-1/3 left-1/3 w-16 h-16 bg-orange-500/30 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1/3 left-1/3 w-10 h-10 bg-orange-500 rounded-full"></div>
                  <span className="text-xs font-bold text-slate-400">تمثيل مرئي للمخاطر اللحظية</span>
                </div>
                <div className="mt-4 flex justify-between text-[10px] font-bold text-slate-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>مخاطر حرجة</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>مخاطر متوسطة</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>آمن</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Clock size={18} className="text-blue-600" />
                  مؤشرات التأخير اللحظية
                </h4>
                <div className="space-y-4">
                  <DelayIndicator label="منفذ حتا" value="140 دقيقة" status="CRITICAL" trend="UP" />
                  <DelayIndicator label="ميناء جبل علي" value="45 دقيقة" status="NORMAL" trend="STABLE" />
                  <DelayIndicator label="ميناء صحار" value="30 دقيقة" status="NORMAL" trend="DOWN" />
                  <DelayIndicator label="مطار دبي" value="15 دقيقة" status="NORMAL" trend="STABLE" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: Smart Alerts Feed */}
          <div className="space-y-6">
            <SmartAlertsFeed alerts={MOCK_ALERTS} />

            {/* Inter-Center Communication Status */}
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <ArrowRightLeft size={18} className="text-blue-400" />
                ربط المراكز الجمركية
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400">منفذ حتا ↔ جبل علي</span>
                  <span className="text-[10px] font-bold text-emerald-400">مزامنة نشطة</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400">ميناء صحار ↔ الوجاجة</span>
                  <span className="text-[10px] font-bold text-emerald-400">مزامنة نشطة</span>
                </div>
              </div>
              <p className="text-[9px] text-slate-500 mt-4 leading-relaxed">
                يتم تبادل بيانات الازدحام والمخاطر لحظياً بين كافة المراكز الحدودية لتنسيق المسارات البديلة.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'CHALLENGES' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Challenges List */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <AlertTriangle size={24} className="text-red-500" />
              التحديات المكتشفة حالياً
            </h3>
            {challenges.map(challenge => (
              <div key={challenge.id}>
                <ChallengeCard challenge={challenge} />
              </div>
            ))}
          </div>

          {/* Recommendations List */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Lightbulb size={24} className="text-amber-500" />
              توصيات محرك الذكاء الاصطناعي
            </h3>
            {recommendations.map(rec => (
              <div key={rec.id}>
                <RecommendationCard recommendation={rec} />
              </div>
            ))}

            {/* Resource Management Section */}
            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <UserPlus size={18} />
                إدارة الموارد البشرية (Resource Optimization)
              </h4>
              <p className="text-blue-100 text-xs leading-relaxed mb-6">
                بناءً على التحديات التشغيلية الحالية، يوصي النظام بإعادة توزيع الكوادر لضمان انسيابية الحركة.
              </p>
              <div className="space-y-3">
                <div className="p-3 bg-white/10 rounded-xl border border-white/20 flex justify-between items-center">
                  <span className="text-xs">نقل مفتشين إلى حتا</span>
                  <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded">مطلوب: 4</span>
                </div>
                <div className="p-3 bg-white/10 rounded-xl border border-white/20 flex justify-between items-center">
                  <span className="text-xs">تفعيل مناوبة إضافية</span>
                  <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded">مطلوب: مركز دبي</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'MEETINGS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Meeting Details */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-[10px] font-bold">اجتماع طوارئ</span>
                    <span className="text-slate-400 text-xs flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(meeting.scheduledAt).toLocaleDateString('ar-AE')}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">{meeting.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                    <Share2 size={20} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                    <Download size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">الوضع الحالي</p>
                  <p className="text-sm text-slate-800 leading-relaxed">{meeting.report.currentStatus}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">تحليل الاتجاه</p>
                  <div className="flex items-center gap-2 mt-2">
                    {meeting.report.trendAnalysis === 'DETERIORATING' ? (
                      <>
                        <TrendingDown size={20} className="text-red-500" />
                        <span className="text-sm font-bold text-red-600">في تدهور</span>
                      </>
                    ) : (
                      <>
                        <TrendingUp size={20} className="text-emerald-500" />
                        <span className="text-sm font-bold text-emerald-600">في تحسن</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">أهم التحديات</p>
                  <ul className="text-xs text-slate-800 space-y-1 mt-1">
                    {meeting.report.topChallenges.map((c, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <FileText size={18} className="text-blue-600" />
                    جدول أعمال الاجتماع (Agenda)
                  </h4>
                  <div className="space-y-3">
                    {meeting.agenda.map((item, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-xl">
                        <span className="w-6 h-6 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-xs font-bold">{i + 1}</span>
                        <span className="text-sm text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Lightbulb size={18} className="text-amber-500" />
                    توصيات جاهزة للنقاش
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {meeting.recommendations.map((rec, i) => (
                      <div key={i} className="p-4 border border-amber-100 bg-amber-50/30 rounded-2xl flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-amber-600" />
                        <span className="text-sm font-bold text-amber-900">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                  <Play size={18} />
                  بدء الاجتماع الآن
                </button>
                <button className="px-8 bg-white border border-slate-200 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                  تعديل الأجندة
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar: Meeting History & Minutes */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <History size={18} className="text-blue-600" />
                سجل الاجتماعات والقرارات
              </h4>
              <div className="space-y-4">
                <MeetingHistoryItem 
                  title="مراجعة أداء الربع الأول" 
                  date="15 مارس 2026" 
                  decisions={3} 
                />
                <MeetingHistoryItem 
                  title="تحديث معايير المخاطر" 
                  date="10 مارس 2026" 
                  decisions={5} 
                />
                <MeetingHistoryItem 
                  title="تنسيق المنافذ البرية" 
                  date="01 مارس 2026" 
                  decisions={2} 
                />
              </div>
              <button className="w-full mt-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors">
                عرض الأرشيف الكامل
              </button>
            </div>

            <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} />
                محضر اجتماع تلقائي
              </h4>
              <p className="text-emerald-100 text-xs leading-relaxed mb-6">
                يقوم النظام بتسجيل القرارات تلقائياً أثناء الاجتماع وربطها بالشحنات المعنية لمتابعة التنفيذ.
              </p>
              <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                <div className="flex justify-between text-[10px] font-bold mb-2">
                  <span>آخر قرار مسجل:</span>
                  <span>منذ ساعة</span>
                </div>
                <p className="text-xs font-bold italic">"تفعيل المسار البديل لشحنات الترانزيت المتجهة للسعودية"</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function TabButton({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={`pb-4 px-2 flex items-center gap-2 text-sm font-bold transition-all relative ${
        active ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
      }`}
    >
      {icon}
      {label}
      {active && (
        <motion.div 
          layoutId="activeTab" 
          className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"
        />
      )}
    </button>
  );
}

function DelayIndicator({ label, value, status, trend }: { label: string, value: string, status: 'CRITICAL' | 'NORMAL', trend: 'UP' | 'DOWN' | 'STABLE' }) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
      <div>
        <p className="text-[10px] text-slate-500 font-bold mb-0.5">{label}</p>
        <p className={`text-sm font-bold ${status === 'CRITICAL' ? 'text-red-600' : 'text-slate-800'}`}>{value}</p>
      </div>
      <div className="flex items-center gap-2">
        {trend === 'UP' && <TrendingUp size={16} className="text-red-500" />}
        {trend === 'DOWN' && <TrendingDown size={16} className="text-emerald-500" />}
        {trend === 'STABLE' && <MoreVertical size={16} className="text-slate-300" />}
      </div>
    </div>
  );
}

interface SmartAlertItemProps {
  type: 'URGENT' | 'MEDIUM' | 'INFO';
  title: string;
  message: string;
  time: string;
}

const SmartAlertItem: React.FC<SmartAlertItemProps> = ({ type, title, message, time }) => {
  const colors = {
    URGENT: 'bg-red-50 border-red-100 text-red-800 icon-red',
    MEDIUM: 'bg-amber-50 border-amber-100 text-amber-800 icon-amber',
    INFO: 'bg-blue-50 border-blue-100 text-blue-800 icon-blue'
  };

  const icons = {
    URGENT: <AlertCircle size={16} className="text-red-600" />,
    MEDIUM: <Clock size={16} className="text-amber-600" />,
    INFO: <Bell size={16} className="text-blue-600" />
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`p-4 rounded-2xl border ${colors[type].split(' icon-')[0]} relative overflow-hidden`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          {icons[type]}
          <h5 className="text-xs font-bold">{title}</h5>
        </div>
        <span className="text-[9px] opacity-60">{time}</span>
      </div>
      <p className="text-[10px] leading-relaxed opacity-80">{message}</p>
    </motion.div>
  );
}

function SmartAlertsFeed({ alerts }: { alerts: SmartAlert[] }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <h4 className="font-bold text-slate-800 flex items-center gap-2">
          <Bell size={18} className="text-blue-600" />
          تنبيهات المراقب الذكي (Smart Alerts)
        </h4>
        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">مباشر</span>
      </div>
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
        {alerts.map((alert) => {
          const timeAgo = (timestamp: string) => {
            const diff = Date.now() - new Date(timestamp).getTime();
            const minutes = Math.floor(diff / 60000);
            if (minutes < 1) return 'الآن';
            if (minutes < 60) return `منذ ${minutes} دقيقة`;
            return `منذ ${Math.floor(minutes / 60)} ساعة`;
          };

          return (
            <SmartAlertItem 
              key={alert.id}
              type={alert.type}
              title={alert.title}
              message={alert.message}
              time={timeAgo(alert.timestamp)}
            />
          );
        })}
      </div>
      <button className="w-full mt-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors">
        عرض كافة التنبيهات
      </button>
    </div>
  );
}

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:border-blue-300 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${
            challenge.severity === 'CRITICAL' ? 'bg-red-100 text-red-600' :
            challenge.severity === 'HIGH' ? 'bg-orange-100 text-orange-600' :
            'bg-blue-100 text-blue-600'
          }`}>
            {challenge.type === 'SECURITY' ? <ShieldAlert size={20} /> : <AlertTriangle size={20} />}
          </div>
          <div>
            <h4 className="font-bold text-slate-800">{challenge.title}</h4>
            <p className="text-[10px] text-slate-500">{challenge.location}</p>
          </div>
        </div>
        <div className="text-left">
          <div className="text-xs font-bold text-slate-800">{challenge.impactScore}%</div>
          <div className="text-[9px] text-slate-400">تأثير</div>
        </div>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed mb-6">{challenge.description}</p>
      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <Package size={14} className="text-slate-400" />
          <span className="text-[10px] font-bold text-slate-500">{challenge.relatedShipmentsCount} شحنة متأثرة</span>
        </div>
        <button className="text-blue-600 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
          عرض التفاصيل
          <ChevronLeft size={14} />
        </button>
      </div>
    </div>
  );
}

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm border-r-4 border-r-amber-500">
      <div className="flex justify-between items-center mb-4">
        <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-lg text-[9px] font-bold uppercase tracking-wider">
          {recommendation.category === 'OPERATIONAL' ? 'تشغيلية' : 
           recommendation.category === 'SECURITY' ? 'أمنية' : 'لوجستية'}
        </span>
        <span className={`text-[9px] font-bold ${recommendation.priority === 'URGENCY' ? 'text-red-500' : 'text-blue-500'}`}>
          {recommendation.priority === 'URGENCY' ? 'عاجل جداً' : 'استراتيجي'}
        </span>
      </div>
      <h4 className="text-lg font-bold text-slate-800 mb-2">{recommendation.title}</h4>
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 mb-4">
        <p className="text-xs font-bold text-slate-700 mb-1">الإجراء المقترح:</p>
        <p className="text-xs text-slate-600 leading-relaxed">{recommendation.action}</p>
      </div>
      <div className="flex items-center gap-2 text-emerald-600">
        <Target size={14} />
        <span className="text-[10px] font-bold">الفائدة المتوقعة: {recommendation.benefit}</span>
      </div>
      <button className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
        اعتماد التوصية
      </button>
    </div>
  );
}

function MeetingHistoryItem({ title, date, decisions }: { title: string, date: string, decisions: number }) {
  return (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center hover:bg-white hover:shadow-md transition-all cursor-pointer">
      <div>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-[10px] text-slate-400 mt-1">{date}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{decisions} قرارات</span>
        <ChevronLeft size={16} className="text-slate-300" />
      </div>
    </div>
  );
}

function IntelligenceItem({ title, description, severity }: { title: string, description: string, severity: 'HIGH' | 'MEDIUM' | 'LOW' }) {
  return (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
          severity === 'HIGH' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
        }`}>
          {severity === 'HIGH' ? 'حرج' : 'متوسط'}
        </span>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

function PatternMetric({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-blue-800/70">{label}</span>
      <span className="text-sm font-bold text-blue-900">{value}</span>
    </div>
  );
}

function WatchlistCard({ label, count, icon }: { label: string, count: number, icon: React.ReactNode }) {
  return (
    <div className="p-3 bg-white rounded-xl border border-slate-200 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="text-slate-400">{icon}</div>
        <span className="text-xs font-bold text-slate-700">{label}</span>
      </div>
      <span className="text-sm font-bold text-blue-600">{count}</span>
    </div>
  );
}

const IntelligenceAlertCard: React.FC<{ alert: IntelligenceAlert }> = ({ alert }) => {
  const severityColors = {
    CRITICAL: 'border-r-red-600 bg-red-50/30',
    WARNING: 'border-r-amber-500 bg-amber-50/30',
    INFO: 'border-r-blue-500 bg-blue-50/30'
  };

  const severityBadge = {
    CRITICAL: 'bg-red-100 text-red-700',
    WARNING: 'bg-amber-100 text-amber-700',
    INFO: 'bg-blue-100 text-blue-700'
  };

  const timeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'الآن';
    if (minutes < 60) return `منذ ${minutes} دقيقة`;
    return `منذ ${Math.floor(minutes / 60)} ساعة`;
  };

  return (
    <div className={`p-5 rounded-2xl border border-slate-100 border-r-4 ${severityColors[alert.severity]} transition-all hover:shadow-md`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${severityBadge[alert.severity]}`}>
            {alert.severity === 'CRITICAL' ? 'حرج' : alert.severity === 'WARNING' ? 'تحذير' : 'معلومات'}
          </span>
          <h4 className="font-bold text-slate-800">{alert.message}</h4>
        </div>
        <span className="text-[10px] text-slate-400 font-medium">{timeAgo(alert.detectedAt)}</span>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed mb-3">{alert.details}</p>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <MapIcon size={12} className="text-slate-400" />
          <span className="text-[10px] text-slate-500 font-bold">{alert.region}</span>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
          ID: {alert.id}
        </div>
      </div>
    </div>
  );
}

function CenterStatusCard({ name, risk, sync }: { name: string, risk: string, sync: string }) {
  return (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-2">
        <h5 className="text-xs font-bold text-slate-800">{name}</h5>
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-[9px]">
          <span className="text-slate-500">مستوى المخاطر:</span>
          <span className={`font-bold ${risk === 'مرتفع' ? 'text-red-500' : risk === 'متوسط' ? 'text-amber-500' : 'text-emerald-500'}`}>{risk}</span>
        </div>
        <div className="flex justify-between text-[9px]">
          <span className="text-slate-500">المزامنة:</span>
          <span className="text-slate-700 font-bold">{sync}</span>
        </div>
      </div>
    </div>
  );
}

function Package({ size, className }: { size?: number, className?: string }) {
  return <MapIcon size={size} className={className} />; // Placeholder
}
