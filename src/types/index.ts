// ============================================================
// PharmChain — Core Type Definitions
// ============================================================

export type UserRole = 'PharmaOrg' | 'DistributorOrg' | 'WholesaleOrg' | 'HospitalOrg' | 'RegulatorOrg' | 'Patient';

export type DrugStatus =
  | 'Manufactured'
  | 'InTransit'
  | 'Received'
  | 'Dispensed'
  | 'Recalled'
  | 'Expired'
  | 'NonCompliant'
  | 'Suspicious'
  | 'Unknown';

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type RecallStatus = 'Active' | 'UnderInvestigation' | 'Closed';

export type ShipmentStatus = 'Pending' | 'InTransit' | 'Delivered' | 'Delayed' | 'Cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  certificateId: string;
  avatar?: string;
  kycVerified: boolean;
  lastLogin: string;
}

export interface DrugProduct {
  drugID: string;
  name: string;
  dosageForm: string;
  strength: string;
  manufacturerID: string;
  regulatoryApprovalID: string;
  registrationDate: string;
  status: DrugStatus;
  description?: string;
  atcCode?: string;
}

export interface DrugBatch {
  batchID: string;
  drugID: string;
  drugName: string;
  batchNumber: string;
  manufacturingDate: string;
  expirationDate: string;
  productionSite: string;
  quantity: number;
  serializedUnits: string[];
  status: DrugStatus;
  coldChainRequired: boolean;
  tempMin: number;
  tempMax: number;
}

export interface SerializedUnit {
  serialNumber: string;
  batchID: string;
  drugName: string;
  currentOwner: string;
  currentLocation: string;
  status: DrugStatus;
  manufacturingDate: string;
  expirationDate: string;
  riskScore: number;
  riskLevel: RiskLevel;
  lastVerified?: string;
}

export interface Shipment {
  shipmentID: string;
  carrierID: string;
  carrierName: string;
  origin: string;
  destination: string;
  senderOrg: string;
  receiverOrg: string;
  status: ShipmentStatus;
  createdAt: string;
  estimatedArrival: string;
  serialNumbers: string[];
  coldChainCompliant: boolean;
  currentTemp?: number;
  currentHumidity?: number;
  gpsLocation?: { lat: number; lng: number };
}

export interface OwnershipRecord {
  transferID: string;
  serialNumber: string;
  senderOrg: string;
  receiverOrg: string;
  shipmentID: string;
  timestamp: string;
  txHash: string;
  blockNumber: number;
}

export interface ColdChainRecord {
  sensorEventID: string;
  shipmentID: string;
  sensorID: string;
  temperature: number;
  humidity: number;
  gpsLocation: { lat: number; lng: number; address: string };
  timestamp: string;
  dataHash: string;
  violation: boolean;
}

export interface VerificationLog {
  verificationID: string;
  serialNumber: string;
  verifierID: string;
  verifierOrg: string;
  scanLocation: string;
  timestamp: string;
  result: 'Valid' | 'Invalid' | 'Recalled' | 'Expired' | 'Suspicious' | 'Unknown';
  riskScore: number;
}

export interface RecallCase {
  recallID: string;
  batchID: string;
  drugName: string;
  reason: string;
  severityLevel: 'Class I' | 'Class II' | 'Class III';
  authorityID: string;
  initiatedAt: string;
  status: RecallStatus;
  affectedUnits: number;
  recoveredUnits: number;
  affectedOrgs: string[];
}

export interface AIAlert {
  alertID: string;
  serialNumber: string;
  drugName: string;
  batchID: string;
  riskScore: number;
  riskLevel: RiskLevel;
  reasons: string[];
  recommendedAction: string;
  timestamp: string;
  status: 'New' | 'Acknowledged' | 'Resolved';
  anomalyType: 'RuleBased' | 'MLDetected' | 'ColdChain' | 'Geographic';
}

export interface ColdChainTrend {
  time: string;
  temperature: number;
  humidity: number;
  minTemp: number;
  maxTemp: number;
}

export interface TraceabilityStep {
  org: string;
  role: string;
  location: string;
  timestamp: string;
  action: string;
  txHash: string;
  status: 'completed' | 'current' | 'pending';
}

export interface ComplianceReport {
  reportID: string;
  type: 'DSCSA' | 'EU_FMD' | 'GDP' | 'WHO';
  period: string;
  generatedAt: string;
  totalTransactions: number;
  compliantCount: number;
  violationCount: number;
  complianceRate: number;
}

export interface Document {
  docID: string;
  name: string;
  type: 'CoA' | 'LabReport' | 'RegulatoryApproval' | 'ShippingDoc' | 'Invoice' | 'Contract' | 'QualityReport';
  uploadedBy: string;
  uploadedAt: string;
  hash: string;
  verified: boolean;
  size: string;
  relatedEntity: string;
}

export interface Notification {
  id: string;
  type: 'alert' | 'recall' | 'transfer' | 'verification' | 'compliance' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface BlockchainStats {
  totalTransactions: number;
  totalBlocks: number;
  totalOrganizations: number;
  activeShipments: number;
  registeredProducts: number;
  activeRecalls: number;
  avgBlockTime: number;
  networkTPS: number;
}

export interface AnalyticsData {
  date: string;
  transfers: number;
  verifications: number;
  registrations: number;
  coldChainEvents: number;
  alerts: number;
}
