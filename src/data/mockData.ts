// ============================================================
// PharmChain — Mock Data for Demo
// ============================================================

import type {
  User, DrugProduct, DrugBatch, SerializedUnit, Shipment,
  OwnershipRecord, ColdChainRecord, VerificationLog, RecallCase,
  AIAlert, ColdChainTrend, TraceabilityStep, ComplianceReport,
  Document, Notification, BlockchainStats, AnalyticsData
} from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'u001', name: 'Dr. Sarah Chen', email: 'sarah.chen@pharmaorg.com',
    role: 'PharmaOrg', organization: 'PharmaOrg — VinaPharma JSC',
    certificateId: 'CERT-PHARMA-2024-001', kycVerified: true, lastLogin: '2025-01-15T08:30:00Z'
  },
  {
    id: 'u002', name: 'Michael Nguyen', email: 'm.nguyen@distributororg.com',
    role: 'DistributorOrg', organization: 'DistributorOrg — MedDistribute Ltd',
    certificateId: 'CERT-DIST-2024-002', kycVerified: true, lastLogin: '2025-01-15T09:15:00Z'
  },
  {
    id: 'u003', name: 'Linh Tran', email: 'linh.tran@wholesaleorg.com',
    role: 'WholesaleOrg', organization: 'WholesaleOrg — PharmaWholesale Co.',
    certificateId: 'CERT-WHOLE-2024-003', kycVerified: true, lastLogin: '2025-01-15T07:45:00Z'
  },
  {
    id: 'u004', name: 'Dr. James Park', email: 'j.park@hospitalorg.com',
    role: 'HospitalOrg', organization: 'HospitalOrg — Bach Mai Hospital',
    certificateId: 'CERT-HOSP-2024-004', kycVerified: true, lastLogin: '2025-01-15T10:00:00Z'
  },
  {
    id: 'u005', name: 'Inspecto. Anna Vo', email: 'a.vo@regulatororg.gov',
    role: 'RegulatorOrg', organization: 'RegulatorOrg — Drug Administration of Vietnam',
    certificateId: 'CERT-REG-2024-005', kycVerified: true, lastLogin: '2025-01-15T08:00:00Z'
  },
  {
    id: 'u006', name: 'Nguyen Van A', email: 'patient@email.com',
    role: 'Patient', organization: 'N/A',
    certificateId: 'CERT-PAT-2024-006', kycVerified: false, lastLogin: '2025-01-14T16:00:00Z'
  },
];

export const MOCK_DRUGS: DrugProduct[] = [
  {
    drugID: 'DRUG-001', name: 'Amoxicillin 500mg Capsules', dosageForm: 'Capsule',
    strength: '500mg', manufacturerID: 'PHARMA-VN-001', regulatoryApprovalID: 'DAV-2023-AM500',
    registrationDate: '2023-03-15', status: 'Manufactured', description: 'Broad-spectrum antibiotic', atcCode: 'J01CA04'
  },
  {
    drugID: 'DRUG-002', name: 'Insulin Glargine 100U/mL Injection', dosageForm: 'Solution for injection',
    strength: '100 U/mL', manufacturerID: 'PHARMA-VN-001', regulatoryApprovalID: 'DAV-2023-INS100',
    registrationDate: '2023-05-20', status: 'InTransit', description: 'Long-acting insulin analogue', atcCode: 'A10AE04'
  },
  {
    drugID: 'DRUG-003', name: 'Paracetamol 500mg Tablets', dosageForm: 'Tablet',
    strength: '500mg', manufacturerID: 'PHARMA-VN-002', regulatoryApprovalID: 'DAV-2022-PCT500',
    registrationDate: '2022-11-10', status: 'Dispensed', description: 'Analgesic and antipyretic', atcCode: 'N02BE01'
  },
  {
    drugID: 'DRUG-004', name: 'Atorvastatin 20mg Tablets', dosageForm: 'Tablet',
    strength: '20mg', manufacturerID: 'PHARMA-VN-001', regulatoryApprovalID: 'DAV-2024-ATV20',
    registrationDate: '2024-01-08', status: 'Manufactured', description: 'HMG-CoA reductase inhibitor', atcCode: 'C10AA05'
  },
  {
    drugID: 'DRUG-005', name: 'Metformin HCl 850mg Tablets', dosageForm: 'Tablet',
    strength: '850mg', manufacturerID: 'PHARMA-VN-003', regulatoryApprovalID: 'DAV-2023-MET850',
    registrationDate: '2023-08-25', status: 'Recalled', description: 'Biguanide antidiabetic', atcCode: 'A10BA02'
  },
];

