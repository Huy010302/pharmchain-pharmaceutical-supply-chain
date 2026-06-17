import { useApp } from '../context/AppContext';
import { MOCK_BLOCKCHAIN_STATS, MOCK_AI_ALERTS, MOCK_SHIPMENTS, MOCK_ANALYTICS, MOCK_RECALLS } from '../data/mockData';
import StatCard from '../components/ui/StatCard';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getRiskColor, getStatusColor, formatDateTime, formatNumber, getRoleIcon } from '../utils/helpers';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Dashboard() {
  const { currentUser } = useApp();
  const stats = MOCK_BLOCKCHAIN_STATS;
  const criticalAlerts = MOCK_AI_ALERTS.filter(a => a.riskLevel === 'Critical' && a.status === 'New');

  return (
    <div className="p-4 space-y-4">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">
            {getRoleIcon(currentUser.role)} Welcome, {currentUser.name}
          </h1>
          <p className="text-xs text-white/40 mt-0.5">{currentUser.organization} · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-medium">Hyperledger Fabric Online</span>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlerts.length > 0 && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-300">🚨 {criticalAlerts.length} Critical Alert{criticalAlerts.length > 1 ? 's' : ''} Require Immediate Action</p>
            <p className="text-xs text-red-400/70 mt-0.5">{criticalAlerts.map(a => a.drugName).join(', ')} — PharmaShield AI detected anomalies</p>
          </div>
          <Badge className="text-red-400 border-red-400/30 bg-red-400/10">URGENT</Badge>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Total Transactions"
          value={formatNumber(stats.totalTransactions)}
          color="blue"
          trend={{ value: 12.4, label: 'vs last week', positive: true }}
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>}
        />
        <StatCard
          label="Registered Products"
          value={stats.registeredProducts}
          color="green"
          trend={{ value: 5.2, label: 'this month', positive: true }}
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>}
        />
        <StatCard
          label="Active Shipments"
          value={stats.activeShipments}
          color="amber"
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>}
          subtitle={`Network: ${formatNumber(stats.networkTPS)} TPS`}
        />
        <StatCard
          label="Active Recalls"
          value={stats.activeRecalls}
          color="red"
          trend={{ value: 0, label: 'pending closure', positive: false }}
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Transaction Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Supply Chain Activity (7 Days)</CardTitle>
              <span className="text-xs text-white/40">Events per day</span>
            </CardHeader>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={MOCK_ANALYTICS}>
                <defs>
                  <linearGradient id="colorTransfers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVerifications" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="transfers" stroke="#3b82f6" fill="url(#colorTransfers)" strokeWidth={2} name="Transfers" />
                <Area type="monotone" dataKey="verifications" stroke="#10b981" fill="url(#colorVerifications)" strokeWidth={2} name="Verifications" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-1.5"><div className="w-3 h-1.5 rounded-full bg-blue-500" /><span className="text-xs text-white/40">Transfers</span></div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-1.5 rounded-full bg-green-500" /><span className="text-xs text-white/40">Verifications</span></div>
            </div>
          </Card>
        </div>

        {/* Blockchain Stats */}
        <Card>
          <CardHeader><CardTitle>Blockchain Network</CardTitle></CardHeader>
          <div className="space-y-3">
            {[
              { label: 'Total Blocks', value: formatNumber(stats.totalBlocks), icon: '🧱' },
              { label: 'Organizations', value: stats.totalOrganizations, icon: '🏢' },
              { label: 'Avg Block Time', value: `${stats.avgBlockTime}s`, icon: '⏱️' },
              { label: 'Current TPS', value: formatNumber(stats.networkTPS), icon: '⚡' },
              { label: 'Consensus', value: 'Raft CFT', icon: '🔗' },
              { label: 'Platform', value: 'HLF 2.5', icon: '⛓️' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-xs text-white/50">{item.label}</span>
                </div>
                <span className="text-xs font-mono text-white font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Active Shipments */}
        <Card>
          <CardHeader>
            <CardTitle>Active Shipments</CardTitle>
            <Badge className="text-amber-400 border-amber-400/30 bg-amber-400/10">{MOCK_SHIPMENTS.filter(s => s.status === 'InTransit').length} In Transit</Badge>
          </CardHeader>
          <div className="space-y-2">
            {MOCK_SHIPMENTS.map(shipment => (
              <div key={shipment.shipmentID} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${shipment.status === 'InTransit' ? 'bg-amber-400 animate-pulse' : shipment.status === 'Delivered' ? 'bg-green-400' : 'bg-red-400'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{shipment.shipmentID}</p>
                  <p className="text-xs text-white/40 truncate">{shipment.origin.split(' — ')[0]} → {shipment.destination.split(' — ')[0]}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge className={shipment.coldChainCompliant ? 'text-green-400 border-green-400/30' : 'text-red-400 border-red-400/30'}>
                    {shipment.coldChainCompliant ? '❄️ OK' : '🌡️ ALERT'}
                  </Badge>
                  {shipment.currentTemp !== undefined && (
                    <p className="text-xs text-white/40 mt-0.5">{shipment.currentTemp}°C</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>PharmaShield AI Alerts</CardTitle>
            <Badge className="text-red-400 border-red-400/30 bg-red-400/10">{MOCK_AI_ALERTS.filter(a => a.status === 'New').length} New</Badge>
          </CardHeader>
          <div className="space-y-2">
            {MOCK_AI_ALERTS.slice(0, 4).map(alert => (
              <div key={alert.alertID} className={`flex items-start gap-3 p-2.5 rounded-lg border ${
                alert.riskLevel === 'Critical' ? 'bg-red-500/5 border-red-500/20' :
                alert.riskLevel === 'High' ? 'bg-orange-500/5 border-orange-500/20' :
                alert.riskLevel === 'Medium' ? 'bg-amber-500/5 border-amber-500/20' :
                'bg-white/3 border-white/5'
              }`}>
                <div className={`text-lg flex-shrink-0 ${getRiskColor(alert.riskLevel)}`}>
                  {alert.riskLevel === 'Critical' ? '🔴' : alert.riskLevel === 'High' ? '🟠' : alert.riskLevel === 'Medium' ? '🟡' : '🟢'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium text-white truncate">{alert.drugName}</p>
                    <Badge className={`${getRiskColor(alert.riskLevel)} flex-shrink-0`}>Score: {alert.riskScore}</Badge>
                  </div>
                  <p className="text-xs text-white/40 truncate mt-0.5">{alert.reasons[0]}</p>
                  <p className="text-xs text-white/25 mt-0.5">{formatDateTime(alert.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recall Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Active Recall Cases</CardTitle>
          <Badge className="text-red-400 border-red-400/30">{MOCK_RECALLS.filter(r => r.status === 'Active').length} Active</Badge>
        </CardHeader>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {MOCK_RECALLS.map(recall => {
            const progress = Math.round((recall.recoveredUnits / recall.affectedUnits) * 100);
            return (
              <div key={recall.recallID} className={`p-3 rounded-lg border ${
                recall.status === 'Active' ? 'bg-red-500/5 border-red-500/20' :
                recall.status === 'UnderInvestigation' ? 'bg-amber-500/5 border-amber-500/20' :
                'bg-green-500/5 border-green-500/20'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-white">{recall.drugName}</p>
                  <Badge className={`${getStatusColor('Recalled')} text-xs`}>{recall.status}</Badge>
                </div>
                <p className="text-xs text-white/40 mb-2">{recall.severityLevel} · {recall.reason.slice(0, 40)}...</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-white/40">
                    <span>Recovery Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="text-xs text-white/30">{recall.recoveredUnits.toLocaleString()} / {recall.affectedUnits.toLocaleString()} units recovered</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Alert chart */}
      <Card>
        <CardHeader><CardTitle>Daily Alert Volume</CardTitle><span className="text-xs text-white/40">Last 7 days</span></CardHeader>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={MOCK_ANALYTICS}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
            <Bar dataKey="alerts" fill="#ef4444" opacity={0.8} radius={[3,3,0,0]} name="Alerts" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
