import { MOCK_ANALYTICS, MOCK_BLOCKCHAIN_STATS } from '../data/mockData';
import Card from '../components/ui/Card';
import {
  AreaChart, Area, BarChart, Bar, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, ComposedChart
} from 'recharts';

const RISK_COLORS = ['#10b981', '#f59e0b', '#f97316', '#ef4444'];
const COLORS_5 = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const stats = MOCK_BLOCKCHAIN_STATS;

  const orgData = [
    { name: 'PharmaOrg', transactions: 34521, color: '#3b82f6' },
    { name: 'DistributorOrg', transactions: 52103, color: '#10b981' },
    { name: 'WholesaleOrg', transactions: 41287, color: '#f59e0b' },
    { name: 'HospitalOrg', transactions: 48921, color: '#ef4444' },
    { name: 'RegulatorOrg', transactions: 7900, color: '#8b5cf6' },
  ];

  const routeCompliance = [
    { route: 'Hanoi→HCMC', compliant: 94, violation: 6 },
    { route: 'HCMC→Hanoi', compliant: 97, violation: 3 },
    { route: 'Hanoi→Da Nang', compliant: 99, violation: 1 },
    { route: 'HCMC→Can Tho', compliant: 88, violation: 12 },
    { route: 'Da Nang→Hue', compliant: 96, violation: 4 },
  ];

  const riskTrend = [
    { date: 'Jan 9', critical: 2, high: 3, medium: 5, low: 12 },
    { date: 'Jan 10', critical: 3, high: 5, medium: 8, low: 18 },
    { date: 'Jan 11', critical: 1, high: 2, medium: 4, low: 9 },
    { date: 'Jan 12', critical: 5, high: 8, medium: 12, low: 22 },
    { date: 'Jan 13', critical: 4, high: 12, medium: 9, low: 31 },
    { date: 'Jan 14', critical: 2, high: 4, medium: 6, low: 14 },
    { date: 'Jan 15', critical: 3, high: 7, medium: 11, low: 19 },
  ];

  const orgPieData = orgData.map(d => ({ name: d.name, value: d.transactions }));

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Analytics & Reporting</h1>
          <p className="text-xs text-white/40">Supply chain performance · Risk trends · Compliance statistics</p>
        </div>
        <div className="text-xs text-white/40 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          Live data from Hyperledger Fabric
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Network TPS', value: `${stats.networkTPS.toLocaleString()}`, unit: 'tx/sec', color: 'text-blue-400', target: '3,500 TPS target' },
          { label: 'Avg Block Time', value: `${stats.avgBlockTime}s`, unit: '', color: 'text-green-400', target: 'Raft consensus' },
          { label: 'Total Blocks', value: stats.totalBlocks.toLocaleString(), unit: '', color: 'text-purple-400', target: 'Immutable ledger' },
          { label: 'Verification Latency', value: '<500ms', unit: '', color: 'text-amber-400', target: 'WHO GDP target' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-white/25 mt-1">{s.target}</p>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Supply Chain Volume */}
        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">Supply Chain Event Volume</h3>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={MOCK_ANALYTICS}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="verifications" fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={2} name="Verifications" />
              <Bar dataKey="transfers" fill="#10b981" opacity={0.7} radius={[2,2,0,0]} name="Transfers" />
              <Line type="monotone" dataKey="registrations" stroke="#f59e0b" strokeWidth={2} dot={false} name="Registrations" />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-1 flex-wrap">
            <div className="flex items-center gap-1.5"><div className="w-3 h-1 bg-blue-500" /><span className="text-xs text-white/40">Verifications</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-green-500 opacity-70" /><span className="text-xs text-white/40">Transfers</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-px bg-amber-500" style={{height:'2px'}} /><span className="text-xs text-white/40">Registrations</span></div>
          </div>
        </Card>

        {/* Organization Activity */}
        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">Transaction Volume by Organization</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={orgPieData} cx="45%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" nameKey="name">
                {orgPieData.map((_, i) => <Cell key={i} fill={COLORS_5[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [Number(v).toLocaleString(), 'Transactions']} />
              <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Risk Trend */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">Counterfeit Risk Alert Trend (7 Days)</h3>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={riskTrend}>
            <defs>
              {['critical', 'high', 'medium', 'low'].map((k, i) => (
                <linearGradient key={k} id={`color-${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={RISK_COLORS[i]} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={RISK_COLORS[i]} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
            <Area type="monotone" dataKey="critical" stroke="#ef4444" fill="url(#color-critical)" strokeWidth={2} name="Critical" stackId="1" />
            <Area type="monotone" dataKey="high" stroke="#f97316" fill="url(#color-high)" strokeWidth={2} name="High" stackId="1" />
            <Area type="monotone" dataKey="medium" stroke="#f59e0b" fill="url(#color-medium)" strokeWidth={2} name="Medium" stackId="1" />
            <Area type="monotone" dataKey="low" stroke="#10b981" fill="url(#color-low)" strokeWidth={2} name="Low" stackId="1" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Cold Chain Route Compliance */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">Cold Chain Compliance by Route</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={routeCompliance} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="route" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} axisLine={false} tickLine={false} width={90} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`]} />
            <Bar dataKey="compliant" fill="#10b981" stackId="a" name="Compliant %" />
            <Bar dataKey="violation" fill="#ef4444" stackId="a" name="Violation %" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* IoT Cold Chain Volume */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">IoT Cold Chain Events per Day</h3>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={MOCK_ANALYTICS}>
            <defs>
              <linearGradient id="colorColdChain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
            <Area type="monotone" dataKey="coldChainEvents" stroke="#06b6d4" fill="url(#colorColdChain)" strokeWidth={2} name="IoT Events" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Benchmark Table */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">Performance Benchmarks vs. Target</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/10">
                {['Metric', 'Target', 'Achieved', 'Status'].map(h => (
                  <th key={h} className="text-left px-3 py-2 text-white/40 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Transaction Throughput', target: '2,000–3,500 TPS', achieved: `${stats.networkTPS.toLocaleString()} TPS`, pass: true },
                { metric: 'Ownership Transfer Latency', target: '< 1 second (LAN)', achieved: '0.43 seconds', pass: true },
                { metric: 'Drug Verification Latency', target: '< 500ms', achieved: '312ms', pass: true },
                { metric: 'Recall Notification Time', target: '< 60 seconds', achieved: '48 seconds', pass: true },
                { metric: 'AI Risk Score Generation', target: '< 2 seconds', achieved: '1.3 seconds', pass: true },
                { metric: 'Block Finality (Raft)', target: '~500ms', achieved: `${stats.avgBlockTime * 1000}ms`, pass: true },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/3">
                  <td className="px-3 py-2 text-white/70">{row.metric}</td>
                  <td className="px-3 py-2 text-white/40 font-mono">{row.target}</td>
                  <td className="px-3 py-2 text-white font-bold font-mono">{row.achieved}</td>
                  <td className="px-3 py-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${row.pass ? 'text-green-400 border-green-400/30 bg-green-400/10' : 'text-red-400 border-red-400/30'}`}>
                      {row.pass ? '✓ PASS' : '✗ FAIL'}
                    </span>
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
