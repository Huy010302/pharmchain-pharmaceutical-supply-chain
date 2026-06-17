import { useState } from 'react';
import { MOCK_DRUGS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { getStatusColor, formatDate } from '../utils/helpers';
import type { DrugProduct } from '../types';

export default function DrugRegistry() {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState<DrugProduct | null>(null);

  const filtered = MOCK_DRUGS.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.drugID.toLowerCase().includes(search.toLowerCase()) ||
    d.regulatoryApprovalID.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Drug Registry</h1>
          <p className="text-xs text-white/40">GS1 EPCIS 2.0 compliant pharmaceutical product registration</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          Register New Drug
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Products', value: MOCK_DRUGS.length, color: 'text-blue-400' },
          { label: 'Active', value: MOCK_DRUGS.filter(d => !['Recalled','Expired'].includes(d.status)).length, color: 'text-green-400' },
          { label: 'Recalled', value: MOCK_DRUGS.filter(d => d.status === 'Recalled').length, color: 'text-red-400' },
          { label: 'Manufacturers', value: new Set(MOCK_DRUGS.map(d => d.manufacturerID)).size, color: 'text-purple-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input
          type="text"
          placeholder="Search by drug name, ID, or regulatory approval..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50"
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                {['Drug ID', 'Product Name', 'Dosage Form', 'Strength', 'ATC Code', 'Regulatory ID', 'Registered', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-white/40 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((drug, i) => (
                <tr key={drug.drugID} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                  <td className="px-3 py-2.5">
                    <span className="font-mono text-xs text-blue-400">{drug.drugID}</span>
                  </td>
                  <td className="px-3 py-2.5">
                    <div>
                      <p className="text-xs font-semibold text-white">{drug.name}</p>
                      {drug.description && <p className="text-xs text-white/30">{drug.description}</p>}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-white/60">{drug.dosageForm}</td>
                  <td className="px-3 py-2.5 text-xs font-mono text-white/60">{drug.strength}</td>
                  <td className="px-3 py-2.5">
                    <span className="font-mono text-xs text-purple-400">{drug.atcCode || '—'}</span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="font-mono text-xs text-white/50">{drug.regulatoryApprovalID}</span>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-white/50">{formatDate(drug.registrationDate)}</td>
                  <td className="px-3 py-2.5">
                    <Badge className={getStatusColor(drug.status)}>{drug.status}</Badge>
                  </td>
                  <td className="px-3 py-2.5">
                    <Button size="xs" variant="ghost" onClick={() => setSelected(drug)}>View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-white/40">Showing {filtered.length} of {MOCK_DRUGS.length} products</p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-xs text-white/40">On-chain verified</span>
          </div>
        </div>
      </Card>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">{selected.name}</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Drug ID', value: selected.drugID },
                { label: 'Dosage Form', value: selected.dosageForm },
                { label: 'Strength', value: selected.strength },
                { label: 'ATC Code', value: selected.atcCode || 'N/A' },
                { label: 'Manufacturer ID', value: selected.manufacturerID },
                { label: 'Regulatory Approval', value: selected.regulatoryApprovalID },
                { label: 'Registration Date', value: formatDate(selected.registrationDate) },
                { label: 'Status', value: selected.status },
              ].map(item => (
                <div key={item.label} className="rounded-lg bg-white/5 p-2.5">
                  <p className="text-xs text-white/40 mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3 mt-3">
              <p className="text-xs text-blue-400 font-medium">⛓️ Blockchain Record</p>
              <p className="text-xs text-white/40 mt-1">Endorsed by: PharmaOrg + RegulatorOrg</p>
              <p className="text-xs font-mono text-white/30 mt-1">TX: 0xa3f8b2c1...{selected.drugID.slice(-6)}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" onClick={() => setSelected(null)}>Close</Button>
              <Button variant="primary" size="sm">View Batches</Button>
            </div>
          </div>
        </div>
      )}

      {/* Register Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-white">Register New Drug Product</h2>
                <p className="text-xs text-white/40">GS1 EPCIS 2.0 · Endorsement: PharmaOrg + RegulatorOrg</p>
              </div>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Drug Name', placeholder: 'e.g., Amoxicillin 500mg Capsules' },
                { label: 'Dosage Form', placeholder: 'e.g., Capsule, Tablet, Injection' },
                { label: 'Strength', placeholder: 'e.g., 500mg' },
                { label: 'ATC Code', placeholder: 'e.g., J01CA04' },
                { label: 'Manufacturer ID', placeholder: 'e.g., PHARMA-VN-001' },
                { label: 'Regulatory Approval ID', placeholder: 'e.g., DAV-2024-XXXXX' },
              ].map(field => (
                <div key={field.label}>
                  <label className="text-xs text-white/50 block mb-1">{field.label}</label>
                  <input type="text" placeholder={field.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50" />
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
              <p className="text-xs text-blue-400">⛓️ This transaction requires dual endorsement from <strong>PharmaOrg</strong> and <strong>RegulatorOrg</strong> per smart contract policy.</p>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => setShowForm(false)}>Submit to Blockchain</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
