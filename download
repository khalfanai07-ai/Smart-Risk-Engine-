
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Cpu, 
  Database, 
  BrainCircuit, 
  Activity, 
  Info, 
  Settings, 
  Play, 
  RefreshCcw,
  Layers,
  Server,
  Network,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Fingerprint,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { calculateRiskScore, RiskInput, ARCHITECTURE_DETAILS } from '../services/riskEngineService';
import { RiskAssessment } from '../types';

const DEFAULT_INPUT: RiskInput = {
  originRisk: 45,
  commodityRisk: 30,
  importerHistoryRisk: 20,
  valueDeviationRisk: 15,
  delayRisk: 10,
  intelRisk: 25,
  aiAdjustment: 5
};

export const RiskEngineView: React.FC = () => {
  const [input, setInput] = useState<RiskInput>(DEFAULT_INPUT);

  const [assessment, setAssessment] = useState<RiskAssessment>(calculateRiskScore(input));
  const [isSimulating, setIsSimulating] = useState(false);

  const handleInputChange = (field: keyof RiskInput, value: number) => {
    const newInput = { ...input, [field]: value };
    setInput(newInput);
    setAssessment(calculateRiskScore(newInput));
  };

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const randomInput: RiskInput = {
        originRisk: Math.floor(Math.random() * 100),
        commodityRisk: Math.floor(Math.random() * 100),
        importerHistoryRisk: Math.floor(Math.random() * 100),
        valueDeviationRisk: Math.floor(Math.random() * 100),
        delayRisk: Math.floor(Math.random() * 100),
        intelRisk: Math.floor(Math.random() * 100),
        aiAdjustment: Math.floor(Math.random() * 40) - 20
      };
      setInput(randomInput);
      setAssessment(calculateRiskScore(randomInput));
      setIsSimulating(false);
    }, 1500);
  };

  const clearSimulation = () => {
    setInput(DEFAULT_INPUT);
    setAssessment(calculateRiskScore(DEFAULT_INPUT));
  };

  const radarData = [
    { subject: 'المنشأ', A: input.originRisk, fullMark: 100 },
    { subject: 'البضاعة', A: input.commodityRisk, fullMark: 100 },
    { subject: 'المستورد', A: input.importerHistoryRisk, fullMark: 100 },
    { subject: 'القيمة', A: input.valueDeviationRisk, fullMark: 100 },
    { subject: 'التأخير', A: input.delayRisk, fullMark: 100 },
    { subject: 'الاستخبارات', A: input.intelRisk, fullMark: 100 },
    { subject: 'AI', A: Math.abs(input.aiAdjustment) * 5, fullMark: 100 },
  ];

  return (
    <div className="space-y-8 pb-20" dir="rtl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Cpu className="text-blue-600" size={32} />
            Smart Risk Engine
          </h2>
          <p className="text-slate-500 mt-1">نظام تحليل المخاطر الجمركية المتقدم - الإصدار 2.5</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={runSimulation}
            disabled={isSimulating}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {isSimulating ? <RefreshCcw className="animate-spin" size={20} /> : <Play size={20} />}
            تشغيل محاكاة عشوائية
          </button>
          <button 
            onClick={clearSimulation}
            className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
          >
            <Trash2 size={20} />
            مسح المحاكاة
          </button>
          <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Settings size={20} />
            الإعدادات
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Simulation Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Layers size={18} className="text-blue-600" />
              مدخلات المحرك (Risk Inputs)
            </h3>
            
            <div className="space-y-6">
              <RiskSlider 
                label="مخاطر المنشأ (Origin)" 
                value={input.originRisk} 
                onChange={(v) => handleInputChange('originRisk', v)} 
              />
              <RiskSlider 
                label="مخاطر البضاعة (Commodity)" 
                value={input.commodityRisk} 
                onChange={(v) => handleInputChange('commodityRisk', v)} 
              />
              <RiskSlider 
                label="تاريخ المستورد (Importer)" 
                value={input.importerHistoryRisk} 
                onChange={(v) => handleInputChange('importerHistoryRisk', v)} 
              />
              <RiskSlider 
                label="انحراف القيمة (Value)" 
                value={input.valueDeviationRisk} 
                onChange={(v) => handleInputChange('valueDeviationRisk', v)} 
              />
              <RiskSlider 
                label="عامل التأخير (Time Delay)" 
                value={input.delayRisk} 
                onChange={(v) => handleInputChange('delayRisk', v)} 
              />
              <RiskSlider 
                label="الاستخبارات الجمركية (Intelligence)" 
                value={input.intelRisk} 
                onChange={(v) => handleInputChange('intelRisk', v)} 
              />
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-blue-600">تعديل الذكاء الاصطناعي (AI Bias)</span>
                  <span className="text-sm font-mono font-bold">{input.aiAdjustment > 0 ? '+' : ''}{input.aiAdjustment}</span>
                </div>
                <input 
                  type="range" 
                  min="-20" 
                  max="20" 
                  value={input.aiAdjustment} 
                  onChange={(e) => handleInputChange('aiAdjustment', parseInt(e.target.value))}
                  className="w-full h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-blue-900 rounded-3xl p-6 text-white shadow-xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Info size={18} />
              معادلة حساب المخاطر
            </h3>
            <div className="bg-blue-800/50 p-4 rounded-xl font-mono text-sm space-y-2">
              <p className="text-blue-200">Score = Σ (Factor_i * Weight_i) + AI_Adj</p>
              <div className="text-[10px] space-y-1 mt-4 opacity-80">
                <p>• المنشأ (Origin): 25%</p>
                <p>• البضاعة (Commodity): 20%</p>
                <p>• المستورد (Importer): 25%</p>
                <p>• القيمة (Value): 15%</p>
                <p>• التأخير (Delay): 10%</p>
                <p>• الاستخبارات (Intelligence): 15%</p>
                <p>• AI Adjustment: 5% (Dynamic)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column: Results & Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Score Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">النتيجة النهائية</p>
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <motion.circle
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 - (440 * assessment.score) / 100 }}
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray="440"
                    className={`${
                      assessment.score > 85 ? 'text-red-600' :
                      assessment.score > 70 ? 'text-red-500' :
                      assessment.score > 40 ? 'text-amber-500' :
                      'text-emerald-500'
                    }`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-slate-800">{assessment.score}</span>
                  <span className="text-xs font-bold text-slate-400">/ 100</span>
                </div>
              </div>
              <div className={`mt-6 px-6 py-2 rounded-full font-bold text-sm ${
                assessment.level === 'CRITICAL' ? 'bg-red-200 text-red-900 border-2 border-red-500 animate-pulse' :
                assessment.level === 'HIGH' ? 'bg-red-100 text-red-700' :
                assessment.level === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                'bg-emerald-100 text-emerald-700'
              }`}>
                {assessment.level === 'CRITICAL' ? 'مستوى خطورة حرج جداً' :
                 assessment.level === 'HIGH' ? 'مستوى خطورة مرتفع' :
                 assessment.level === 'MEDIUM' ? 'مستوى خطورة متوسط' :
                 'مستوى خطورة منخفض'}
              </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">تحليل الأبعاد (Dimension Analysis)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Risk"
                      dataKey="A"
                      stroke="#2563eb"
                      fill="#2563eb"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recommended Action */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800">الإجراء الموصى به من المحرك</h3>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Activity size={14} />
                Real-time Decision
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
                assessment.action === 'INTEL_REVIEW' ? 'bg-red-900 text-white' :
                assessment.action === 'PHYSICAL_INSPECTION' ? 'bg-red-100 text-red-600' :
                assessment.action === 'DOCUMENT_AUDIT' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-700'
              }`}>
                {assessment.action === 'INTEL_REVIEW' ? <Fingerprint size={40} /> : <ShieldAlert size={40} />}
              </div>
              <div className="flex-1 text-center md:text-right">
                <h4 className="text-xl font-bold text-slate-800 mb-1">
                  {assessment.action === 'INTEL_REVIEW' ? 'مراجعة استخباراتية (Intel Review)' :
                   assessment.action === 'PHYSICAL_INSPECTION' ? 'تفتيش فعلي (Physical Inspection)' :
                   assessment.action === 'DOCUMENT_AUDIT' ? 'تدقيق مستندي (Document Audit)' :
                   'إفراج تلقائي (Auto Clearance)'}
                </h4>
                <p className="text-sm text-slate-500">
                  {assessment.action === 'INTEL_REVIEW' ? 'يجب إحالة الشحنة فوراً إلى وحدة الاستخبارات الجمركية للتحقيق المعمق.' :
                   assessment.action === 'PHYSICAL_INSPECTION' ? 'يجب توجيه الشحنة إلى المسار الأحمر للفحص اليدوي واستخدام أجهزة الأشعة.' :
                   assessment.action === 'DOCUMENT_AUDIT' ? 'مراجعة دقيقة للفواتير، شهادات المنشأ، وبوالص الشحن قبل الإفراج.' :
                   'الشحنة مستوفية لمعايير الامتثال، يمكن تمريرها عبر المسار الأخضر مباشرة.'}
                </p>
              </div>
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
                تنفيذ القرار
              </button>
            </div>
          </div>

          {/* Architecture Section */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-8 flex items-center gap-2">
              <Network size={20} className="text-blue-600" />
              هيكلية النظام (System Architecture)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
              {/* Connector Line */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                <ArrowRight className="text-slate-300" size={32} />
              </div>

              {/* Backend Stack */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                    <Server size={20} />
                  </div>
                  <h4 className="font-bold text-slate-700">Backend Infrastructure</h4>
                </div>
                <div className="space-y-3">
                  {ARCHITECTURE_DETAILS.backend.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Stack */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <BrainCircuit size={20} />
                  </div>
                  <h4 className="font-bold text-slate-700">AI & Machine Learning</h4>
                </div>
                <div className="space-y-3">
                  {ARCHITECTURE_DETAILS.ai.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface RiskSliderProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
}

const RiskSlider: React.FC<RiskSliderProps> = ({ label, value, onChange }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-slate-600">{label}</span>
        <span className="text-sm font-mono font-bold text-slate-800">{value}%</span>
      </div>
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer ${
          value > 75 ? 'bg-red-100 accent-red-500' :
          value > 40 ? 'bg-amber-100 accent-amber-500' :
          'bg-emerald-100 accent-emerald-500'
        }`}
      />
    </div>
  );
};
