import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getPrototypeOverview, verifySerializedUnit } from '../services/prototypeApiService';

const addedFiles = [
  'README.md',
  'docs/REPORT_UPDATE_GUIDE.md',
  'docs/DIAGRAM_PROMPTS.md',
  'docs/FABRIC_BACKEND_ROADMAP.md',
  'docs/SCREENSHOT_GUIDE.md',
  'src/services/pharmaShieldRiskEngine.ts',
  'src/services/blockchainService.ts',
  'src/services/complianceService.ts',
  'src/services/prototypeApiService.ts',
  'chaincode/pseudo-chaincode/*',
];

const reportUpdates = [
  'Add Section 5.4.6 Prototype Implementation and GUI Demonstration.',
  'Add Table 5.7 Prototype Modules and Their Relationship with the Proposed System.',
  'Add Appendix A PharmChain Prototype Source Code and Execution Guide.',
  'Add screenshots for Dashboard, Drug Verification, Cold Chain Monitor, Audit Compliance, Analytics, and PharmaShield AI Agent.',
  'Clearly state that the current implementation is a frontend simulation prototype, not a live Hyperledger Fabric deployment.',
];

export default function PrototypeGuide() {
  const overview = getPrototypeOverview();
  const sampleVerification = verifySerializedUnit('SN-MET850-000001');

  return (
    <div className="p-4 space-y-4">
      <div>
        <h1 className="text-lg font-bold text-white">📘 Prototype Documentation</h1>
        <p className="text-xs text-white/40">Implementation notes, added files, and report update checklist for PharmChain.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        <Card>
          <p className="text-xs text-white/40">Active alerts</p>
          <p className="text-2xl font-bold text-red-400">{overview.activeAlerts.length}</p>
        </Card>
        <Card>
          <p className="text-xs text-white/40">Tracked shipments</p>
          <p className="text-2xl font-bold text-blue-400">{overview.shipments.length}</p>
        </Card>
        <Card>
          <p className="text-xs text-white/40">Compliance findings</p>
          <p className="text-2xl font-bold text-amber-400">{overview.complianceFindings.length}</p>
        </Card>
        <Card>
          <p className="text-xs text-white/40">Sample risk score</p>
          <p className="text-2xl font-bold text-purple-400">{sampleVerification.riskScore}/100</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="text-sm font-semibold text-white mb-3">Added project components</h2>
          <div className="space-y-2">
            {addedFiles.map(file => (
              <div key={file} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
                <Badge className="text-blue-300 bg-blue-500/10 border-blue-500/30">NEW</Badge>
                <span className="font-mono text-xs text-white/70">{file}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-white mb-3">What to update in the report</h2>
          <div className="space-y-2">
            {reportUpdates.map((item, index) => (
              <div key={item} className="flex items-start gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-300 text-xs flex items-center justify-center">{index + 1}</span>
                <p className="text-xs text-white/70">{item}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-sm font-semibold text-white mb-3">Sample AI verification result</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg bg-white/5 border border-white/10 p-3">
            <p className="text-white/40 mb-1">Serial number</p>
            <p className="font-mono text-white">SN-MET850-000001</p>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-3">
            <p className="text-white/40 mb-1">Recommended action</p>
            <p className="text-red-300">{sampleVerification.recommendedAction}</p>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-3">
            <p className="text-white/40 mb-1">Mock transaction hash</p>
            <p className="font-mono text-white truncate">{sampleVerification.transactionHash}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold text-white mb-2">Prototype limitation statement</h2>
        <p className="text-xs text-white/60 leading-relaxed">
          The current PharmChain implementation is a frontend simulation prototype. It demonstrates the user interface,
          workflow, data model, AI risk scoring logic, cold-chain monitoring, recall management, compliance dashboard,
          and mock blockchain transaction flow. It does not connect to a live Hyperledger Fabric network. A production
          version would require Fabric CA, MSP identities, chaincode, a backend API gateway, off-chain storage, real IoT
          gateway integration, and a trained AI anomaly detection service.
        </p>
      </Card>
    </div>
  );
}
