import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  FileText, 
  Zap, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  MoreVertical, 
  ArrowRight,
  MessageSquare,
  Target,
  ChevronLeft,
  Play,
  Download,
  Share2,
  UserPlus,
  ArrowRightLeft,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DecisionMeeting, ActionItem } from '../types';

const mockMeetings: DecisionMeeting[] = [
  {
    id: 'M-2026-001',
    title: 'مراجعة أداء المنافذ البرية - الربع الأول',
    date: '2026-03-18',
    time: '14:00',
    status: 'SCHEDULED',
    participants: ['مدير العمليات', 'رئيس قسم المخاطر', 'مسؤول منفذ حتا'],
    agenda: ['تحليل الازدحام في حتا', 'تقييم فعالية الممر الأخضر', 'مراجعة التنبيهات الاستخباراتية الأخيرة'],
    briefing: 'رصد النظام زيادة بنسبة 25% في حجم الشحنات عبر منفذ حتا، مع ارتفاع ملحوظ في حالات انحراف المسار بنسبة 12%. يوصى بمناقشة زيادة فرق التفتيش أو تفعيل مسارات بديلة.',
    actionItems: [
      { id: 'A3', title: 'تحديث بروتوكول الممر الأخضر', assignee: 'قسم السياسات', deadline: '2026-03-15', status: 'PENDING', priority: 'HIGH' }
    ]
  },
  {
    id: 'M-2026-002',
    title: 'اجتماع طوارئ: تهديدات أمنية محتملة',
    date: '2026-03-18',
    time: '10:30',
    status: 'LIVE',
    participants: ['مدير الاستخبارات', 'فريق التدقيق المتقدم'],
    agenda: ['تحليل نمط التهريب المكتشف', 'تحديث القائمة السوداء للشركات'],
    briefing: 'تم اكتشاف نمط مشبوه لـ 5 شركات تستخدم نفس المسار الملتوي لتجنب الرسوم الجمركية.',
    actionItems: [
      { id: 'A1', title: 'إدراج شركة Frontier في القائمة السوداء', assignee: 'قسم الاستخبارات', deadline: '2026-03-18', status: 'COMPLETED', priority: 'HIGH' },
      { id: 'A2', title: 'تفتيش كافة شحنات الإلكترونيات من المسار X', assignee: 'فريق العمليات', deadline: '2026-03-19', status: 'PENDING', priority: 'CRITICAL' }
    ]
  },
  {
    id: 'M-2026-003',
    title: 'تنسيق العمليات المشتركة مع الجمارك الإقليمية',
    date: '2026-03-20',
    time: '09:00',
    status: 'SCHEDULED',
    participants: ['المدير العام', 'منسق العلاقات الدولية'],
    agenda: ['تبادل البيانات اللحظي', 'توحيد معايير التفتيش'],
    briefing: 'يهدف الاجتماع لتعزيز التعاون مع الجمارك المجاورة لضمان أمن السلسلة اللوجستية.',
    actionItems: [
      { id: 'A4', title: 'إعداد مسودة اتفاقية تبادل البيانات', assignee: 'المكتب القانوني', deadline: '2026-03-10', status: 'PENDING', priority: 'MEDIUM' }
    ]
  }
];

