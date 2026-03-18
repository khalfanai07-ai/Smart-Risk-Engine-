
import { RiskAssessment, RiskFactor, ShipmentDetails, RiskLevel, ActionType, AIFeatures } from '../types';

const SENSITIVE_GOODS = ['electronics', 'chemicals', 'luxury', 'tobacco', 'alcohol', 'dual-use'];
const BLACKLISTED_COMPANIES = ['Global Traders X', 'Shadow Logistics', 'Frontier Solutions Ltd'];
const HIGH_RISK_ORIGINS = ['Country X', 'Port Y', 'Conflict Zone A', 'الصين', 'ألمانيا'];
const GEOPOLITICAL_HOTSPOTS = ['Strait of Hormuz', 'Red Sea', 'Gulf of Aden'];

/**
 * AI Risk Scoring Model (As per user request)
 * risk_score = (
 *   0.25 * delay_ratio +
 *   0.20 * route_deviation +
 *   0.15 * inspection_history +
 *   0.10 * high_risk_country +
 *   0.10 * seal_violation +
 *   0.20 * anomaly_score
 * )
 */
export function calculateAIRiskScore(features: AIFeatures): number {
  const highRiskCountry = HIGH_RISK_ORIGINS.includes(features.originCountry) ? 1 : 0;
  const sealViolation = features.sealStatus === 'VIOLATED' ? 1 : 0;

  const score = (
    0.25 * features.delayRatio +
    0.20 * features.routeDeviation +
    0.15 * features.inspectionHistory +
    0.10 * highRiskCountry +
    0.10 * sealViolation +
    0.20 * features.anomalyScore
  );

  return Math.min(100, score * 100);
}

/**
 * Delay Prediction Model
 */
export function predictDelay(distance: number, traffic: number, timeOfDay: number, historicalDelay: number): number {
  // Simplified linear prediction model
  const baseDelay = (distance / 100) * 10; // 10 mins per 100km
  const trafficImpact = traffic * 20; // up to 20 mins traffic delay
  const timeImpact = (timeOfDay >= 8 && timeOfDay <= 10) || (timeOfDay >= 16 && timeOfDay <= 18) ? 30 : 5; // Rush hour
  
  return baseDelay + trafficImpact + timeImpact + (historicalDelay * 0.5);
}

export function calculateRisk(shipment: Partial<ShipmentDetails>): RiskAssessment {
  const factors: RiskFactor[] = [];
  
  // Extract or generate AI features for the specific model
  const aiFeatures: AIFeatures = shipment.riskAssessment?.aiFeatures || {
    transitTime: shipment.timestamps?.totalDuration || 120,
    delayRatio: (shipment.timestamps?.waitingDuration || 0) / 300,
    routeDeviation: Math.random() * 0.3, // Simulated
    shipmentType: shipment.goodsType || 'NORMAL',
    originCountry: shipment.origin || 'UNKNOWN',
    destinationCenter: shipment.destination || 'UNKNOWN',
    inspectionHistory: Math.random(), // Simulated 0-1
    sealStatus: shipment.movements?.some(m => !m.sealIntact) ? 'VIOLATED' : 'INTACT',
    timeOfDay: new Date().getHours(),
    anomalyScore: Math.random() // Simulated 0-1
  };

  const score = calculateAIRiskScore(aiFeatures);
  const predictedDelay = predictDelay(150, 0.4, aiFeatures.timeOfDay, 15);

  // Map factors for UI display
  if (aiFeatures.anomalyScore > 0.8) {
    factors.push({ name: 'كشف شذوذ (Anomaly)', impact: 'NEGATIVE', score: 20, description: '🚨 سلوك غير طبيعي تم رصده بواسطة محرك الذكاء الاصطناعي.' });
  }
  if (aiFeatures.sealStatus === 'VIOLATED') {
    factors.push({ name: 'حالة الرصاص', impact: 'NEGATIVE', score: 10, description: 'تم رصد انتهاك في الرصاص الجمركي.' });
  }
  if (aiFeatures.routeDeviation > 0.2) {
    factors.push({ name: 'انحراف المسار', impact: 'NEGATIVE', score: 15, description: 'انحراف ملحوظ عن المسار المخطط له.' });
  }
  if (HIGH_RISK_ORIGINS.includes(aiFeatures.originCountry)) {
    factors.push({ name: 'بلد المنشأ', impact: 'NEGATIVE', score: 10, description: 'بلد المنشأ مصنف كعالي المخاطر.' });
  }

  let level: RiskLevel = 'LOW';
  let action: ActionType = 'AUTO_CLEARANCE';

  if (score > 85) {
    level = 'CRITICAL';
    action = 'INTEL_REVIEW';
  } else if (score > 70) {
    level = 'HIGH';
    action = 'PHYSICAL_INSPECTION';
  } else if (score > 40) {
    level = 'MEDIUM';
    action = 'DOCUMENT_AUDIT';
  }

  return {
    score,
    level,
    action,
    factors,
    timestamp: new Date().toISOString(),
    aiFeatures,
    predictedDelay
  };
}