export const MOCK_BATCHES: DrugBatch[] = [
  {
    batchID: 'BATCH-AM500-2024-001', drugID: 'DRUG-001', drugName: 'Amoxicillin 500mg',
    batchNumber: 'AM500-240115', manufacturingDate: '2024-01-15', expirationDate: '2026-01-14',
    productionSite: 'VinaPharma Plant A — Hanoi', quantity: 10000, status: 'InTransit',
    serializedUnits: ['SN-AM500-000001', 'SN-AM500-000002', 'SN-AM500-000003'],
    coldChainRequired: false, tempMin: 15, tempMax: 30
  },
  {
    batchID: 'BATCH-INS100-2024-002', drugID: 'DRUG-002', drugName: 'Insulin Glargine 100U/mL',
    batchNumber: 'INS100-240120', manufacturingDate: '2024-01-20', expirationDate: '2025-07-19',
    productionSite: 'VinaPharma Biotech — HCMC', quantity: 5000, status: 'InTransit',
    serializedUnits: ['SN-INS100-000001', 'SN-INS100-000002'],
    coldChainRequired: true, tempMin: 2, tempMax: 8
  },
  {
    batchID: 'BATCH-PCT500-2023-003', drugID: 'DRUG-003', drugName: 'Paracetamol 500mg',
    batchNumber: 'PCT500-231001', manufacturingDate: '2023-10-01', expirationDate: '2025-09-30',
    productionSite: 'MedPharma Plant — Da Nang', quantity: 50000, status: 'Received',
    serializedUnits: ['SN-PCT500-000001', 'SN-PCT500-000002', 'SN-PCT500-000003', 'SN-PCT500-000004'],
    coldChainRequired: false, tempMin: 15, tempMax: 25
  },
  {
    batchID: 'BATCH-MET850-2024-004', drugID: 'DRUG-005', drugName: 'Metformin HCl 850mg',
    batchNumber: 'MET850-240210', manufacturingDate: '2024-02-10', expirationDate: '2026-02-09',
    productionSite: 'PharmaCo Plant — Can Tho', quantity: 20000, status: 'Recalled',
    serializedUnits: ['SN-MET850-000001', 'SN-MET850-000002'],
    coldChainRequired: false, tempMin: 15, tempMax: 30
  },
];

