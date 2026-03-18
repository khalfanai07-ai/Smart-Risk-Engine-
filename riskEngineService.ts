
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type ActionType = 'AUTO_CLEARANCE' | 'DOCUMENT_AUDIT' | 'PHYSICAL_INSPECTION' | 'XRAY_SCANNING' | 'INTEL_REVIEW';

export interface RiskFactor {
  name: string;
  impact: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;
  description: string;
}

export interface AIFeatures {
  transitTime: number;
  delayRatio: number;
  routeDeviation: number;
  shipmentType: string;
  originCountry: string;
  destinationCenter: string;
  inspectionHistory: number; // 0-1 (normalized)
  sealStatus: 'INTACT' | 'VIOLATED';
  timeOfDay: number; // 0-23
  anomalyScore: number; // 0-1
}

export interface RiskAssessment {
  score: number; // 0-100
  level: RiskLevel;
  action: ActionType;
  factors: RiskFactor[];
  timestamp: string;
  geopoliticalContext?: string;
  aiFeatures?: AIFeatures;
  predictedDelay?: number; // in minutes
}

export interface IntelligenceAlert {
  id: string;
  type: 'SMUGGLING_PATTERN' | 'VALUE_DISCREPANCY' | 'ORIGIN_CONFLICT' | 'BLACKLISTED_COMPANY' | 'GEOPOLITICAL_THREAT' | 'SANCTION_MATCH';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  details: string;
  detectedAt: string;
  region?: string;
}

export interface ShipmentMovement {
  id: string;
  from: string;
  to: string;
  departureTime?: string;
  arrivalTime?: string;
  status: 'COMPLETED' | 'IN_TRANSIT' | 'PENDING' | 'DELAYED';
  transportType: 'TRUCK' | 'AIR' | 'SEA';
  sealIntact: boolean;
  location?: string;
}

export interface ComplianceStatus {
  sanctionCheck: 'PASSED' | 'FAILED' | 'PENDING';
  ultimateBeneficiary: string;
  restrictedEntityMatch: boolean;
}

export interface Case {
  id: string;
  shipmentId: string;
  status: 'OPEN' | 'INVESTIGATING' | 'CLOSED' | 'ESCALATED';
  investigator?: string;
  notes: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RiskHotspot {
  id: string;
  name: string;
  x: number;
  y: number;
  intensity: number; // 0-100
  type: 'SMUGGLING' | 'CONGESTION' | 'SECURITY' | 'GEOPOLITICAL';
  description?: string;
  activeThreats?: string[];
}

export interface ShipmentTimestamps {
  arrival: string;
  gateIn?: string;
  gateOut?: string;
  waitingDuration?: number; // in minutes
  clearanceDuration?: number; // in minutes
  totalDuration?: number; // in minutes
  performanceStatus: 'ON_TIME' | 'DELAYED' | 'CRITICAL';
}

export interface ShipmentDetails {
  id: string;
  type: 'NORMAL' | 'GREEN_CORRIDOR' | 'DIRECT_TRANSFER';
  origin: string;
  destination: string;
  currentLocation: string;
  status: string;
  company: string;
  goodsType: string;
  weight: number;
  value: number;
  frequency: number; // Number of imports in last 30 days
  riskAssessment?: RiskAssessment;
  intelligenceAlerts: IntelligenceAlert[];
  case?: Case;
  timestamps: ShipmentTimestamps;
  steps: {
    label: string;
    status: 'completed' | 'current' | 'pending';
    description: string;
    time?: string;
    location?: string;
  }[];
  alerts: string[];
  movements?: ShipmentMovement[];
  compliance?: ComplianceStatus;
  routePath?: { lat: number; lng: number }[];
}

export interface GPSLocation {
  lat: number;
  lng: number;
  speed?: number;
  heading?: number;
  timestamp: string;
}

export interface RouteCheckpoint {
  id: string;
  name: string;
  location: GPSLocation;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'WAITING' | 'PENDING' | 'ALERT';
  arrivalActual?: string;
  arrivalPlanned: string;
  sealIntact?: boolean;
}

export interface RoutePoint {
  id: string;
  name: string;
  x: number;
  y: number;
  type: 'PORT' | 'BORDER' | 'AIRPORT' | 'WAREHOUSE';
}

export interface RouteDefinition {
  id: string;
  name: string;
  points: RoutePoint[];
  color: string;
}

export interface LiveShipmentTracking {
  id: string;
  declarationId: string;
  routeId: string;
  currentLocation: GPSLocation;
  route: RouteCheckpoint[];
  eta: string;
  status: 'NORMAL' | 'DELAYED' | 'CRITICAL';
  riskScore: number;
  zone: 'DUBAI' | 'HATTA' | 'JEBEL_ALI' | 'SHARJAH' | 'ABU_DHABI';
}

export type ChallengeType = 'OPERATIONAL' | 'SECURITY' | 'EXTERNAL' | 'GEOPOLITICAL';
export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Challenge {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  severity: Severity;
  detectedAt: string;
  location?: string;
  impactScore: number; // 0-100
  relatedShipmentsCount: number;
}

export interface Recommendation {
  id: string;
  challengeId: string;
  title: string;
  action: string;
  benefit: string;
  category: 'OPERATIONAL' | 'SECURITY' | 'LOGISTICS';
  priority: 'URGENCY' | 'STRATEGIC' | 'ROUTINE';
}

export interface SmartAlert {
  id: string;
  type: 'URGENT' | 'MEDIUM' | 'INFO';
  title: string;
  message: string;
  timestamp: string;
  target: 'CUSTOMS_CENTERS' | 'INTELLIGENCE' | 'OPERATIONS';
  isRead: boolean;
}

export interface ActionItem {
  id: string;
  title: string;
  assignee: string;
  deadline: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  relatedShipmentId?: string;
  relatedCenter?: string;
}

export interface DecisionMeeting {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED';
  participants: string[];
  agenda: string[];
  briefing?: string;
  report?: {
    currentStatus: string;
    topChallenges: string[];
    trendAnalysis: 'IMPROVING' | 'DETERIORATING' | 'STABLE';
  };
  recommendations?: string[];
  decisions?: string[];
  actionItems: ActionItem[];
}
