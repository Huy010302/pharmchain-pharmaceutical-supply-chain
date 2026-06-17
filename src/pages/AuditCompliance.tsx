import { useState } from 'react';
import { MOCK_COMPLIANCE_REPORTS, MOCK_VERIFICATION_LOGS, MOCK_TRACEABILITY } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDateTime } from '../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];

export default function AuditCompliance() {
  const [searchTx, setSearchTx] = useState('');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const complianceData = [
    { name: 'DSCSA', rate: 99.52, violations: 23, total: 4821 },
    { name: 'EU FMD', rate: 99.76, violations: 5, total: 2103 },
    { name: 'GDP', rate: 98.43, violations: 14, total: 892 },
    { name: 'WHO GMP', rate: 99.10, violations: 8, total: 890 },
  ];

  const pieData = [
    { name: 'Compliant', value: 94.2 },
    { name: 'Minor Violation', value: 3.8 },
    { name: 'Major Violation', value: 1.5 },
    { name: 'Critical', value: 0.5 },
  ];

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Regulatory Audit Dashboard</h1>
          <p className="text-xs text-white/40">RegulatorOrg · DSCSA / EU FMD / WHO GDP compliance monitoring</p>
        </div>
        <Button variant="outline">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          Export Audit Report
        </Button>
      </div>

      {/* Compliance Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Overall Compliance', value: '98.7%', color: 'text-green-400', trend: '↑' },
          { label: 'Total Transactions Audited', value: '184,732', color: 'text-blue-400', trend: '↑' },
          { label: 'Active Violations', value: '50', color: 'text-amber-400', trend: '↓' },
          { label: 'Open Recall Cases', value: '2', color: 'text-red-400', trend: '→' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <div className="flex items-baseline gap-2">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <span className="text-white/30 text-sm">{s.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">Compliance by Standard</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.5)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[97, 100]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Compliance Rate']} />
              <Bar dataKey="rate" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">Overall Transaction Status</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" nameKey="name">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`]} />
              <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Transaction Search */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">Blockchain Transaction Search</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Search by Batch ID, Serial Number, Shipment ID, or Organization..."
            value={searchTx}
            onChange={e => setSearchTx(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50"
          />
          <Button>Search Chain</Button>
        </div>

        <div className="space-y-2">
          {MOCK_VERIFICATION_LOGS.slice(0, 4).map(log => (
            <div key={log.verificationID} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${log.result === 'Valid' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                <span className="text-xs">{log.result === 'Valid' ? '✓' : '!'}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-mono text-xs text-blue-400">{log.verificationID}</p>
                  <span className="text-white/20">·</span>
                  <p className="font-mono text-xs text-white/50">{log.serialNumber}</p>
                </div>
                <p className="text-xs text-white/40 mt-0.5">{log.verifierOrg} · {log.scanLocation}</p>
              </div>
              <div className="text-right">
                <Badge className={log.result === 'Valid' ? 'text-green-400 border-green-400/30' : log.result === 'Recalled' ? 'text-red-400 border-red-400/30' : 'text-orange-400 border-orange-400/30'}>
                  {log.result}
                </Badge>
                <p className="text-xs text-white/30 mt-0.5">{formatDateTime(log.timestamp)}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Chain of Custody Reconstruction */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Chain of Custody Reconstruction</h3>
          <span className="text-xs text-white/40 font-mono">SN-AM500-000001</span>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 to-transparent" />
          <div className="space-y-3">
            {MOCK_TRACEABILITY.map((step, i) => (
              <div key={i} className={`flex items-start gap-4 ${step.status === 'pending' ? 'opacity-40' : ''}`}>
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                  step.status === 'completed' ? 'bg-green-500/20 border-green-500 text-green-400' :
                  step.status === 'current' ? 'bg-blue-500/20 border-blue-500 text-blue-400' :
                  'bg-white/5 border-white/20 text-white/30'
                }`}>
                  <span className="text-sm">{step.status === 'completed' ? '✓' : step.status === 'current' ? '→' : '○'}</span>
                </div>
                <div className="flex-1 rounded-lg bg-white/5 p-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-white">{step.org}</p>
                    <Badge className="text-white/40 border-white/10 text-xs">{step.role}</Badge>
                    {step.status === 'current' && <Badge className="text-blue-400 border-blue-400/30 text-xs">Current</Badge>}
                  </div>
                  <p className="text-xs text-white/60 mt-0.5">{step.action}</p>
                  <p className="text-xs text-white/30 mt-0.5">{step.location}</p>
                  {step.timestamp && (
                    <p className="text-xs text-white/20 mt-1">{formatDateTime(step.timestamp)}</p>
                  )}
                  {step.txHash && (
                    <p className="font-mono text-xs text-blue-400/40 mt-0.5">TX: {step.txHash}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Compliance Reports */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Generated Compliance Reports</h3>
          <Button size="sm" variant="outline">Generate New Report</Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {MOCK_COMPLIANCE_REPORTS.map(report => (
            <div
              key={report.reportID}
              className={`rounded-xl border p-3 cursor-pointer transition-colors ${selectedReport === report.reportID ? 'border-blue-500/50 bg-blue-500/10' : 'border-white/10 bg-white/3 hover:bg-white/5'}`}
              onClick={() => setSelectedReport(report.reportID)}
            >
              <div className="flex items-center justify-between mb-2">
                <Badge className="text-purple-400 border-purple-400/30 bg-purple-400/10">{report.type}</Badge>
                <span className="text-xs text-white/40">{report.period}</span>
              </div>
              <div className="text-2xl font-bold text-green-400 mb-1">{report.complianceRate.toFixed(2)}%</div>
              <p className="text-xs text-white/40">Compliance Rate</p>
              <div className="h-1 bg-white/10 rounded-full mt-2 mb-2 overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: `${report.complianceRate}%` }} />
              </div>
              <div className="grid grid-cols-3 gap-1 text-center text-xs">
                <div>
                  <p className="text-white/30">Total</p>
                  <p className="text-white font-bold">{report.totalTransactions.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-green-400/60">OK</p>
                  <p className="text-green-400 font-bold">{report.compliantCount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-red-400/60">Violations</p>
                  <p className="text-red-400 font-bold">{report.violationCount}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Regulatory Mapping */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">Regulatory Compliance Mapping</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/10">
                {['Requirement', 'Standard', 'Implementation', 'Status'].map(h => (
                  <th key={h} className="text-left px-3 py-2 text-white/40 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { req: 'Product identification', std: 'DSCSA, FMD', impl: 'Unique serial numbers + QR/RFID + GS1 EPCIS 2.0', status: 'Compliant' },
                { req: 'Package-level traceability', std: 'DSCSA', impl: 'Every ownership transfer recorded on-chain', status: 'Compliant' },
                { req: 'Authorized trading partners', std: 'DSCSA', impl: 'Only certified consortium members can transact', status: 'Compliant' },
                { req: 'Verification before dispensing', std: 'EU FMD', impl: 'Hospital verifies authenticity, recall, expiry on-chain', status: 'Compliant' },
                { req: 'Rapid recall capability', std: 'DSCSA, FMD', impl: 'Smart contracts: affected units ID in < 60 sec', status: 'Compliant' },
                { req: 'Cold chain compliance', std: 'GDP, WHO', impl: 'Continuous IoT monitoring + on-chain violation records', status: 'Compliant' },
                { req: 'Data integrity', std: 'All', impl: 'Blockchain immutability + SHA-256 off-chain hash verify', status: 'Compliant' },
                { req: 'Audit trail', std: 'All', impl: 'Immutable on-chain transaction history, RegulatorOrg access', status: 'Compliant' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/3">
                  <td className="px-3 py-2 text-white/70">{row.req}</td>
                  <td className="px-3 py-2">
                    <Badge className="text-purple-400 border-purple-400/20">{row.std}</Badge>
                  </td>
                  <td className="px-3 py-2 text-white/50 max-w-xs">{row.impl}</td>
                  <td className="px-3 py-2">
                    <Badge className="text-green-400 border-green-400/30 bg-green-400/10">✓ {row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