export const MOCK_SERIAL_UNITS: SerializedUnit[] = [
  {
    serialNumber: 'SN-AM500-000001', batchID: 'BATCH-AM500-2024-001', drugName: 'Amoxicillin 500mg',
    currentOwner: 'DistributorOrg', currentLocation: 'MedDistribute Warehouse — Hanoi',
    status: 'InTransit', manufacturingDate: '2024-01-15', expirationDate: '2026-01-14',
    riskScore: 12, riskLevel: 'Low', lastVerified: '2025-01-10T09:00:00Z'
  },
  {
    serialNumber: 'SN-INS100-000001', batchID: 'BATCH-INS100-2024-002', drugName: 'Insulin Glargine',
    currentOwner: 'WholesaleOrg', currentLocation: 'PharmaWholesale Cold Storage — HCMC',
    status: 'InTransit', manufacturingDate: '2024-01-20', expirationDate: '2025-07-19',
    riskScore: 45, riskLevel: 'Medium', lastVerified: '2025-01-12T14:30:00Z'
  },
  {
    serialNumber: 'SN-PCT500-000001', batchID: 'BATCH-PCT500-2023-003', drugName: 'Paracetamol 500mg',
    currentOwner: 'HospitalOrg', currentLocation: 'Bach Mai Hospital Pharmacy',
    status: 'Received', manufacturingDate: '2023-10-01', expirationDate: '2025-09-30',
    riskScore: 8, riskLevel: 'Low', lastVerified: '2025-01-14T11:00:00Z'
  },
  {
    serialNumber: 'SN-MET850-000001', batchID: 'BATCH-MET850-2024-004', drugName: 'Metformin HCl 850mg',
    currentOwner: 'HospitalOrg', currentLocation: 'City Pharmacy — HCMC',
    status: 'Recalled', manufacturingDate: '2024-02-10', expirationDate: '2026-02-09',
    riskScore: 95, riskLevel: 'Critical', lastVerified: '2025-01-13T16:45:00Z'
  },
  {
    serialNumber: 'SN-UNKNOWN-999', batchID: 'UNKNOWN', drugName: 'Unknown Product',
    currentOwner: 'Unknown', currentLocation: 'Street Market — Unknown',
    status: 'Unknown', manufacturingDate: 'N/A', expirationDate: 'N/A',
    riskScore: 88, riskLevel: 'Critical'
  },
];

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    shipmentID: 'SHIP-2025-001', carrierID: 'CARRIER-001', carrierName: 'VinaCargo Express',
    origin: 'VinaPharma Plant A — Hanoi', destination: 'MedDistribute Warehouse — HCMC',
    senderOrg: 'PharmaOrg', receiverOrg: 'DistributorOrg',
    status: 'InTransit', createdAt: '2025-01-10T08:00:00Z', estimatedArrival: '2025-01-17T18:00:00Z',
    serialNumbers: ['SN-AM500-000001', 'SN-AM500-000002'], coldChainCompliant: true,
    currentTemp: 22.4, currentHumidity: 58, gpsLocation: { lat: 16.04, lng: 108.24 }
  },
  {
    shipmentID: 'SHIP-2025-002', carrierID: 'CARRIER-002', carrierName: 'MedCold Logistics',
    origin: 'VinaPharma Biotech — HCMC', destination: 'PharmaWholesale Cold Storage — Hanoi',
    senderOrg: 'PharmaOrg', receiverOrg: 'WholesaleOrg',
    status: 'InTransit', createdAt: '2025-01-12T10:00:00Z', estimatedArrival: '2025-01-16T20:00:00Z',
    serialNumbers: ['SN-INS100-000001', 'SN-INS100-000002'], coldChainCompliant: false,
    currentTemp: 9.2, currentHumidity: 72, gpsLocation: { lat: 20.97, lng: 105.83 }
  },
  {
    shipmentID: 'SHIP-2025-003', carrierID: 'CARRIER-001', carrierName: 'VinaCargo Express',
    origin: 'MedDistribute Warehouse — Hanoi', destination: 'Bach Mai Hospital — Hanoi',
    senderOrg: 'DistributorOrg', receiverOrg: 'HospitalOrg',
    status: 'Delivered', createdAt: '2025-01-08T09:00:00Z', estimatedArrival: '2025-01-08T15:00:00Z',
    serialNumbers: ['SN-PCT500-000001', 'SN-PCT500-000002'], coldChainCompliant: true,
    currentTemp: 20.1, currentHumidity: 55
  },
];

