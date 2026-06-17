import { useState } from 'react';
import { MOCK_BATCHES } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { getStatusColor, formatDate } from '../utils/helpers';
import type { DrugBatch } from '../types';

export default function BatchManagement() {
  const [selected, setSelected] = useState<DrugBatch | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Batch Management</h1>
          <p className="text-xs text-white/40">Serialized batch tracking with GS1 EPCIS 2.0 compliance</p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          Create Batch
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Batches', value: MOCK_BATCHES.length, color: 'text-blue-400' },
          { label: 'In Transit', value: MOCK_BATCHES.filter(b => b.status === 'InTransit').length, color: 'text-amber-400' },
          { label: 'Cold Chain Required', value: MOCK_BATCHES.filter(b => b.coldChainRequired).length, color: 'text-cyan-400' },
          { label: 'Recalled', value: MOCK_BATCHES.filter(b => b.status === 'Recalled').length, color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Batch Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {MOCK_BATCHES.map(batch => {
          const daysToExpiry = Math.round((new Date(batch.expirationDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
          return (
            <Card key={batch.batchID} className="hover:border-blue-500/30 transition-colors cursor-pointer" onClick={() => setSelected(batch)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-blue-400">{batch.batchID}</span>
                    {batch.coldChainRequired && (
                      <Badge className="text-cyan-400 border-cyan-400/30 bg-cyan-400/10">❄️ Cold Chain</Badge>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-white">{batch.drugName}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{batch.productionSite}</p>
                </div>
                <Badge className={getStatusColor(batch.status)}>{batch.status}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/40">Batch No.</p>
                  <p className="text-xs font-mono text-white font-medium">{batch.batchNumber}</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/40">Quantity</p>
                  <p className="text-xs font-bold text-white">{batch.quantity.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/40">Serial Units</p>
                  <p className="text-xs font-bold text-white">{batch.serializedUnits.length}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-white/40">Manufactured: </span>
                  <span className="text-white">{formatDate(batch.manufacturingDate)}</span>
                </div>
                <div>
                  <span className="text-white/40">Expires: </span>
                  <span className={`${daysToExpiry < 90 ? 'text-amber-400' : 'text-white'}`}>{formatDate(batch.expirationDate)}</span>
                </div>
              </div>

              {batch.coldChainRequired && (
                <div className="mt-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-2">
                  <p className="text-xs text-cyan-400">
                    ❄️ Cold Chain: {batch.tempMin}°C to {batch.tempMax}°C required
                  </p>
                </div>
              )}

              {daysToExpiry < 90 && daysToExpiry > 0 && (
                <div className="mt-2 rounded-lg bg-amber-500/10 border border-amber-500/20 p-2">
                  <p className="text-xs text-amber-400">⚠️ Expires in {daysToExpiry} days</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-white">{selected.drugName}</h2>
                <p className="text-xs text-white/40 font-mono">{selected.batchID}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: 'Batch Number', value: selected.batchNumber },
                { label: 'Production Site', value: selected.productionSite },
                { label: 'Manufacturing Date', value: formatDate(selected.manufacturingDate) },
                { label: 'Expiration Date', value: formatDate(selected.expirationDate) },
                { label: 'Quantity', value: selected.quantity.toLocaleString() + ' units' },
                { label: 'Status', value: selected.status },
                { label: 'Cold Chain Required', value: selected.coldChainRequired ? `Yes (${selected.tempMin}–${selected.tempMax}°C)` : 'No' },
                { label: 'Serialized Units', value: selected.serializedUnits.length.toString() },
              ].map(item => (
                <div key={item.label} className="rounded-lg bg-white/5 p-2.5">
                  <p className="text-xs text-white/40">{item.label}</p>
                  <p className="text-sm font-medium text-white mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mb-4">
              <p className="text-xs text-white/40 mb-2">Serialized Units (GS1 EPCIS 2.0)</p>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {selected.serializedUnits.map(sn => (
                  <div key={sn} className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/5">
                    <span className="font-mono text-xs text-blue-400">{sn}</span>
                    <div className="flex gap-2">
                      <span className="text-xs text-white/30">QR</span>
                      <span className="text-xs text-white/30">RFID</span>
                      <span className="text-xs text-white/30">NFC</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3 mb-4">
              <p className="text-xs text-blue-400 font-medium">⛓️ Blockchain Record</p>
              <div className="grid grid-cols-2 gap-x-4 mt-1 text-xs text-white/40">
                <span>Chain: Main Supply Chain</span>
                <span>Contract: DrugRegistryContract</span>
                <span>Endorsement: PharmaOrg</span>
                <span>Block: #{14500 + MOCK_BATCHES.indexOf(selected)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelected(null)}>Close</Button>
              <Button variant="primary" size="sm">Generate QR Codes</Button>
              <Button variant="outline" size="sm">Download CoA</Button>
            </div>
          </div>
        </div>
      )}

      {/* Create Batch Form */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowCreateForm(false)}>
          <div className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Create New Batch</h2>
              <button onClick={() => setShowCreateForm(false)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Drug ID', placeholder: 'e.g., DRUG-001' },
                { label: 'Batch Number', placeholder: 'e.g., AM500-240115' },
                { label: 'Manufacturing Date', placeholder: '' },
                { label: 'Expiration Date', placeholder: '' },
                { label: 'Quantity', placeholder: 'e.g., 10000' },
                { label: 'Production Site', placeholder: 'e.g., VinaPharma Plant A' },
              ].map(field => (
                <div key={field.label}>
                  <label className="text-xs text-white/50 block mb-1">{field.label}</label>
                  <input type="text" placeholder={field.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50" />
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-white/50 block mb-1">Cold Chain Required</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Min Temp (°C)</label>
                <input type="number" placeholder="e.g., 2"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none" />
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Max Temp (°C)</label>
                <input type="number" placeholder="e.g., 8"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" onClick={() => setShowCreateForm(false)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => setShowCreateForm(false)}>Create Batch on Blockchain</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
