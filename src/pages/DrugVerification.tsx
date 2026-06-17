import { useState } from 'react';
import { MOCK_SERIAL_UNITS, MOCK_VERIFICATION_LOGS, MOCK_TRACEABILITY } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { getRiskColor, formatDateTime } from '../utils/helpers';
import type { SerializedUnit } from '../types';

export default function DrugVerification() {
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState<SerializedUnit | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [showTraceability, setShowTraceability] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      const result = MOCK_SERIAL_UNITS.find(u =>
        u.serialNumber.toLowerCase().includes(scanInput.toLowerCase()) ||
        scanInput.toLowerCase().includes(u.serialNumber.toLowerCase())
      ) || MOCK_SERIAL_UNITS[3]; // default to recalled for demo
      setScanResult(result);
      setScanning(false);
      setScanned(true);
    }, 1500);
  };

  const clearScan = () => {
    setScanResult(null);
    setScanned(false);
    setScanInput('');
    setShowTraceability(false);
  };

  const getResultStyle = () => {
    if (!scanResult) return '';
    if (scanResult.status === 'Recalled' || scanResult.status === 'Unknown') return 'border-red-500/50 bg-red-500/10';
    if (scanResult.status === 'Received' || scanResult.status === 'Dispensed') return 'border-green-500/50 bg-green-500/10';
    if (scanResult.status === 'NonCompliant') return 'border-orange-500/50 bg-orange-500/10';
    return 'border-amber-500/50 bg-amber-500/10';
  };

  const getResultIcon = () => {
    if (!scanResult) return null;
    if (scanResult.status === 'Recalled') return <span className="text-5xl">🚨</span>;
    if (scanResult.status === 'Unknown') return <span className="text-5xl">❓</span>;
    if (['Received', 'InTransit'].includes(scanResult.status)) return <span className="text-5xl">✅</span>;
    if (scanResult.status === 'NonCompliant') return <span className="text-5xl">⚠️</span>;
    return <span className="text-5xl">✅</span>;
  };

  const isBlocked = scanResult && ['Recalled', 'Unknown', 'Expired', 'NonCompliant', 'Suspicious'].includes(scanResult.status);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Drug Verification & Dispensing</h1>
          <p className="text-xs text-white/40">Scan QR / Barcode / RFID — Instant blockchain authenticity check</p>
        </div>
      </div>

      {/* Scanner */}
      <Card className="text-center">
        <div className="mb-4">
          <div className="w-20 h-20 rounded-2xl bg-blue-500/20 border-2 border-dashed border-blue-500/40 flex items-center justify-center mx-auto mb-3">
            <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8H3a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2V10a2 2 0 00-2-2h-2M9 4H7a2 2 0 00-2 2v2h10V6a2 2 0 00-2-2h-2M9 4h6"/>
            </svg>
          </div>
          <h3 className="text-sm font-bold text-white mb-1">Drug Authentication Scanner</h3>
          <p className="text-xs text-white/40">Enter serial number, scan QR code, or use RFID reader</p>
        </div>

        <div className="flex gap-2 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="e.g., SN-AM500-000001, SN-MET850-000001, SN-UNKNOWN-999"
            value={scanInput}
            onChange={e => setScanInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !scanning && handleScan()}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50"
          />
          {scanned ? (
            <Button variant="secondary" onClick={clearScan}>Clear</Button>
          ) : (
            <Button onClick={handleScan} loading={scanning} disabled={!scanInput.trim()}>
              {scanning ? 'Scanning...' : 'Verify'}
            </Button>
          )}
        </div>

        <div className="flex items-center gap-4 justify-center mt-3 text-xs text-white/30">
          <span>🔲 QR Code</span>
          <span>📡 RFID</span>
          <span>📶 NFC</span>
          <span>||||| Barcode</span>
        </div>

        {/* Quick scan buttons */}
        <div className="flex flex-wrap gap-2 justify-center mt-3">
          <span className="text-xs text-white/30">Quick demo:</span>
          {[
            { label: 'Valid Drug', sn: 'SN-PCT500-000001' },
            { label: 'Recalled Drug', sn: 'SN-MET850-000001' },
            { label: 'Unknown/Counterfeit', sn: 'SN-UNKNOWN-999' },
            { label: 'Cold Chain Issue', sn: 'SN-INS100-000001' },
          ].map(item => (
            <button
              key={item.sn}
              onClick={() => { setScanInput(item.sn); }}
              className="text-xs px-2 py-1 rounded border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-all"
            >
              {item.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Scan Result */}
      {scanResult && (
        <div className={`rounded-2xl border-2 p-5 ${getResultStyle()}`}>
          <div className="flex items-center gap-4 mb-4">
            {getResultIcon()}
            <div>
              <h2 className="text-lg font-bold text-white">
                {scanResult.status === 'Recalled' ? '🚨 PRODUCT RECALLED — DO NOT DISPENSE' :
                 scanResult.status === 'Unknown' ? '❓ UNKNOWN PRODUCT — POSSIBLE COUNTERFEIT' :
                 scanResult.status === 'NonCompliant' ? '⚠️ NON-COMPLIANT — COLD CHAIN VIOLATION' :
                 '✅ PRODUCT VERIFIED — AUTHENTIC'}
              </h2>
              <p className="text-sm text-white/60 mt-0.5">{scanResult.drugName}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Serial Number', value: scanResult.serialNumber },
              { label: 'Status', value: scanResult.status },
              { label: 'Current Owner', value: scanResult.currentOwner },
              { label: 'Risk Score', value: `${scanResult.riskScore}/100` },
              { label: 'Location', value: scanResult.currentLocation },
              { label: 'Risk Level', value: scanResult.riskLevel },
              { label: 'Manufactured', value: scanResult.manufacturingDate },
              { label: 'Expires', value: scanResult.expirationDate },
            ].map(item => (
              <div key={item.label} className="rounded-lg bg-black/20 p-2.5">
                <p className="text-xs text-white/40">{item.label}</p>
                <p className="text-sm font-medium text-white mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Risk Score Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-white/40 mb-1">
              <span>PharmaShield AI Risk Score</span>
              <span className={`font-bold ${getRiskColor(scanResult.riskLevel)}`}>{scanResult.riskScore}/100 — {scanResult.riskLevel}</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  scanResult.riskScore <= 30 ? 'bg-green-500' :
                  scanResult.riskScore <= 60 ? 'bg-amber-500' :
                  scanResult.riskScore <= 80 ? 'bg-orange-500' : 'bg-red-500'
                }`}
                style={{ width: `${scanResult.riskScore}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2">
            {isBlocked ? (
              <div className="flex-1 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center">
                <p className="text-sm font-bold text-red-400">🚫 DISPENSING BLOCKED</p>
                <p className="text-xs text-red-400/70 mt-0.5">Smart contract enforcement active</p>
              </div>
            ) : (
              <Button variant="success" className="flex-1 justify-center">
                ✅ Record Dispensing on Blockchain
              </Button>
            )}
            <Button variant="outline" onClick={() => setShowTraceability(!showTraceability)}>
              {showTraceability ? 'Hide' : 'View'} Traceability
            </Button>
          </div>
        </div>
      )}

      {/* Traceability Timeline */}
      {showTraceability && scanResult && (
        <Card>
          <h3 className="text-sm font-bold text-white mb-4">Full Chain of Custody</h3>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-4">
              {MOCK_TRACEABILITY.map((step, i) => (
                <div key={i} className="flex items-start gap-4 relative">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                    step.status === 'completed' ? 'bg-green-500/20 border-green-500 text-green-400' :
                    step.status === 'current' ? 'bg-blue-500/20 border-blue-500 text-blue-400 animate-pulse' :
                    'bg-white/5 border-white/20 text-white/30'
                  }`}>
                    {step.status === 'completed' ? '✓' : step.status === 'current' ? '●' : '○'}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-semibold text-white">{step.org}</p>
                      <Badge className="text-white/40 border-white/10 text-xs">{step.role}</Badge>
                    </div>
                    <p className="text-xs text-white/60">{step.action}</p>
                    <p className="text-xs text-white/30 mt-0.5">{step.location}</p>
                    {step.timestamp && <p className="text-xs text-white/20 mt-0.5">{formatDateTime(step.timestamp)}</p>}
                    {step.txHash && <p className="font-mono text-xs text-blue-400/40 mt-0.5">{step.txHash}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Verification Log */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Recent Verification Log</h3>
          <span className="text-xs text-white/40">Blockchain recorded</span>
        </div>
        <div className="space-y-2">
          {MOCK_VERIFICATION_LOGS.map(log => (
            <div key={log.verificationID} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                log.result === 'Valid' ? 'bg-green-500/20 text-green-400' :
                log.result === 'Recalled' ? 'bg-red-500/20 text-red-400' :
                'bg-orange-500/20 text-orange-400'
              }`}>
                <span className="text-xs">{log.result === 'Valid' ? '✓' : '!'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono text-blue-400">{log.serialNumber}</p>
                <p className="text-xs text-white/40">{log.verifierOrg} · {log.scanLocation}</p>
              </div>
              <div className="text-right">
                <Badge className={
                  log.result === 'Valid' ? 'text-green-400 border-green-400/30' :
                  log.result === 'Recalled' ? 'text-red-400 border-red-400/30' :
                  'text-orange-400 border-orange-400/30'
                }>{log.result}</Badge>
                <p className="text-xs text-white/20 mt-0.5">{formatDateTime(log.timestamp)}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