export const MOCK_OWNERSHIP_HISTORY: OwnershipRecord[] = [
  {
    transferID: 'TRF-001', serialNumber: 'SN-AM500-000001',
    senderOrg: 'PharmaOrg', receiverOrg: 'DistributorOrg',
    shipmentID: 'SHIP-2025-001', timestamp: '2025-01-10T08:30:00Z',
    txHash: '0xa3f8...d291', blockNumber: 14523
  },
  {
    transferID: 'TRF-002', serialNumber: 'SN-INS100-000001',
    senderOrg: 'PharmaOrg', receiverOrg: 'WholesaleOrg',
    shipmentID: 'SHIP-2025-002', timestamp: '2025-01-12T10:30:00Z',
    txHash: '0xb7c1...e443', blockNumber: 14601
  },
  {
    transferID: 'TRF-003', serialNumber: 'SN-PCT500-000001',
    senderOrg: 'DistributorOrg', receiverOrg: 'HospitalOrg',
    shipmentID: 'SHIP-2025-003', timestamp: '2025-01-08T15:30:00Z',
    txHash: '0xd9e2...f812', blockNumber: 14387
  },
];

export const MOCK_COLD_CHAIN: ColdChainRecord[] = [
  {
    sensorEventID: 'IOT-001', shipmentID: 'SHIP-2025-002', sensorID: 'SENSOR-COLD-001',
    temperature: 9.2, humidity: 72, gpsLocation: { lat: 20.97, lng: 105.83, address: 'Hanoi, Vietnam' },
    timestamp: '2025-01-15T14:30:00Z', dataHash: 'sha256:7f83b...', violation: true
  },
  {
    sensorEventID: 'IOT-002', shipmentID: 'SHIP-2025-001', sensorID: 'SENSOR-001',
    temperature: 22.4, humidity: 58, gpsLocation: { lat: 16.04, lng: 108.24, address: 'Da Nang, Vietnam' },
    timestamp: '2025-01-15T12:00:00Z', dataHash: 'sha256:8a92c...', violation: false
  },
];

export const MOCK_COLD_CHAIN_TRENDS: ColdChainTrend[] = [
  { time: '08:00', temperature: 4.2, humidity: 65, minTemp: 2, maxTemp: 8 },
  { time: '09:00', temperature: 4.8, humidity: 66, minTemp: 2, maxTemp: 8 },
  { time: '10:00', temperature: 5.1, humidity: 68, minTemp: 2, maxTemp: 8 },
  { time: '11:00', temperature: 6.3, humidity: 70, minTemp: 2, maxTemp: 8 },
  { time: '12:00', temperature: 7.2, humidity: 71, minTemp: 2, maxTemp: 8 },
  { time: '13:00', temperature: 8.5, humidity: 72, minTemp: 2, maxTemp: 8 },
  { time: '14:00', temperature: 9.2, humidity: 74, minTemp: 2, maxTemp: 8 },
  { time: '15:00', temperature: 8.1, humidity: 73, minTemp: 2, maxTemp: 8 },
  { time: '16:00', temperature: 7.4, humidity: 70, minTemp: 2, maxTemp: 8 },
  { time: '17:00', temperature: 6.8, humidity: 68, minTemp: 2, maxTemp: 8 },
  { time: '18:00', temperature: 5.9, humidity: 67, minTemp: 2, maxTemp: 8 },
];

export const MOCK_VERIFICATION_LOGS: VerificationLog[] = [
  {
    verificationID: 'VER-001', serialNumber: 'SN-PCT500-000001',
    verifierID: 'u004', verifierOrg: 'HospitalOrg', scanLocation: 'Bach Mai Hospital — Pharmacy',
    timestamp: '2025-01-14T11:00:00Z', result: 'Valid', riskScore: 8
  },
  {
    verificationID: 'VER-002', serialNumber: 'SN-MET850-000001',
    verifierID: 'u004', verifierOrg: 'HospitalOrg', scanLocation: 'City Pharmacy — HCMC',
    timestamp: '2025-01-13T16:45:00Z', result: 'Recalled', riskScore: 95
  },
  {
    verificationID: 'VER-003', serialNumber: 'SN-UNKNOWN-999',
    verifierID: 'u004', verifierOrg: 'HospitalOrg', scanLocation: 'Unknown Clinic',
    timestamp: '2025-01-12T09:30:00Z', result: 'Unknown', riskScore: 88
  },
  {
    verificationID: 'VER-004', serialNumber: 'SN-INS100-000001',
    verifierID: 'u003', verifierOrg: 'WholesaleOrg', scanLocation: 'PharmaWholesale Warehouse',
    timestamp: '2025-01-12T14:30:00Z', result: 'Valid', riskScore: 45
  },
];