export function MeetingManagementView() {
  const [selectedMeeting, setSelectedMeeting] = useState<DecisionMeeting | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="space-y-6 pb-10" dir="rtl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">إدارة الاجتماعات والقرارات</h2>
          <p className="text-sm text-slate-500">تجهيز، إدارة، ومتابعة تنفيذ القرارات الاستراتيجية</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <Plus size={20} />
          جدولة اجتماع جديد
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: Notifications & Meetings */}
        <div className="lg:col-span-1 space-y-8">
          <NotificationFeed meetings={mockMeetings} />

          <div className="space-y-4">
            <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" />
              الاجتماعات المجدولة
            </h3>
            {mockMeetings.map((meeting) => (
              <MeetingCard 
                key={meeting.id} 
                meeting={meeting} 
                isActive={selectedMeeting?.id === meeting.id}
                onClick={() => setSelectedMeeting(meeting)}
              />
            ))}
          </div>
        </div>

        {/* Meeting Details / Live View */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {selectedMeeting ? (
              <motion.div 
                key={selectedMeeting.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Meeting Header */}
                <div className="p-8 bg-slate-900 text-white relative">
                  <div className="absolute top-0 right-0 p-12 opacity-5">
                    <Users size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                          selectedMeeting.status === 'LIVE' ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-600 text-white'
                        }`}>
                          {selectedMeeting.status === 'LIVE' ? 'مباشر الآن' : 'مجدول'}
                        </span>
                        <span className="text-xs text-slate-400">ID: {selectedMeeting.id}</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                          <Download size={18} />
                        </button>
                        <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{selectedMeeting.title}</h3>
                    <div className="flex flex-wrap gap-6 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {selectedMeeting.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        {selectedMeeting.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        {selectedMeeting.participants.length} مشاركين
                      </div>
                    </div>
                  </div>
                </div>

                {/* Meeting Content */}
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column: Briefing & Agenda */}
                    <div className="space-y-8">
                      <section>
                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <Zap size={18} className="text-blue-600" />
                          إيجاز الذكاء الاصطناعي (AI Briefing)
                        </h4>
                        <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Zap size={40} className="text-blue-600" />
                          </div>
                          <p className="text-sm text-blue-900 leading-relaxed italic">
                            "{selectedMeeting.briefing}"
                          </p>
                        </div>
                      </section>

                      <section>
                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <FileText size={18} className="text-slate-400" />
                          جدول الأعمال
                        </h4>
                        <div className="space-y-3">
                          {selectedMeeting.agenda.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                              <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                {i + 1}
                              </div>
                              <span className="text-sm text-slate-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    {/* Right Column: Decisions & Action Items */}
                    <div className="space-y-8">
                      <section>
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2">
                            <Target size={18} className="text-emerald-600" />
                            القرارات والمهام (Action Items)
                          </h4>
                          <button className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline">
                            <Plus size={14} />
                            إضافة مهمة
                          </button>
                        </div>
                        <div className="space-y-4">
                          {selectedMeeting.actionItems.length > 0 ? (
                            selectedMeeting.actionItems.map((item) => (
                              <ActionItemCard key={item.id} item={item} />
                            ))
                          ) : (
                            <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl text-center">
                              <p className="text-sm text-slate-400">لا توجد مهام مسجلة حالياً</p>
                              <button className="mt-4 text-xs font-bold text-blue-600">تسجيل أول قرار</button>
                            </div>
                          )}
                        </div>
                      </section>

                      <section>
                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <MessageSquare size={18} className="text-blue-600" />
                          ملاحظات الاجتماع الحية
                        </h4>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 min-h-[150px]">
                          <textarea 
                            placeholder="اكتب ملاحظات الاجتماع هنا..."
                            className="w-full bg-transparent border-none focus:ring-0 text-sm text-slate-600 resize-none h-full"
                          />
                        </div>
                      </section>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
                        <UserPlus size={18} />
                        دعوة مشارك
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
                        <Play size={18} />
                        بدء العرض التقديمي
                      </button>
                    </div>
                    <button className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
                      إنهاء الاجتماع واعتماد القرارات
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 text-center">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-slate-300 mb-6 shadow-sm">
                  <Calendar size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">اختر اجتماعاً للمتابعة</h3>
                <p className="text-sm text-slate-500 max-w-xs">قم باختيار أحد الاجتماعات المجدولة من القائمة الجانبية لعرض التفاصيل والبدء في إدارة القرارات.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

interface MeetingCardProps {
  meeting: DecisionMeeting;
  isActive: boolean;
  onClick: () => void;
}

const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`p-5 rounded-3xl border-2 transition-all cursor-pointer relative overflow-hidden group ${
        isActive ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-100' : 'bg-white border-slate-100 hover:border-blue-200'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-xl ${isActive ? 'bg-white/20' : 'bg-blue-50 text-blue-600'}`}>
          <Calendar size={20} />
        </div>
        <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
          meeting.status === 'LIVE' ? 'bg-red-500 text-white animate-pulse' : (isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500')
        }`}>
          {meeting.status === 'LIVE' ? 'مباشر' : 'مجدول'}
        </div>
      </div>
      <h4 className={`font-bold text-sm mb-2 leading-tight ${isActive ? 'text-white' : 'text-slate-800'}`}>{meeting.title}</h4>
      <div className={`flex items-center gap-4 text-[10px] ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
        <div className="flex items-center gap-1">
          <Clock size={12} />
          {meeting.time}
        </div>
        <div className="flex items-center gap-1">
          <Users size={12} />
          {meeting.participants.length} مشاركين
        </div>
      </div>
      <div className={`absolute -right-2 -bottom-2 opacity-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-blue-600'}`}>
        <Zap size={80} />
      </div>
    </div>
  );
}

interface ActionItemCardProps {
  item: ActionItem;
}

const ActionItemCard: React.FC<ActionItemCardProps> = ({ item }) => {
  const priorityColors = {
    CRITICAL: 'bg-red-100 text-red-700',
    HIGH: 'bg-amber-100 text-amber-700',
    MEDIUM: 'bg-blue-100 text-blue-700',
    LOW: 'bg-slate-100 text-slate-700'
  };

  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            item.status === 'COMPLETED' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'
          }`}>
            {item.status === 'COMPLETED' && <CheckCircle2 size={12} />}
          </div>
          <h5 className={`text-sm font-bold ${item.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {item.title}
          </h5>
        </div>
        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${priorityColors[item.priority]}`}>
          {item.priority === 'CRITICAL' ? 'حرج' : item.priority === 'HIGH' ? 'عالي' : 'متوسط'}
        </span>
      </div>
      <div className="flex justify-between items-center text-[10px] text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Users size={12} />
            {item.assignee}
          </span>
          <span className={`flex items-center gap-1 ${new Date(item.deadline) < new Date('2026-03-18') && item.status !== 'COMPLETED' ? 'text-red-500 font-bold' : ''}`}>
            <Clock size={12} />
            {item.deadline}
          </span>
        </div>
        <button className="text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          تعديل
        </button>
      </div>
    </div>
  );
}

function NotificationFeed({ meetings }: { meetings: DecisionMeeting[] }) {
  const today = '2026-03-18';
  
  const upcomingMeetings = meetings.filter(m => m.date === today && m.status === 'SCHEDULED');
  
  const overdueItems: { item: ActionItem, meetingTitle: string }[] = [];
  meetings.forEach(m => {
    m.actionItems.forEach(item => {
      if (item.status !== 'COMPLETED' && new Date(item.deadline) < new Date(today)) {
        overdueItems.push({ item, meetingTitle: m.title });
      }
    });
  });

  if (upcomingMeetings.length === 0 && overdueItems.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
      <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
        <ShieldAlert size={18} className="text-red-600" />
        تنبيهات النظام الذكية
      </h4>
      
      <div className="space-y-4">
        {upcomingMeetings.map(m => (
          <div key={m.id} className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shrink-0">
              <Clock size={16} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-blue-800">اجتماع وشيك</p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">{m.title}</p>
              <p className="text-[10px] text-blue-600 mt-1">يبدأ عند الساعة {m.time}</p>
            </div>
          </div>
        ))}

        {overdueItems.map(({ item, meetingTitle }) => (
          <div key={item.id} className="p-3 bg-red-50 border border-red-100 rounded-xl flex gap-3">
            <div className="w-8 h-8 bg-red-600 text-white rounded-lg flex items-center justify-center shrink-0">
              <AlertTriangle size={16} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-red-800">مهمة متأخرة</p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">{item.title}</p>
              <p className="text-[9px] text-slate-500 mt-1">الموعد النهائي: {item.deadline}</p>
              <p className="text-[9px] text-red-600 mt-0.5 font-bold">المصدر: {meetingTitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
