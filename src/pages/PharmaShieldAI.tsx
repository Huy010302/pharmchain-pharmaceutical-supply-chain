import { useState } from 'react';
import { MOCK_AI_ALERTS, MOCK_COLD_CHAIN_TRENDS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { getRiskColor, getRiskBgColor, formatDateTime } from '../utils/helpers';
import type { AIAlert } from '../types';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, RadialBarChart, RadialBar
} from 'recharts';

function RiskGauge({ score }: { score: number }) {
  const color = score <= 30 ? '#10b981' : score <= 60 ? '#f59e0b' : score <= 80 ? '#f97316' : '#ef4444';
  const label = score <= 30 ? 'LOW' : score <= 60 ? 'MEDIUM' : score <= 80 ? 'HIGH' : 'CRITICAL';
  const data = [{ value: score, fill: color }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <RadialBarChart width={160} height={100} cx={80} cy={90} innerRadius={60} outerRadius={80} startAngle={180} endAngle={0} data={[{ value: 100, fill: 'rgba(255,255,255,0.05)' }]}>
          <RadialBar dataKey="value" background={false} />
        </RadialBarChart>
        <div className="absolute inset-0">
          <RadialBarChart width={160} height={100} cx={80} cy={90} innerRadius={60} outerRadius={80} startAngle={180} endAngle={180 - (score / 100) * 180} data={data}>
            <RadialBar dataKey="value" background={false} />
          </RadialBarChart>
        </div>
        <div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
          <span className="text-2xl font-bold text-white">{score}</span>
          <span style={{ color }} className="text-xs font-bold">{label}</span>
        </div>
      </div>
    </div>
  );
}

