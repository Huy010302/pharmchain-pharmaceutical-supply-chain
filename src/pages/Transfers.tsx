import { useState } from 'react';
import { MOCK_OWNERSHIP_HISTORY, MOCK_SERIAL_UNITS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDateTime, truncateHash } from '../utils/helpers';

export default function Transfers() {
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, label: 'Select Units', desc: 'Choose serialized units to transfer' },
    { id: 2, label: 'Select Receiver', desc: 'Choose receiving organization' },
    { id: 3, label: 'Sign & Submit', desc: 'Digital signature & blockchain submission' },
    { id: 4, label: 'Confirmation', desc: 'Await receiver confirmation' },
  ];

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Ownership Transfers</h1>
          <p className="text-xs text-white/40">Smart contract: Sending Org + Receiving Org dual endorsement</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
          New Transfer
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Transfers', value: MOCK_OWNERSHIP_HISTORY.length, color: 'text-blue-400' },
          { label: 'Pending Confirmation', value: 1, color: 'text-amber-400' },
          { label: 'Completed Today', value: 3, color: 'text-green-400' },
          { label: 'Units In Transfer', value: MOCK_SERIAL_UNITS.filter(u => u.status === 'InTransit').length, color: 'text-cyan-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Transfer Flow Diagram */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-4">Ownership Transfer Flow</h3>
        <div className="flex items-center justify-between relative">
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-blue-500/20 via-white/20 to-green-500/20 z-0" />
          {[
            { org: 'PharmaOrg', role: 'Manufacturer', icon: '🏭', color: 'bg-blue-500/20 border-blue-500/50 text-blue-400' },
            { org: 'DistributorOrg', role: 'Distributor', icon: '🚚', color: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400' },
            { org: 'WholesaleOrg', role: 'Wholesaler', icon: '🏪', color: 'bg-purple-500/20 border-purple-500/50 text-purple-400' },
            { org: 'HospitalOrg', role: 'Pharmacy', icon: '🏥', color: 'bg-green-500/20 border-green-500/50 text-green-400' },
          ].map((org, i) => (
            <div key={org.org} className="flex flex-col items-center z-10">
              <div className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center text-2xl ${org.color} mb-2`}>
                {org.icon}
              </div>
              <p className={`text-xs font-bold ${org.color.split(' ')[2]}`}>{org.org}</p>
              <p className="text-xs text-white/30">{org.role}</p>
              {i < 3 && (
                <div className="absolute" style={{ left: `${16 + i * 28}%`, top: '33%' }}>
                  <div className="text-xs text-white/30 bg-slate-800 px-1.5 py-0.5 rounded border border-white/10">
                    Endorsed
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
          <p className="text-xs text-blue-400">
            ⛓️ <strong>Smart Contract Policy</strong>: Each custody handoff requires digital signatures from both the sending and receiving organizations.
            Contract: <code>OwnershipTransferContract</code> on Main Supply Chain Channel.
          </p>
        </div>
      </Card>

      {/* Transfer History */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Transfer History (On-Chain)</h3>
          <span className="text-xs text-white/40">Immutable records</span>
        </div>
        <div className="space-y-2">
          {MOCK_OWNERSHIP_HISTORY.map(record => (
            <div key={record.transferID} className="rounded-xl bg-white/3 border border-white/5 p-3 hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400 text-xs">✓</span>
                  </div>
                  <span className="font-mono text-xs text-blue-400">{record.transferID}</span>
                  <span className="font-mono text-xs text-white/50">{record.serialNumber}</span>
                </div>
                <Badge className="text-green-400 border-green-400/30 bg-green-400/10">Confirmed</Badge>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/40">Sender</p>
                  <p className="text-xs font-bold text-white">{record.senderOrg}</p>
                </div>
                <svg className="w-4 h-4 text-white/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
                <div className="flex-1 rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/40">Receiver</p>
                  <p className="text-xs font-bold text-white">{record.receiverOrg}</p>
                </div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-white/30">
                <span>Ship: {record.shipmentID}</span>
                <span>Block #{record.blockNumber}</span>
                <span className="font-mono">{truncateHash(record.txHash)}</span>
                <span>{formatDateTime(record.timestamp)}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Serialized Units Status */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Serialized Unit Status</h3>
          <span className="text-xs text-white/40">Current ownership on-chain</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/10">
                {['Serial Number', 'Drug', 'Current Owner', 'Location', 'Status', 'Risk'].map(h => (
                  <th key={h} className="text-left px-3 py-2 text-white/40 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_SERIAL_UNITS.map((unit, i) => (
                <tr key={unit.serialNumber} className={`border-b border-white/5 hover:bg-white/3 ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                  <td className="px-3 py-2 font-mono text-blue-400">{unit.serialNumber}</td>
                  <td className="px-3 py-2 text-white">{unit.drugName}</td>
                  <td className="px-3 py-2 text-white/60">{unit.currentOwner}</td>
                  <td className="px-3 py-2 text-white/40 max-w-[180px] truncate">{unit.currentLocation}</td>
                  <td className="px-3 py-2">
                    <Badge className={`${
                      unit.status === 'Recalled' ? 'text-red-400 border-red-400/30' :
                      unit.status === 'InTransit' ? 'text-amber-400 border-amber-400/30' :
                      unit.status === 'Received' ? 'text-green-400 border-green-400/30' :
                      'text-gray-400 border-gray-400/30'
                    }`}>{unit.status}</Badge>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1 w-12 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${unit.riskScore <= 30 ? 'bg-green-500' : unit.riskScore <= 60 ? 'bg-amber-500' : unit.riskScore <= 80 ? 'bg-orange-500' : 'bg-red-500'}`} style={{ width: `${unit.riskScore}%` }} />
                      </div>
                      <span className={`${unit.riskScore <= 30 ? 'text-green-400' : unit.riskScore <= 60 ? 'text-amber-400' : 'text-red-400'}`}>{unit.riskScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Transfer Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">New Ownership Transfer</h2>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white">✕</button>
            </div>

            {/* Steps */}
            <div className="flex items-center gap-0 mb-6">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${step >= s.id ? 'border-blue-500 bg-blue-500/20 text-blue-400' : 'border-white/20 text-white/30'}`}>
                      {step > s.id ? '✓' : s.id}
                    </div>
                    <p className="text-xs text-white/40 mt-1 text-center w-20">{s.label}</p>
                  </div>
                  {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 ${step > s.id ? 'bg-blue-500' : 'bg-white/10'}`} />}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-3">
                <p className="text-xs text-white/50">Select serialized units to include in this transfer:</p>
                {MOCK_SERIAL_UNITS.filter(u => !['Recalled','Unknown','Dispensed'].includes(u.status)).slice(0,3).map(unit => (
                  <div key={unit.serialNumber} className="flex items-center gap-3 p-2.5 rounded-lg border border-white/10 hover:bg-white/5 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <div className="flex-1">
                      <p className="font-mono text-xs text-blue-400">{unit.serialNumber}</p>
                      <p className="text-xs text-white/50">{unit.drugName} · Owner: {unit.currentOwner}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <p className="text-xs text-white/50">Select the receiving organization:</p>
                {['DistributorOrg', 'WholesaleOrg', 'HospitalOrg'].map(org => (
                  <div key={org} className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:bg-white/5 cursor-pointer">
                    <input type="radio" name="receiver" />
                    <span className="text-sm text-white">{org}</span>
                    <Badge className="ml-auto text-white/30 border-white/10">Consortium Member</Badge>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
                  <p className="text-sm font-semibold text-white mb-2">Transfer Summary</p>
                  <p className="text-xs text-white/60">Units: SN-AM500-000001</p>
                  <p className="text-xs text-white/60">From: PharmaOrg → To: DistributorOrg</p>
                  <p className="text-xs text-white/60 mt-2">Your X.509 certificate will sign this transaction.</p>
                </div>
                <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3">
                  <p className="text-xs text-amber-400">⚠️ Once submitted, this transfer will be recorded immutably on Hyperledger Fabric.</p>
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" onClick={() => { if(step > 1) setStep(step - 1); else setShowForm(false); }}>
                {step > 1 ? '← Back' : 'Cancel'}
              </Button>
              {step < 3 ? (
                <Button size="sm" onClick={() => setStep(step + 1)}>Next →</Button>
              ) : (
                <Button size="sm" variant="success" onClick={() => { setShowForm(false); setStep(1); }}>
                  ✅ Sign & Submit to Blockchain
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
