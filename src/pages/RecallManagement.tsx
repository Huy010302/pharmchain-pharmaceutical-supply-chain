import { useState } from 'react';
import { MOCK_RECALLS, MOCK_SERIAL_UNITS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDateTime, calculateRecallProgress } from '../utils/helpers';
import type { RecallCase } from '../types';

export default function RecallManagement() {
  const [selected, setSelected] = useState<RecallCase | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'Active' | 'UnderInvestigation' | 'Closed'>('all');

  const filtered = MOCK_RECALLS.filter(r => filter === 'all' || r.status === filter);

  const severityColor = (s: string) => ({
    'Class I': 'text-red-400 border-red-400/30 bg-red-400/10',
    'Class II': 'text-amber-400 border-amber-400/30 bg-amber-400/10',
    'Class III': 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  }[s] || 'text-gray-400');

  const statusColor = (s: string) => ({
    Active: 'text-red-400 border-red-400/30',
    UnderInvestigation: 'text-amber-400 border-amber-400/30',
    Closed: 'text-green-400 border-green-400/30',
  }[s] || 'text-gray-400');

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Recall Management</h1>
          <p className="text-xs text-white/40">RegulatorOrg-initiated recalls with smart contract enforcement</p>
        </div>
        <Button variant="danger" onClick={() => setShowForm(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          Initiate Recall
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Active Recalls', value: MOCK_RECALLS.filter(r => r.status === 'Active').length, color: 'text-red-400', icon: '🚨' },
          { label: 'Under Investigation', value: MOCK_RECALLS.filter(r => r.status === 'UnderInvestigation').length, color: 'text-amber-400', icon: '🔍' },
          { label: 'Closed Cases', value: MOCK_RECALLS.filter(r => r.status === 'Closed').length, color: 'text-green-400', icon: '✅' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{s.icon}</span>
              <p className="text-xs text-white/40">{s.label}</p>
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'Active', 'UnderInvestigation', 'Closed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
          >
            {f === 'all' ? 'All Cases' : f}
          </button>
        ))}
      </div>

      {/* Recall Cards */}
      <div className="space-y-3">
        {filtered.map(recall => {
          const progress = calculateRecallProgress(recall.recoveredUnits, recall.affectedUnits);
          return (
            <Card key={recall.recallID} className="hover:border-red-500/20 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-red-400">{recall.recallID}</span>
                    <Badge className={severityColor(recall.severityLevel)}>{recall.severityLevel}</Badge>
                    <Badge className={statusColor(recall.status)}>{recall.status}</Badge>
                  </div>
                  <h3 className="text-sm font-bold text-white">{recall.drugName}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{recall.reason}</p>
                </div>
                <Button size="xs" variant="ghost" onClick={() => setSelected(recall)}>Details →</Button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                <div className="rounded-lg bg-white/5 p-2">
                  <p className="text-white/40">Batch ID</p>
                  <p className="font-mono text-white font-medium">{recall.batchID}</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2">
                  <p className="text-white/40">Affected Units</p>
                  <p className="text-red-400 font-bold">{recall.affectedUnits.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2">
                  <p className="text-white/40">Recovered</p>
                  <p className="text-green-400 font-bold">{recall.recoveredUnits.toLocaleString()}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/40">Recovery Progress</span>
                  <span className="text-white font-medium">{progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${progress >= 100 ? 'bg-green-500' : 'bg-gradient-to-r from-amber-500 to-orange-500'}`} style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Affected Orgs */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-white/40">Affected orgs:</span>
                {recall.affectedOrgs.map(org => (
                  <Badge key={org} className="text-orange-400 border-orange-400/20 bg-orange-400/5 text-xs">{org}</Badge>
                ))}
              </div>

              <div className="mt-2 text-xs text-white/30">
                Initiated: {formatDateTime(recall.initiatedAt)} · Authority: {recall.authorityID}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Affected Serial Units */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-white">Recalled Serial Units (Active)</h3>
          <Badge className="text-red-400 border-red-400/30">Smart Contract Auto-Identified</Badge>
        </div>
        <div className="space-y-2">
          {MOCK_SERIAL_UNITS.filter(u => u.status === 'Recalled').map(unit => (
            <div key={unit.serialNumber} className="flex items-center gap-3 p-2.5 rounded-lg bg-red-500/5 border border-red-500/20">
              <span className="text-red-400 flex-shrink-0">🔴</span>
              <div className="flex-1">
                <p className="text-xs font-mono text-red-400">{unit.serialNumber}</p>
                <p className="text-xs text-white/40">{unit.currentOwner} · {unit.currentLocation}</p>
              </div>
              <div className="text-right">
                <Badge className="text-red-400 border-red-400/30">RECALLED</Badge>
                <p className="text-xs text-white/30 mt-0.5">Risk: {unit.riskScore}/100</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-red-500/10 border border-red-500/20 p-3">
          <p className="text-xs text-red-400">
            ⛓️ Smart contract RecallManagementContract automatically identified and flagged all affected units.
            Dispensing blocked. All stakeholders notified within 60 seconds. Authority: RegulatorOrg.
          </p>
        </div>
      </Card>

      {/* Recall Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Recall Case: {selected.recallID}</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: 'Drug Name', value: selected.drugName },
                { label: 'Batch ID', value: selected.batchID },
                { label: 'Severity Level', value: selected.severityLevel },
                { label: 'Status', value: selected.status },
                { label: 'Initiated At', value: formatDateTime(selected.initiatedAt) },
                { label: 'Authority', value: selected.authorityID },
                { label: 'Affected Units', value: selected.affectedUnits.toLocaleString() },
                { label: 'Recovered', value: selected.recoveredUnits.toLocaleString() },
              ].map(item => (
                <div key={item.label} className="rounded-lg bg-white/5 p-2.5">
                  <p className="text-xs text-white/40">{item.label}</p>
                  <p className="text-sm font-medium text-white mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 mb-4">
              <p className="text-xs text-red-400 font-medium mb-1">Recall Reason</p>
              <p className="text-sm text-white/70">{selected.reason}</p>
            </div>
            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3 mb-4">
              <p className="text-xs text-blue-400 font-medium">⛓️ Blockchain Trail</p>
              <p className="text-xs text-white/40 mt-1">Contract: RecallManagementContract</p>
              <p className="text-xs text-white/40">Endorsement Policy: RegulatorOrg only</p>
              <p className="text-xs font-mono text-white/25 mt-1">TX: 0xf8a2c9d1e3b4...{selected.recallID.slice(-6)}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelected(null)}>Close</Button>
              {selected.status === 'Active' && (
                <Button variant="outline" size="sm">Update Status</Button>
              )}
              {selected.status !== 'Closed' && (
                <Button variant="danger" size="sm">Close Case</Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Initiate Recall Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg bg-slate-900 border border-red-500/30 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400 text-xl">🚨</span>
              <div>
                <h2 className="text-base font-bold text-white">Initiate Product Recall</h2>
                <p className="text-xs text-red-400/70">RegulatorOrg authority required</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Batch ID', placeholder: 'e.g., BATCH-MET850-2024-004' },
                { label: 'Affected Serial Range', placeholder: 'e.g., SN-MET850-000001 to SN-MET850-020000' },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-xs text-white/50 block mb-1">{f.label}</label>
                  <input type="text" placeholder={f.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-red-500/50" />
                </div>
              ))}
              <div>
                <label className="text-xs text-white/50 block mb-1">Severity Level</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500/50">
                  <option>Class I — Serious health hazard or death</option>
                  <option>Class II — May cause reversible adverse effects</option>
                  <option>Class III — Unlikely to cause harm</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Reason for Recall</label>
                <textarea rows={3} placeholder="Describe the reason for recall..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-red-500/50" />
              </div>
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3">
                <p className="text-xs text-red-400">
                  ⛓️ This recall will be submitted via <strong>RecallManagementContract</strong>.
                  All affected stakeholders will be notified within 60 seconds.
                  Dispensing for affected units will be automatically blocked.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button variant="danger" size="sm" onClick={() => setShowForm(false)}>🚨 Submit Recall to Blockchain</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