export const MOCK_RECALLS: RecallCase[] = [
  {
    recallID: 'RECALL-2025-001', batchID: 'BATCH-MET850-2024-004',
    drugName: 'Metformin HCl 850mg', reason: 'Contamination detected — above acceptable NDMA levels',
    severityLevel: 'Class I', authorityID: 'RegulatorOrg',
    initiatedAt: '2025-01-13T10:00:00Z', status: 'Active',
    affectedUnits: 20000, recoveredUnits: 14320, affectedOrgs: ['DistributorOrg', 'WholesaleOrg', 'HospitalOrg']
  },
  {
    recallID: 'RECALL-2024-009', batchID: 'BATCH-XYZ-2024-009',
    drugName: 'Losartan Potassium 50mg', reason: 'Packaging defect — label mix-up',
    severityLevel: 'Class II', authorityID: 'RegulatorOrg',
    initiatedAt: '2024-11-20T14:00:00Z', status: 'Closed',
    affectedUnits: 5000, recoveredUnits: 5000, affectedOrgs: ['DistributorOrg', 'HospitalOrg']
  },
  {
    recallID: 'RECALL-2024-007', batchID: 'BATCH-ABC-2024-007',
    drugName: 'Ceftriaxone 1g Injection', reason: 'Sterility failure in batch testing',
    severityLevel: 'Class I', authorityID: 'RegulatorOrg',
    initiatedAt: '2024-09-05T09:00:00Z', status: 'UnderInvestigation',
    affectedUnits: 3000, recoveredUnits: 1850, affectedOrgs: ['WholesaleOrg', 'HospitalOrg']
  },
];

export const MOCK_AI_ALERTS: AIAlert[] = [
  {
    alertID: 'ALERT-001', serialNumber: 'SN-MET850-000001', drugName: 'Metformin HCl 850mg',
    batchID: 'BATCH-MET850-2024-004', riskScore: 95, riskLevel: 'Critical',
    reasons: ['Recalled product detected at dispensing point', 'Product already RECALLED — cannot dispense again'],
    recommendedAction: 'Block dispensing and notify RegulatorOrg immediately',
    timestamp: '2025-01-13T16:45:00Z', status: 'New', anomalyType: 'RuleBased'
  },
  {
    alertID: 'ALERT-002', serialNumber: 'SN-UNKNOWN-999', drugName: 'Unknown Product',
    batchID: 'UNKNOWN', riskScore: 88, riskLevel: 'Critical',
    reasons: ['Unknown serial number — product not registered on blockchain', 'Potential counterfeit detected'],
    recommendedAction: 'Block dispensing and notify RegulatorOrg immediately',
    timestamp: '2025-01-12T09:30:00Z', status: 'Acknowledged', anomalyType: 'RuleBased'
  },
  {
    alertID: 'ALERT-003', serialNumber: 'SN-INS100-000001', drugName: 'Insulin Glargine 100U/mL',
    batchID: 'BATCH-INS100-2024-002', riskScore: 45, riskLevel: 'Medium',
    reasons: ['Cold chain violation detected — temperature exceeded 8°C', 'Product may be compromised'],
    recommendedAction: 'Monitor and require additional verification',
    timestamp: '2025-01-15T14:30:00Z', status: 'New', anomalyType: 'ColdChain'
  },
  {
    alertID: 'ALERT-004', serialNumber: 'SN-AM500-000003', drugName: 'Amoxicillin 500mg',
    batchID: 'BATCH-AM500-2024-001', riskScore: 68, riskLevel: 'High',
    reasons: ['Duplicate scan detected in geographically impossible timeframe', 'Potential serial number clone'],
    recommendedAction: 'Flag product and notify responsible stakeholder',
    timestamp: '2025-01-14T08:15:00Z', status: 'New', anomalyType: 'Geographic'
  },
  {
    alertID: 'ALERT-005', serialNumber: 'SN-PCT500-000004', drugName: 'Paracetamol 500mg',
    batchID: 'BATCH-PCT500-2023-003', riskScore: 22, riskLevel: 'Low',
    reasons: ['Minor route deviation detected'],
    recommendedAction: 'Allow normal operation — monitor',
    timestamp: '2025-01-11T12:00:00Z', status: 'Resolved', anomalyType: 'MLDetected'
  },
];

