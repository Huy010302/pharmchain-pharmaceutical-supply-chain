import type { ComplianceReport, RecallCase, Shipment, VerificationLog } from '../types';

export interface ComplianceFinding {
  framework: ComplianceReport['type'];
  status: 'Compliant' | 'Needs Review' | 'Violation';
  description: string;
}

export function evaluateOperationalCompliance(
  reports: ComplianceReport[],
  shipments: Shipment[],
  verifications: VerificationLog[],
  recalls: RecallCase[]
): ComplianceFinding[] {
  const findings: ComplianceFinding[] = [];
  const coldChainViolations = shipments.filter(shipment => !shipment.coldChainCompliant).length;
  const invalidVerifications = verifications.filter(log => log.result !== 'Valid').length;
  const activeRecalls = recalls.filter(recall => recall.status !== 'Closed').length;

  reports.forEach(report => {
    const status = report.complianceRate >= 95 ? 'Compliant' : report.complianceRate >= 85 ? 'Needs Review' : 'Violation';
    findings.push({
      framework: report.type,
      status,
      description: `${report.type} compliance rate is ${report.complianceRate}% for ${report.period}.`,
    });
  });

  if (coldChainViolations > 0) {
    findings.push({
      framework: 'GDP',
      status: 'Needs Review',
      description: `${coldChainViolations} shipment(s) contain cold-chain compliance issues.`,
    });
  }

  if (invalidVerifications > 0) {
    findings.push({
      framework: 'DSCSA',
      status: 'Needs Review',
      description: `${invalidVerifications} verification log(s) require review before dispensing.`,
    });
  }

  if (activeRecalls > 0) {
    findings.push({
      framework: 'WHO',
      status: 'Needs Review',
      description: `${activeRecalls} active recall case(s) require stakeholder notification and recovery tracking.`,
    });
  }

  return findings;
}
