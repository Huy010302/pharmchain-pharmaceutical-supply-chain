import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Dashboard from './pages/Dashboard';
import DrugRegistry from './pages/DrugRegistry';
import BatchManagement from './pages/BatchManagement';
import Shipments from './pages/Shipments';
import Transfers from './pages/Transfers';
import ColdChainMonitor from './pages/ColdChainMonitor';
import DrugVerification from './pages/DrugVerification';
import RecallManagement from './pages/RecallManagement';
import PharmaShieldAI from './pages/PharmaShieldAI';
import Documents from './pages/Documents';
import AuditCompliance from './pages/AuditCompliance';
import Analytics from './pages/Analytics';
import UserGuide from './pages/UserGuide';
import UserGuideVI from './pages/UserGuideVI';
import PrototypeGuide from './pages/PrototypeGuide';

function AppContent() {
  const { activeTab, language } = useApp();

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'drugs': return <DrugRegistry />;
      case 'batches': return <BatchManagement />;
      case 'shipments': return <Shipments />;
      case 'transfers': return <Transfers />;
      case 'coldchain': return <ColdChainMonitor />;
      case 'verification': return <DrugVerification />;
      case 'recalls': return <RecallManagement />;
      case 'pharmashield': return <PharmaShieldAI />;
      case 'documents': return <Documents />;
      case 'audit': return <AuditCompliance />;
      case 'analytics': return <Analytics />;
      case 'userguide': return language === 'vi' ? <UserGuideVI /> : <UserGuide />;
      case 'prototype': return <PrototypeGuide />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.08)_0%,_transparent_60%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.05)_0%,_transparent_60%)] pointer-events-none" />

      {/* Sidebar */}
      <div className="relative z-10 flex-shrink-0 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <TopBar />
        <main className={`flex-1 overflow-y-auto ${activeTab === 'userguide' ? 'overflow-hidden flex flex-col' : ''}`}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