export default function PharmaShieldAI() {
  const [selected, setSelected] = useState<AIAlert | null>(null);
  const [filter, setFilter] = useState<'All' | 'Critical' | 'High' | 'Medium' | 'Low'>('All');
  const [searchSN, setSearchSN] = useState('');

  const filtered = MOCK_AI_ALERTS.filter(a =>
    (filter === 'All' || a.riskLevel === filter) &&
    (searchSN === '' || a.serialNumber.toLowerCase().includes(searchSN.toLowerCase()) || a.drugName.toLowerCase().includes(searchSN.toLowerCase()))
  );

  const stats = {
    critical: MOCK_AI_ALERTS.filter(a => a.riskLevel === 'Critical').length,
    high: MOCK_AI_ALERTS.filter(a => a.riskLevel === 'High').length,
    medium: MOCK_AI_ALERTS.filter(a => a.riskLevel === 'Medium').length,
    low: MOCK_AI_ALERTS.filter(a => a.riskLevel === 'Low').length,
  };

  const anomalyTypeLabel: Record<string, string> = {
    RuleBased: '📋 Rule-Based Detection',
    MLDetected: '🤖 ML Anomaly (Isolation Forest)',
    ColdChain: '❄️ Cold Chain Anomaly',
    Geographic: '🗺️ Geographic Impossibility',
  };

  const actionColor: Record<string, string> = {
    'Block dispensing and notify RegulatorOrg immediately': 'text-red-400 bg-red-500/10 border-red-500/30',
    'Flag product and notify responsible stakeholder': 'text-orange-400 bg-orange-500/10 border-orange-500/30',
    'Monitor and require additional verification': 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    'Allow normal operation — monitor': 'text-green-400 bg-green-500/10 border-green-500/30',
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">🛡️ PharmaShield AI Agent</h1>
          <p className="text-xs text-white/40">Rule-based + Isolation Forest ML · Real-time counterfeit detection & risk scoring</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs text-purple-400">AI Agent Active</span>
        </div>
      </div>

      {/* Risk Level Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Critical', value: stats.critical, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30', icon: '🔴' },
          { label: 'High', value: stats.high, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30', icon: '🟠' },
          { label: 'Medium', value: stats.medium, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30', icon: '🟡' },
          { label: 'Low', value: stats.low, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30', icon: '🟢' },
        ].map(s => (
          <div key={s.label} className={`rounded-xl border ${s.bg} p-3`}>
            <div className="flex items-center gap-2 mb-1">
              <span>{s.icon}</span>
              <p className="text-xs text-white/40">{s.label}</p>
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* AI Detection Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Risk Score Panel for top alert */}
        <Card className="flex flex-col items-center justify-center py-4">
          <p className="text-xs text-white/40 mb-2 font-medium">Highest Risk Score</p>
          <RiskGauge score={95} />
          <div className="mt-2 text-center">
            <p className="text-xs font-medium text-white">Metformin HCl 850mg</p>
            <p className="font-mono text-xs text-red-400">SN-MET850-000001</p>
          </div>
          <div className="mt-3 w-full rounded-lg bg-red-500/10 border border-red-500/30 p-2 text-center">
            <p className="text-xs text-red-400 font-bold">🚫 BLOCK DISPENSING</p>
          </div>
        </Card>

        {/* AI Model Info */}
        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">AI Agent Architecture</h3>
          <div className="space-y-2">
            {[
              { label: 'Rule Engine', desc: 'Predefined anti-counterfeit rules', icon: '📋', active: true },
              { label: 'Isolation Forest', desc: 'ML anomaly detection model', icon: '🌲', active: true },
              { label: 'Risk Scorer', desc: 'Score 0–100 per serial/batch', icon: '📊', active: true },
              { label: 'Alert Generator', desc: 'Real-time stakeholder alerts', icon: '🔔', active: true },
              { label: 'Geo-Analyzer', desc: 'Geographic impossibility check', icon: '🗺️', active: true },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2 p-2 rounded-lg bg-white/3">
                <span className="text-base">{item.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-medium text-white">{item.label}</p>
                  <p className="text-xs text-white/40">{item.desc}</p>
                </div>
                {item.active && <div className="w-1.5 h-1.5 rounded-full bg-green-400" />}
              </div>
            ))}
          </div>
        </Card>

        {/* Score Distribution */}
        <Card>
          <h3 className="text-sm font-semibold text-white mb-3">Risk Score Distribution</h3>
          <div className="space-y-2">
            {[
              { label: '81–100 Critical', count: 2, total: 5, color: 'bg-red-500', desc: 'Block & Alert' },
              { label: '61–80 High', count: 1, total: 5, color: 'bg-orange-500', desc: 'Flag & Notify' },
              { label: '31–60 Medium', count: 1, total: 5, color: 'bg-amber-500', desc: 'Monitor' },
              { label: '0–30 Low', count: 1, total: 5, color: 'bg-green-500', desc: 'Normal' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/60">{item.label}</span>
                  <span className="text-white/40">{item.desc}</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${(item.count / item.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-xs text-white/40 font-medium">Detection Accuracy</p>
            {[
              { label: 'True Positive Rate', value: '97.3%' },
              { label: 'False Positive Rate', value: '1.2%' },
              { label: 'Alert Latency', value: '< 2 sec' },
            ].map(stat => (
              <div key={stat.label} className="flex justify-between text-xs">
                <span className="text-white/40">{stat.label}</span>
                <span className="text-green-400 font-medium">{stat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Cold Chain Anomaly Chart */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-white">Cold Chain Anomaly Detection</h3>
            <p className="text-xs text-white/40">Insulin Glargine SHIP-2025-002 · Anomaly detected at 14:00</p>
          </div>
          <Badge className="text-amber-400 border-amber-400/30 bg-amber-400/10">Medium Risk — Score: 45</Badge>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={MOCK_COLD_CHAIN_TRENDS}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 15]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
            <ReferenceLine y={8} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Max Threshold', position: 'right', fill: '#ef4444', fontSize: 10 }} />
            <ReferenceLine y={2} stroke="#3b82f6" strokeDasharray="4 4" label={{ value: 'Min Threshold', position: 'right', fill: '#3b82f6', fontSize: 10 }} />
            <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={(props) => {
              const { cx, cy, payload } = props;
              return payload.temperature > 8
                ? <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={5} fill="#ef4444" stroke="#ef4444" />
                : <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={3} fill="#f59e0b" stroke="#f59e0b" />;
            }} name="Temperature (°C)" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Alert Table */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Alert Table</h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search serial / drug..."
              value={searchSN}
              onChange={e => setSearchSN(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/20 focus:outline-none w-40"
            />
            <div className="flex gap-1">
              {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-2 py-1 rounded text-xs ${filter === f ? 'bg-blue-600 text-white' : 'text-white/40 hover:text-white'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {filtered.map(alert => (
            <div
              key={alert.alertID}
              className={`rounded-xl border p-3 cursor-pointer hover:bg-white/5 transition-colors ${
                alert.riskLevel === 'Critical' ? 'border-red-500/30 bg-red-500/5' :
                alert.riskLevel === 'High' ? 'border-orange-500/30 bg-orange-500/5' :
                alert.riskLevel === 'Medium' ? 'border-amber-500/30 bg-amber-500/5' :
                'border-white/10 bg-white/3'
              }`}
              onClick={() => setSelected(alert)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {alert.riskLevel === 'Critical' ? '🔴' : alert.riskLevel === 'High' ? '🟠' : alert.riskLevel === 'Medium' ? '🟡' : '🟢'}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{alert.drugName}</p>
                    <p className="font-mono text-xs text-blue-400">{alert.serialNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getRiskColor(alert.riskLevel)}`}>{alert.riskScore}/100</div>
                  <Badge className={`${getRiskColor(alert.riskLevel)} text-xs`}>{alert.riskLevel}</Badge>
                </div>
              </div>

              <div className="space-y-1 mb-2">
                {alert.reasons.map((reason, i) => (
                  <p key={i} className="text-xs text-white/50">• {reason}</p>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <Badge className="text-purple-400 border-purple-400/20 bg-purple-400/5 text-xs">
                  {anomalyTypeLabel[alert.anomalyType]}
                </Badge>
                <div className={`rounded-lg px-2 py-1 text-xs border ${actionColor[alert.recommendedAction] || 'text-white/40 border-white/10'}`}>
                  {alert.recommendedAction.split(' ')[0]} ›
                </div>
              </div>

              <div className="flex justify-between mt-2 text-xs text-white/30">
                <span>{formatDateTime(alert.timestamp)}</span>
                <Badge className={alert.status === 'New' ? 'text-red-400 border-red-400/30' : alert.status === 'Acknowledged' ? 'text-amber-400 border-amber-400/30' : 'text-green-400 border-green-400/30'}>
                  {alert.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Alert Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Alert Detail: {selected.alertID}</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">
                {selected.riskLevel === 'Critical' ? '🔴' : selected.riskLevel === 'High' ? '🟠' : selected.riskLevel === 'Medium' ? '🟡' : '🟢'}
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-white">{selected.drugName}</p>
                <p className="font-mono text-sm text-blue-400">{selected.serialNumber}</p>
                <p className="text-xs text-white/40 mt-0.5">Batch: {selected.batchID}</p>
              </div>
              <div className="text-right">
                <div className={`text-3xl font-bold ${getRiskColor(selected.riskLevel)}`}>{selected.riskScore}</div>
                <p className="text-xs text-white/40">/100 Risk Score</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${getRiskBgColor(selected.riskScore)}`} style={{ width: `${selected.riskScore}%` }} />
              </div>
            </div>

            <div className="rounded-lg bg-white/5 p-3 mb-3">
              <p className="text-xs text-white/40 font-medium mb-2">Detection Reasons</p>
              {selected.reasons.map((r, i) => <p key={i} className="text-sm text-white/70 mb-1">• {r}</p>)}
            </div>

            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3 mb-3">
              <p className="text-xs text-blue-400 font-medium mb-1">Detection Method</p>
              <p className="text-sm text-white/60">{anomalyTypeLabel[selected.anomalyType]}</p>
            </div>

            <div className={`rounded-lg border p-3 mb-4 ${actionColor[selected.recommendedAction] || 'border-white/10'}`}>
              <p className="text-xs font-bold mb-1">Recommended Action</p>
              <p className="text-sm">{selected.recommendedAction}</p>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelected(null)}>Close</Button>
              <Button variant="primary" size="sm">Acknowledge Alert</Button>
              {selected.riskLevel === 'Critical' && (
                <Button variant="danger" size="sm">Escalate to Regulator</Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
