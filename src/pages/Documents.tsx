import { useState } from 'react';
import { MOCK_DOCUMENTS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDateTime } from '../utils/helpers';

const docTypeIcon: Record<string, string> = {
  CoA: '📋',
  LabReport: '🧪',
  RegulatoryApproval: '⚖️',
  ShippingDoc: '📦',
  Invoice: '💰',
  Contract: '📝',
  QualityReport: '🔍',
};

const docTypeColor: Record<string, string> = {
  CoA: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  LabReport: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
  RegulatoryApproval: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
  ShippingDoc: 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10',
  Invoice: 'text-green-400 border-green-400/30 bg-green-400/10',
  Contract: 'text-orange-400 border-orange-400/30 bg-orange-400/10',
  QualityReport: 'text-pink-400 border-pink-400/30 bg-pink-400/10',
};

export default function Documents() {
  const [filter, setFilter] = useState('All');
  const [showUpload, setShowUpload] = useState(false);

  const docTypes = ['All', 'CoA', 'LabReport', 'RegulatoryApproval', 'ShippingDoc', 'QualityReport'];
  const filtered = MOCK_DOCUMENTS.filter(d => filter === 'All' || d.type === filter);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Document Management</h1>
          <p className="text-xs text-white/40">Off-chain storage · SHA-256 hash on-chain · Tamper detection</p>
        </div>
        <Button onClick={() => setShowUpload(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
          Upload Document
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Documents', value: MOCK_DOCUMENTS.length, color: 'text-blue-400' },
          { label: 'Hash Verified', value: MOCK_DOCUMENTS.filter(d => d.verified).length, color: 'text-green-400' },
          { label: 'Hash Mismatch', value: MOCK_DOCUMENTS.filter(d => !d.verified).length, color: 'text-red-400' },
          { label: 'Storage', value: 'IPFS', color: 'text-purple-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {docTypes.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === t ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
          >
            {t !== 'All' && docTypeIcon[t]} {t}
          </button>
        ))}
      </div>

      {/* Document Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(doc => (
          <Card key={doc.docID} className="hover:border-blue-500/30 transition-colors">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${docTypeColor[doc.type]?.split(' ').slice(-1)[0]}`}>
                {docTypeIcon[doc.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white leading-tight">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={docTypeColor[doc.type] || 'text-gray-400'}>{doc.type}</Badge>
                      {doc.verified ? (
                        <Badge className="text-green-400 border-green-400/30 bg-green-400/10">✓ Hash Verified</Badge>
                      ) : (
                        <Badge className="text-red-400 border-red-400/30 bg-red-400/10">⚠️ Hash Mismatch</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-2 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Uploaded by</span>
                    <span className="text-white/60">{doc.uploadedBy}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Upload date</span>
                    <span className="text-white/60">{formatDateTime(doc.uploadedAt)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">File size</span>
                    <span className="text-white/60">{doc.size}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Related to</span>
                    <span className="font-mono text-blue-400/70 text-xs">{doc.relatedEntity}</span>
                  </div>
                </div>

                <div className="mt-2 rounded-lg bg-white/5 p-2">
                  <p className="text-xs text-white/30 mb-0.5">SHA-256 Hash (on-chain)</p>
                  <p className="font-mono text-xs text-white/50 break-all">{doc.hash}</p>
                </div>

                {!doc.verified && (
                  <div className="mt-2 rounded-lg bg-red-500/10 border border-red-500/20 p-2">
                    <p className="text-xs text-red-400">⚠️ Hash mismatch detected — document may have been tampered with!</p>
                  </div>
                )}

                <div className="flex gap-2 mt-3">
                  <Button size="xs" variant="ghost">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    Download
                  </Button>
                  <Button size="xs" variant="ghost">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    Verify Hash
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* How it works */}
      <Card>
        <h3 className="text-sm font-semibold text-white mb-3">How Document Integrity Works</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { step: '1', label: 'Upload', desc: 'File uploaded to IPFS distributed storage', icon: '📤' },
            { step: '2', label: 'Hash', desc: 'SHA-256 hash computed from file contents', icon: '🔐' },
            { step: '3', label: 'On-chain', desc: 'Hash stored immutably on Hyperledger Fabric', icon: '⛓️' },
            { step: '4', label: 'Verify', desc: 'Any time: recompute hash and compare on-chain', icon: '✅' },
          ].map(item => (
            <div key={item.step} className="text-center p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="w-6 h-6 rounded-full bg-blue-500/30 text-blue-400 text-xs font-bold flex items-center justify-center mx-auto mb-1">{item.step}</div>
              <p className="text-xs font-semibold text-white">{item.label}</p>
              <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowUpload(false)}>
          <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Upload Document</h2>
              <button onClick={() => setShowUpload(false)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-white/50 block mb-1">Document Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50">
                  {Object.keys(docTypeIcon).map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Related Entity (Batch/Shipment ID)</label>
                <input type="text" placeholder="e.g., BATCH-AM500-2024-001"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50" />
              </div>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-blue-500/30 transition-colors cursor-pointer">
                <div className="text-3xl mb-2">📁</div>
                <p className="text-sm text-white/50">Drop file here or click to browse</p>
                <p className="text-xs text-white/30 mt-1">PDF, XLSX, DOCX, JPG · Max 50MB</p>
              </div>
              <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
                <p className="text-xs text-blue-400">
                  ⛓️ SHA-256 hash will be computed and stored on Hyperledger Fabric.
                  File is stored on IPFS. Only the hash is on-chain.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setShowUpload(false)}>Cancel</Button>
                <Button variant="primary" size="sm" onClick={() => setShowUpload(false)}>Upload & Anchor Hash</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
