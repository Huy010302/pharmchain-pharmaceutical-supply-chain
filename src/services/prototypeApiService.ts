import {
  MOCK_AI_ALERTS,
  MOCK_COLD_CHAIN,
  MOCK_COMPLIANCE_REPORTS,
  MOCK_RECALLS,
  MOCK_SERIAL_UNITS,
  MOCK_SHIPMENTS,
  MOCK_VERIFICATION_LOGS,
} from '../data/mockData';
import type { AIAlert, SerializedUnit } from '../types';
import { assessCounterfeitRisk, createAlertFromAssessment } from './pharmaShieldRiskEngine';
import { submitMockTransaction } from './blockchainService';
import { evaluateOperationalCompliance } from './complianceService';

export interface VerificationResultPayload {
  unit?: SerializedUnit;
  alert?: AIAlert;
  transactionHash: string;
  riskScore: number;
  recommendedAction: string;
}

export function verifySerializedUnit(serialNumber: string): VerificationResultPayload {
  const unit = MOCK_SERIAL_UNITS.find(item => item.serialNumber === serialNumber);
  const assessment = assessCounterfeitRisk(unit, MOCK_VERIFICATION_LOGS, MOCK_COLD_CHAIN);
  const alert = assessment.riskLevel === 'Low'
    ? undefined
    : createAlertFromAssessment(assessment, unit?.drugName ?? 'Unknown Product', unit?.batchID ?? 'UNKNOWN');
  const tx = submitMockTransaction('VerifyDrug', 'HospitalOrg', { serialNumber, assessment });

  return {
    unit,
    alert,
    transactionHash: tx.txHash,
    riskScore: assessment.riskScore,
    recommendedAction: assessment.recommendedAction,
  };
}

export function getPrototypeOverview() {
  return {
    shipments: MOCK_SHIPMENTS,
    activeAlerts: MOCK_AI_ALERTS.filter(alert => alert.status !== 'Resolved'),
    complianceFindings: evaluateOperationalCompliance(
      MOCK_COMPLIANCE_REPORTS,
      MOCK_SHIPMENTS,
      MOCK_VERIFICATION_LOGS,
      MOCK_RECALLS
    ),
  };
}
