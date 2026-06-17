import { useState } from 'react';
import { MOCK_SHIPMENTS, MOCK_OWNERSHIP_HISTORY } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDateTime } from '../utils/helpers';
import type { Shipment } from '../types';

function StatusDot({ status }: { status: string }) {
  const c = {
    InTransit: 'bg-amber-400 animate-pulse',
    Delivered: 'bg-green-400',
    Pending: 'bg-blue-400',
    Delayed: 'bg-red-400',
    Cancelled: 'bg-gray-400',
  }[status] || 'bg-gray-400';
  return <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c}`} />;
}

export default function Shipments() {
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Shipment Management</h1>
          <p className="text-xs text-white/40">Multi-step ownership transfer tracking via Hyperledger Fabric</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
          Create Shipment
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Shipments', value: MOCK_SHIPMENTS.length, color: 'text-blue-400' },
          { label: 'In Transit', value: MOCK_SHIPMENTS.filter(s => s.status === 'InTransit').length, color: 'text-amber-400' },
          { label: 'Delivered', value: MOCK_SHIPMENTS.filter(s => s.status === 'Delivered').length, color: 'text-green-400' },
          { label: 'Cold Chain Issues', value: MOCK_SHIPMENTS.filter(s => !s.coldChainCompliant).length, color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-white/40 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Shipment Cards */}
      <div className="space-y-3">
        {MOCK_SHIPMENTS.map(ship => (
          <Card key={ship.shipmentID} className="hover:border-blue-500/30 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <StatusDot status={ship.status} />
                <div>
                  <span className="font-mono text-sm text-blue-400 font-bold">{ship.shipmentID}</span>
                  <p className="text-xs text-white/40">{ship.carrierName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!ship.coldChainCompliant && (
                  <Badge className="text-red-400 border-red-400/30 bg-red-400/10">🌡️ Temp Violation</Badge>
                )}
                <Badge className={ship.status === 'InTransit' ? 'text-amber-400 border-amber-400/30' : ship.status === 'Delivered' ? 'text-green-400 border-green-400/30' : 'text-gray-400 border-gray-400/30'}>
                  {ship.status}
                </Badge>
              </div>
            </div>

            {/* Route */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 rounded-lg bg-white/5 p-2">
                <p className="text-xs text-white/40 mb-0.5">From ({ship.senderOrg})</p>
                <p className="text-xs font-medium text-white">{ship.origin}</p>
              </div>
              <div className="flex flex-col items-center text-white/20">
                <div className="w-12 h-px bg-white/20" />
                <span className="text-xs mt-1">→</span>
              </div>
              <div className="flex-1 rounded-lg bg-white/5 p-2">
                <p className="text-xs text-white/40 mb-0.5">To ({ship.receiverOrg})</p>
                <p className="text-xs font-medium text-white">{ship.destination}</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3 text-xs">
              <div className="text-center">
                <p className="text-white/40">Items</p>
                <p className="text-white font-bold">{ship.serialNumbers.length}</p>
              </div>
              <div className="text-center">
                <p className="text-white/40">Temperature</p>
                <p className={`font-bold ${ship.coldChainCompliant ? 'text-green-400' : 'text-red-400'}`}>
                  {ship.currentTemp !== undefined ? `${ship.currentTemp}°C` : 'N/A'}
                </p>
              </div>
              <div className="text-center">
                <p className="text-white/40">Humidity</p>
                <p className="text-white font-bold">{ship.currentHumidity !== undefined ? `${ship.currentHumidity}%` : 'N/A'}</p>
              </div>
              <div className="text-center">
                <p className="text-white/40">GPS</p>
                <p className="text-white font-bold">{ship.gpsLocation ? '📍 Live' : '—'}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs text-white/30">
                Created: {formatDateTime(ship.createdAt)} · ETA: {formatDateTime(ship.estimatedArrival)}
              </div>
              <Button size="xs" variant="ghost" onClick={() => setSelected(ship)}>
                View Details →
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Ownership History */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Recent Ownership Transfers</h3>
          <span className="text-xs text-white/40">On-chain records</span>
        </div>
        <div className="space-y-2">
          {MOCK_OWNERSHIP_HISTORY.map(record => (
            <div key={record.transferID} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono text-blue-400">{record.serialNumber}</p>
                <p className="text-xs text-white/50">
                  {record.senderOrg} <span className="text-white/30">→</span> {record.receiverOrg}
                </p>
              </div>
              <div className="text-right text-xs">
                <p className="text-white/40">{formatDateTime(record.timestamp)}</p>
                <p className="font-mono text-white/25">Block #{record.blockNumber}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Ship Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">{selected.shipmentID}</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Carrier', value: selected.carrierName },
                  { label: 'Carrier ID', value: selected.carrierID },
                  { label: 'Sender Org', value: selected.senderOrg },
                  { label: 'Receiver Org', value: selected.receiverOrg },
                  { label: 'Status', value: selected.status },
                  { label: 'Cold Chain OK', value: selected.coldChainCompliant ? '✓ Yes' : '✗ Violation' },
                  { label: 'Created', value: formatDateTime(selected.createdAt) },
                  { label: 'ETA', value: formatDateTime(selected.estimatedArrival) },
                ].map(item => (
                  <div key={item.label} className="rounded-lg bg-white/5 p-2.5">
                    <p className="text-xs text-white/40">{item.label}</p>
                    <p className="text-sm font-medium text-white mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-white/5 p-3">
                <p className="text-xs text-white/40 mb-2">Serial Numbers</p>
                {selected.serialNumbers.map(sn => (
                  <div key={sn} className="font-mono text-xs text-blue-400 py-0.5">{sn}</div>
                ))}
              </div>
              {selected.gpsLocation && (
                <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
                  <p className="text-xs text-blue-400">📍 Current Location</p>
                  <p className="text-xs text-white/60 mt-1">Lat: {selected.gpsLocation.lat}, Lng: {selected.gpsLocation.lng}</p>
                </div>
              )}
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setSelected(null)}>Close</Button>
                <Button variant="primary" size="sm">Confirm Receipt</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Shipment */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Create New Shipment</h2>
              <button onClick={() => setShowCreate(false)} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Origin', placeholder: 'e.g., VinaPharma Plant A — Hanoi' },
                { label: 'Destination', placeholder: 'e.g., MedDistribute Warehouse — HCMC' },
                { label: 'Carrier ID', placeholder: 'e.g., CARRIER-001' },
                { label: 'Receiving Organization', placeholder: 'e.g., DistributorOrg' },
                { label: 'Serial Numbers (comma separated)', placeholder: 'e.g., SN-AM500-000001, SN-AM500-000002' },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-xs text-white/50 block mb-1">{f.label}</label>
                  <input type="text" placeholder={f.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50" />
                </div>
              ))}
              <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
                <p className="text-xs text-blue-400">⛓️ Contract: OwnershipTransferContract · Endorsement: Sender + Receiver Org</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
                <Button variant="primary" size="sm" onClick={() => setShowCreate(false)}>Create on Blockchain</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
