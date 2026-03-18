
import { RiskAssessment, RiskLevel, ActionType, RiskFactor } from '../types';

export interface RiskInput {
  originRisk: number; // 0-100
  commodityRisk: number; // 0-100
  importerHistoryRisk: number; // 0-100
  valueDeviationRisk: number; // 0-100
  delayRisk: number; // 0-100 (New: Time-based risk)
  intelRisk: number; // 0-100 (New: Customs Intelligence Integration)
  aiAdjustment: number; // -20 to +20
}

export const calculateRiskScore = (input: RiskInput): RiskAssessment => {
  const { originRisk, commodityRisk, importerHistoryRisk, valueDeviationRisk, delayRisk, intelRisk, aiAdjustment } = input;
  
  // Weights
  const W_ORIGIN = 0.20;
  const W_COMMODITY = 0.15;
  const W_IMPORTER = 0.20;
  const W_VALUE = 0.15;
  const W_DELAY = 0.10; 
  const W_INTEL = 0.15; // 15% weight for Customs Intelligence
  const W_AI = 0.05;

  // Weighted Score
  let rawScore = (originRisk * W_ORIGIN) + 
                 (commodityRisk * W_COMMODITY) + 
                 (importerHistoryRisk * W_IMPORTER) + 
                 (valueDeviationRisk * W_VALUE) +
                 (delayRisk * W_DELAY) +
                 (intelRisk * W_INTEL);
  
  // AI Adjustment
  let finalScore = Math.min(100, Math.max(0, rawScore + aiAdjustment));

  let level: RiskLevel = 'LOW';
  let action: ActionType = 'AUTO_CLEARANCE';

  if (finalScore > 85) {
    level = 'CRITICAL';
    action = 'INTEL_REVIEW';
  } else if (finalScore > 70) {
    level = 'HIGH';
    action = 'PHYSICAL_INSPECTION';
  } else if (finalScore > 40) {
    level = 'MEDIUM';
    action = 'DOCUMENT_AUDIT';
  }

  const factors: RiskFactor[] = [
    { 
      name: 'بلد المنشأ', 
      impact: originRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: originRisk, 
      description: `مستوى الخطورة المرتبط بالمنشأ الجغرافي: ${originRisk}%` 
    },
    { 
      name: 'نوع البضاعة', 
      impact: commodityRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: commodityRisk, 
      description: `تصنيف البضاعة حسب قوائم المراقبة: ${commodityRisk}%` 
    },
    { 
      name: 'تاريخ المستورد', 
      impact: importerHistoryRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: importerHistoryRisk, 
      description: `سجل الامتثال السابق للمستورد: ${importerHistoryRisk}%` 
    },
    { 
      name: 'انحراف القيمة', 
      impact: valueDeviationRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: valueDeviationRisk, 
      description: `مدى تباين القيمة المصرح عنها عن المتوسط: ${valueDeviationRisk}%` 
    },
    { 
      name: 'عامل التأخير', 
      impact: delayRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: delayRisk, 
      description: `تحليل زمن الانتظار والتخليص: ${delayRisk}%` 
    },
    { 
      name: 'الاستخبارات الجمركية', 
      impact: intelRisk > 50 ? 'NEGATIVE' : 'POSITIVE', 
      score: intelRisk, 
      description: `تكامل بيانات الاستخبارات والأنماط المشبوهة: ${intelRisk}%` 
    },
  ];

  return {
    score: Math.round(finalScore),
    level,
    action,
    factors,
    timestamp: new Date().toISOString()
  };
};

export const ARCHITECTURE_DETAILS = {
  backend: [
    "Node.js / Express API Layer",
    "PostgreSQL for Transactional Data",
    "Redis for Real-time Rule Caching",
    "Apache Kafka for Streaming Ingestion"
  ],
  ai: [
    "XGBoost for Tabular Risk Prediction",
    "TensorFlow for Pattern Recognition (CNN/RNN)",
    "Vector Database (Pinecone) for Similarity Search",
    "LLM (Gemini) for Unstructured Document Analysis"
  ]
};
