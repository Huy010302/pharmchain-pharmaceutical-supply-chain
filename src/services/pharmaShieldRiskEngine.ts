import type { AIAlert, ColdChainRecord, RiskLevel, SerializedUnit, VerificationLog } from '../types';

export interface RiskFinding {
  code: string;
  reason: string;
  scoreImpact: number;
}

export interface RiskAssessment {
  serialNumber: string;
  riskScore: number;
  riskLevel: RiskLevel;
  findings: RiskFinding[];
  recommendedAction: string;
}

const clampRiskScore = (score: number): number => Math.max(0, Math.min(100, Math.round(score)));

export function classifyRiskLevel(score: number): RiskLevel {
  if (score >= 81) return 'Critical';
  if (score >= 61) return 'High';
  if (score >= 31) return 'Medium';
  return 'Low';
}

export function getRecommendedAction(level: RiskLevel): string {
  switch (level) {
    case 'Critical':
      return 'Block dispensing and notify RegulatorOrg immediately';
    case 'High':
      return 'Flag product and notify responsible stakeholder';
    case 'Medium':
      return 'Monitor and require additional verification';
    default:
      return 'Allow normal operation — monitor';
  }
}

export function assessCounterfeitRisk(
  unit: SerializedUnit | undefined,
  verificationLogs: VerificationLog[],
  coldChainRecords: ColdChainRecord[]
): RiskAssessment {
  const findings: RiskFinding[] = [];
  let score = 5;
  const serialNumber = unit?.serialNumber ?? 'UNKNOWN';

  if (!unit || unit.status === 'Unknown') {
    findings.push({ code: 'UNKNOWN_SERIAL', reason: 'Serial number does not exist in the authorized product registry', scoreImpact: 70 });
    score += 70;
  }

  if (unit?.status === 'Recalled') {
    findings.push({ code: 'RECALLED_PRODUCT', reason: 'Product belongs to a recalled batch or recalled serialized unit', scoreImpact: 50 });
    score += 50;
  }

  if (unit?.status === 'Expired') {
    findings.push({ code: 'EXPIRED_PRODUCT', reason: 'Product is expired and should not be dispensed', scoreImpact: 45 });
    score += 45;
  }

  const logsForSerial = verificationLogs.filter(log => log.serialNumber === serialNumber);
  const suspiciousResults = logsForSerial.filter(log => ['Invalid', 'Suspicious', 'Unknown', 'Recalled', 'Expired'].includes(log.result));

  if (suspiciousResults.length > 0) {
    findings.push({ code: 'SUSPICIOUS_VERIFICATION', reason: 'Previous verification logs contain suspicious or invalid results', scoreImpact: 25 });
    score += 25;
  }

  const scanLocations = new Set(logsForSerial.map(log => log.scanLocation));
  if (scanLocations.size >= 2 && logsForSerial.length >= 2) {
    findings.push({ code: 'MULTI_LOCATION_SCAN', reason: 'Same serial number was verified in multiple locations', scoreImpact: 15 });
    score += 15;
  }

  const coldChainViolations = coldChainRecords.filter(record => record.violation);
  if (coldChainViolations.length > 0 && unit?.drugName.toLowerCase().includes('insulin')) {
    findings.push({ code: 'COLD_CHAIN_VIOLATION', reason: 'Cold-chain violation detected for a temperature-sensitive product', scoreImpact: 30 });
    score += 30;
  }

  const riskScore = clampRiskScore(unit?.riskScore ? Math.max(score, unit.riskScore) : score);
  const riskLevel = classifyRiskLevel(riskScore);

  return {
    serialNumber,
    riskScore,
    riskLevel,
    findings,
    recommendedAction: getRecommendedAction(riskLevel),
  };
}

export function createAlertFromAssessment(assessment: RiskAssessment, drugName: string, batchID: string): AIAlert {
  return {
    alertID: `AI-${assessment.serialNumber}-${Date.now()}`,
    serialNumber: assessment.serialNumber,
    drugName,
    batchID,
    riskScore: assessment.riskScore,
    riskLevel: assessment.riskLevel,
    reasons: assessment.findings.map(finding => finding.reason),
    recommendedAction: assessment.recommendedAction,
    timestamp: new Date().toISOString(),
    status: 'New',
    anomalyType: assessment.riskLevel === 'Critical' ? 'RuleBased' : 'MLDetected',
  };
}