export const MOCK_TRACEABILITY: TraceabilityStep[] = [
  {
    org: 'PharmaOrg', role: 'Manufacturer', location: 'VinaPharma Plant A — Hanoi',
    timestamp: '2024-01-15T06:00:00Z', action: 'Drug Manufactured & Batch Registered',
    txHash: '0xa3f8b2c1d291e4f5...', status: 'completed'
  },
  {
    org: 'PharmaOrg', role: 'Manufacturer', location: 'VinaPharma QA Lab — Hanoi',
    timestamp: '2024-01-16T09:00:00Z', action: 'Quality Control Passed — CoA Issued',
    txHash: '0xb4c9d3e2f582a7b8...', status: 'completed'
  },
  {
    org: 'DistributorOrg', role: 'Distributor', location: 'MedDistribute Warehouse — Hanoi',
    timestamp: '2025-01-10T10:30:00Z', action: 'Ownership Transfer Received & Confirmed',
    txHash: '0xc5d0e4f3a693b8c9...', status: 'completed'
  },
  {
    org: 'WholesaleOrg', role: 'Wholesaler', location: 'PharmaWholesale Hub — Da Nang',
    timestamp: '2025-01-13T14:00:00Z', action: 'Transferred to Wholesaler',
    txHash: '0xd6e1f5a4b7a4c9d0...', status: 'current'
  },
  {
    org: 'HospitalOrg', role: 'Hospital/Pharmacy', location: 'Bach Mai Hospital — Hanoi',
    timestamp: '', action: 'Pending Delivery',
    txHash: '', status: 'pending'
  },
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    docID: 'DOC-001', name: 'Certificate of Analysis — AM500-240115',
    type: 'CoA', uploadedBy: 'PharmaOrg', uploadedAt: '2024-01-16T10:00:00Z',
    hash: 'sha256:7f83b1657ff1e53b...', verified: true, size: '2.4 MB',
    relatedEntity: 'BATCH-AM500-2024-001'
  },
  {
    docID: 'DOC-002', name: 'Regulatory Approval — Amoxicillin 500mg',
    type: 'RegulatoryApproval', uploadedBy: 'RegulatorOrg', uploadedAt: '2023-03-15T09:00:00Z',
    hash: 'sha256:8a92d2768ff2f64c...', verified: true, size: '1.1 MB',
    relatedEntity: 'DRUG-001'
  },
  {
    docID: 'DOC-003', name: 'Shipping Manifest — SHIP-2025-001',
    type: 'ShippingDoc', uploadedBy: 'DistributorOrg', uploadedAt: '2025-01-10T08:00:00Z',
    hash: 'sha256:9b03e3879ff3a75d...', verified: true, size: '512 KB',
    relatedEntity: 'SHIP-2025-001'
  },
  {
    docID: 'DOC-004', name: 'Cold Chain Quality Report — SHIP-2025-002',
    type: 'QualityReport', uploadedBy: 'WholesaleOrg', uploadedAt: '2025-01-15T16:00:00Z',
    hash: 'sha256:ac14f498aff4b86e...', verified: false, size: '3.2 MB',
    relatedEntity: 'SHIP-2025-002'
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'NOTIF-001', type: 'recall', title: '🚨 URGENT: Product Recall Initiated',
    message: 'Metformin HCl 850mg (Batch: MET850-240210) has been recalled. Immediately quarantine all units.',
    timestamp: '2025-01-13T10:05:00Z', read: false, priority: 'critical'
  },
  {
    id: 'NOTIF-002', type: 'alert', title: '⚠️ Cold Chain Violation Detected',
    message: 'Shipment SHIP-2025-002 (Insulin Glargine) temperature exceeded threshold: 9.2°C (max: 8°C).',
    timestamp: '2025-01-15T14:35:00Z', read: false, priority: 'high'
  },
  {
    id: 'NOTIF-003', type: 'transfer', title: '✅ Ownership Transfer Confirmed',
    message: 'Amoxicillin 500mg (SN-AM500-000001) successfully transferred to DistributorOrg.',
    timestamp: '2025-01-10T10:30:00Z', read: true, priority: 'low'
  },
  {
    id: 'NOTIF-004', type: 'verification', title: '🔍 Suspicious Product Detected',
    message: 'Unknown serial number SN-UNKNOWN-999 scanned at Unknown Clinic. Possible counterfeit.',
    timestamp: '2025-01-12T09:35:00Z', read: false, priority: 'critical'
  },
  {
    id: 'NOTIF-005', type: 'compliance', title: 'ℹ️ Monthly Compliance Report Ready',
    message: 'DSCSA Compliance Report for December 2024 is ready for review.',
    timestamp: '2025-01-01T08:00:00Z', read: true, priority: 'low'
  },
];