export function getIntelligenceAlerts(shipment: Partial<ShipmentDetails>) {
  const alerts = [];
  
  if (BLACKLISTED_COMPANIES.includes(shipment.company || '')) {
    alerts.push({
      id: `INT-${Math.random().toString(36).substr(2, 9)}`,
      type: 'BLACKLISTED_COMPANY',
      severity: 'CRITICAL',
      message: 'الشركة مرتبطة بنمط تهريب سابق',
      details: 'تم رصد مخالفات سابقة لهذه الشركة في منفذ جبل علي.',
      detectedAt: new Date().toISOString()
    });
  }

  if (shipment.value && shipment.value > 1000000 && shipment.frequency && shipment.frequency < 2) {
    alerts.push({
      id: `INT-${Math.random().toString(36).substr(2, 9)}`,
      type: 'VALUE_DISCREPANCY',
      severity: 'WARNING',
      message: 'تضارب في بيانات القيمة',
      details: 'قيمة الشحنة مرتفعة جداً مقارنة بتاريخ الشركة المستوردة.',
      detectedAt: new Date().toISOString()
    });
  }

  return alerts;
}

export function generateRandomShipment(): ShipmentDetails {
  const ids = ['CN4-8821', 'CN3-9912', 'CN4-5521', 'CN3-1102', 'CN4-4432'];
  const companies = ['Oman Logistics Co', 'Global Traders X', 'Dubai Fast Ship', 'Desert Express', 'Shadow Logistics'];
  const goods = ['Vegetables', 'Electronics', 'Luxury Watches', 'Chemicals', 'Textiles'];
  const origins = ['سلطنة عمان', 'ميناء خورفكان', 'الصين', 'ألمانيا', 'الهند'];
  const destinations = ['ميناء جبل علي', 'ميناء راشد', 'مطار آل مكتوم'];

  const id = ids[Math.floor(Math.random() * ids.length)] + '-' + Math.floor(Math.random() * 1000);
  const company = companies[Math.floor(Math.random() * companies.length)];
  const goodsType = goods[Math.floor(Math.random() * goods.length)];
  const origin = origins[Math.floor(Math.random() * origins.length)];
  const destination = destinations[Math.floor(Math.random() * destinations.length)];
  const type = id.startsWith('CN4') ? 'GREEN_CORRIDOR' : 'DIRECT_TRANSFER';

  const baseShipment: Partial<ShipmentDetails> = {
    id,
    company,
    goodsType,
    origin,
    destination,
    type,
    weight: Math.floor(Math.random() * 20000) + 100,
    value: Math.floor(Math.random() * 2000000) + 1000,
    frequency: Math.floor(Math.random() * 20),
  };

  const risk = calculateRisk(baseShipment);
  const intel = getIntelligenceAlerts(baseShipment);

  return {
    ...baseShipment as ShipmentDetails,
    currentLocation: 'منفذ الدخول',
    status: 'قيد المراجعة',
    riskAssessment: risk,
    intelligenceAlerts: intel,
    timestamps: {
      arrival: new Date().toISOString(),
      performanceStatus: 'ON_TIME'
    },
    alerts: [],
    steps: []
  };
}
