import { MOCK_COLD_CHAIN, MOCK_COLD_CHAIN_TRENDS, MOCK_SHIPMENTS } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { formatDateTime } from '../utils/helpers';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';

export default function ColdChainMonitor() {
  const violations = MOCK_COLD_CHAIN.filter(r => r.violation);
  const shipInTransit = MOCK_SHIPMENTS.filter(s => s.status === 'InTransit');

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Cold Chain Monitor</h1>
          <p className="text-xs text-white/40">Real-time IoT sensor data · GS1 EPCIS 2.0 · WHO GDP Compliant</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs text-cyan-400">IoT Gateway Connected</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Active Shipments', value: shipInTransit.length, color: 'text-blue-400', icon: '🚚' },
          { label: 'Cold Chain Violations', value: violations.length, color: 'text-red-400', icon: '🌡️' },
          { label: 'Sensors Online', value: 48, color: 'text-green-400', icon: '📡' },
          { label: 'Avg Compliance Rate', value: '94.2%', color: 'text-cyan-400', icon: '✅' },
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

      {/* Violation Alert */}
      {violations.length > 0 && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-red-400">🌡️</span>
            <h3 className="text-sm font-bold text-red-300">Cold Chain Violations Detected</h3>
          </div>
          {violations.map(v => (
            <div key={v.sensorEventID} className="flex items-center justify-between p-2.5 bg-red-500/10 rounded-lg border border-red-500/20 mb-2">
              <div>
                <p className="text-xs font-medium text-white">{v.shipmentID}</p>
                <p className="text-xs text-red-400 mt-0.5">
                  Temperature: {v.temperature}°C (exceeded threshold) · Humidity: {v.humidity}%
                </p>
                <p className="text-xs text-white/40">{v.gpsLocation.address} · {formatDateTime(v.timestamp)}</p>
              </div>
              <div className="text-right">
                <Badge className="text-red-400 border-red-400/30">NON-COMPLIANT</Badge>
                <p className="text-xs text-white/30 mt-1">Sensor: {v.sensorID}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Temperature Chart */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">SHIP-2025-002 — Insulin Glargine Cold Chain</h3>
            <p className="text-xs text-white/40">Temperature & Humidity over 11 hours · Threshold: 2–8°C</p>
          </div>
          <Badge className="text-red-400 border-red-400/30">❄️ Violation at 14:00</Badge>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={MOCK_COLD_CHAIN_TRENDS}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="temp" domain={[0, 15]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} label={{ value: '°C', position: 'insideLeft', fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
            <YAxis yAxisId="hum" orientation="right" domain={[60, 80]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} label={{ value: '%', position: 'insideRight', fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
              formatter={(value, name) => [
                name === 'temperature' ? `${value}°C` : name === 'humidity' ? `${value}%` : `${value}°C`,
                name === 'temperature' ? 'Temperature' : name === 'humidity' ? 'Humidity' : String(name)
              ]}
            />
            <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }} />
            <ReferenceLine yAxisId="temp" y={8} stroke="#ef4444" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: 'Max 8°C', position: 'right', fill: '#ef4444', fontSize: 10 }} />
            <ReferenceLine yAxisId="temp" y={2} stroke="#3b82f6" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: 'Min 2°C', position: 'right', fill: '#3b82f6', fontSize: 10 }} />
            <Line yAxisId="temp" type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} activeDot={{ r: 5 }} name="temperature" />
            <Line yAxisId="hum" type="monotone" dataKey="humidity" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4', r: 3 }} activeDot={{ r: 5 }} name="humidity" strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-2 p-2 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-xs text-red-400">
            ⚠️ Smart contract automatically marked shipment as <strong>Non-Compliant</strong> at 14:00 when temperature exceeded 8°C (recorded 9.2°C).
            Alert sent to DistributorOrg and RegulatorOrg.
          </p>
        </div>
      </Card>

      {/* Active Shipment Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {shipInTransit.map(ship => (
          <Card key={ship.shipmentID}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-bold text-white">{ship.shipmentID}</p>
                <p className="text-xs text-white/40">{ship.serialNumbers.length} items · {ship.carrierName}</p>
              </div>
              <Badge className={ship.coldChainCompliant ? 'text-green-400 border-green-400/30' : 'text-red-400 border-red-400/30'}>
                {ship.coldChainCompliant ? '✅ Compliant' : '🚨 Violation'}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className={`rounded-lg p-2 text-center ${ship.coldChainCompliant ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                <p className="text-xs text-white/40">Temperature</p>
                <p className={`text-lg font-bold ${ship.coldChainCompliant ? 'text-green-400' : 'text-red-400'}`}>
                  {ship.currentTemp}°C
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-2 text-center">
                <p className="text-xs text-white/40">Humidity</p>
                <p className="text-lg font-bold text-blue-400">{ship.currentHumidity}%</p>
              </div>
              <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-2 text-center">
                <p className="text-xs text-white/40">GPS</p>
                <p className="text-lg font-bold text-purple-400">{ship.gpsLocation ? '📍' : '—'}</p>
              </div>
            </div>

            <div className="text-xs text-white/40 space-y-0.5">
              <div className="flex justify-between">
                <span>Origin:</span><span className="text-white/60 text-right max-w-[60%]">{ship.origin.split(' — ')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span>Destination:</span><span className="text-white/60 text-right max-w-[60%]">{ship.destination.split(' — ')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span>Carrier:</span><span className="text-white/60">{ship.carrierName}</span>
              </div>
              {ship.gpsLocation && (
                <div className="flex justify-between">
                  <span>Coordinates:</span>
                  <span className="font-mono text-white/50">{ship.gpsLocation.lat.toFixed(2)}, {ship.gpsLocation.lng.toFixed(2)}</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* IoT Event Log */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">IoT Sensor Event Log</h3>
          <span className="text-xs text-white/40">Cryptographic hash verified</span>
        </div>
        <div className="space-y-2">
          {MOCK_COLD_CHAIN.map(record => (
            <div key={record.sensorEventID} className={`flex items-center gap-3 p-2.5 rounded-lg border ${record.violation ? 'bg-red-500/5 border-red-500/20' : 'bg-white/3 border-white/5'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${record.violation ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                <span className="text-xs">{record.violation ? '⚠️' : '✅'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-white">{record.sensorEventID}</p>
                  <span className="text-xs text-white/30">·</span>
                  <p className="text-xs text-white/50">{record.shipmentID}</p>
                </div>
                <p className="text-xs text-white/40">
                  Temp: <span className={record.violation ? 'text-red-400' : 'text-green-400'}>{record.temperature}°C</span>
                  {' '}· Humidity: {record.humidity}%
                  {' '}· {record.gpsLocation.address}
                </p>
              </div>
              <div className="text-right text-xs">
                <p className="text-white/40">{formatDateTime(record.timestamp)}</p>
                <p className="font-mono text-white/20 text-xs">{record.dataHash.slice(0, 20)}...</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