export const MOCK_BLOCKCHAIN_STATS: BlockchainStats = {
  totalTransactions: 184732,
  totalBlocks: 24891,
  totalOrganizations: 5,
  activeShipments: 23,
  registeredProducts: 487,
  activeRecalls: 2,
  avgBlockTime: 0.48,
  networkTPS: 2847,
};

export const MOCK_ANALYTICS: AnalyticsData[] = [
  { date: 'Jan 9', transfers: 42, verifications: 158, registrations: 8, coldChainEvents: 312, alerts: 3 },
  { date: 'Jan 10', transfers: 65, verifications: 201, registrations: 12, coldChainEvents: 398, alerts: 5 },
  { date: 'Jan 11', transfers: 38, verifications: 145, registrations: 5, coldChainEvents: 287, alerts: 2 },
  { date: 'Jan 12', transfers: 71, verifications: 234, registrations: 15, coldChainEvents: 421, alerts: 8 },
  { date: 'Jan 13', transfers: 89, verifications: 312, registrations: 18, coldChainEvents: 503, alerts: 12 },
  { date: 'Jan 14', transfers: 56, verifications: 189, registrations: 9, coldChainEvents: 356, alerts: 4 },
  { date: 'Jan 15', transfers: 93, verifications: 278, registrations: 22, coldChainEvents: 445, alerts: 7 },
];

export const MOCK_COMPLIANCE_REPORTS: ComplianceReport[] = [
  {
    reportID: 'RPT-2024-12-DSCSA', type: 'DSCSA', period: 'December 2024',
    generatedAt: '2025-01-01T08:00:00Z', totalTransactions: 4821, compliantCount: 4798,
    violationCount: 23, complianceRate: 99.52
  },
  {
    reportID: 'RPT-2024-12-GDP', type: 'GDP', period: 'December 2024',
    generatedAt: '2025-01-01T08:00:00Z', totalTransactions: 892, compliantCount: 878,
    violationCount: 14, complianceRate: 98.43
  },
  {
    reportID: 'RPT-2024-12-FMD', type: 'EU_FMD', period: 'December 2024',
    generatedAt: '2025-01-01T08:00:00Z', totalTransactions: 2103, compliantCount: 2098,
    violationCount: 5, complianceRate: 99.76
  },
];
