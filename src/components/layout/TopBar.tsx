import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';
import { getRoleColor, getRoleIcon, formatDateTime } from '../../utils/helpers';
import { MOCK_USERS } from '../../data/mockData';

export default function TopBar() {
  const {
    currentUser, switchRole, theme, toggleTheme, language, setLanguage,
    notifications, markNotificationRead, unreadCount, sidebarOpen, setSidebarOpen
  } = useApp();

  const [showNotifs, setShowNotifs] = useState(false);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const priorityColor = (p: string) => ({
    critical: 'border-l-red-500',
    high: 'border-l-orange-500',
    medium: 'border-l-amber-500',
    low: 'border-l-blue-500',
  }[p] || 'border-l-white/20');

  return (
    <header className="h-12 flex items-center justify-between px-4 border-b border-white/10 bg-slate-900/60 backdrop-blur-sm flex-shrink-0 relative z-50">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white/50 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-white/40">Network: Live</span>
          <span className="text-xs text-white/20">|</span>
          <span className="text-xs text-white/40">Block #24,891</span>
          <span className="text-xs text-white/20">|</span>
          <span className="text-xs text-green-400">2,847 TPS</span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setLanguage(language === 'en' ? 'vi' : 'en')}
          className="text-xs text-white/50 hover:text-white px-2 py-1 rounded border border-white/10 hover:border-white/30 transition-all"
        >
          {language === 'en' ? '🇺🇸 EN' : '🇻🇳 VI'}
        </button>

        <button
          onClick={toggleTheme}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"
          title="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifs(!showNotifs); setShowRoleSwitch(false); setShowProfile(false); }}
            className="relative w-7 h-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-8 w-80 bg-slate-900 border border-white/10 rounded-xl shadow-2xl z-[100] overflow-hidden">
              <div className="p-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Notifications</span>
                <span className="text-xs text-white/40">{unreadCount} unread</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-3 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors border-l-2 ${priorityColor(n.priority)} ${!n.read ? 'bg-white/5' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-xs font-medium ${!n.read ? 'text-white' : 'text-white/60'}`}>{n.title}</p>
                      {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-1" />}
                    </div>
                    <p className="text-xs text-white/40 mt-1 line-clamp-2">{n.message}</p>
                    <p className="text-xs text-white/25 mt-1">{formatDateTime(n.timestamp)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => { setShowRoleSwitch(!showRoleSwitch); setShowNotifs(false); setShowProfile(false); }}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all"
          >
            <span className="text-sm">{getRoleIcon(currentUser.role)}</span>
            <span className="text-xs text-white/70">{currentUser.role}</span>
            <svg className="w-3 h-3 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>

          {showRoleSwitch && (
            <div className="absolute right-0 top-8 w-64 bg-slate-900 border border-white/10 rounded-xl shadow-2xl z-[100] overflow-hidden">
              <div className="p-2 border-b border-white/10">
                <p className="text-xs text-white/40 font-medium px-2">Switch Role (Demo)</p>
              </div>
              {MOCK_USERS.map(user => (
                <button
                  key={user.id}
                  onClick={() => { switchRole(user.role as UserRole); setShowRoleSwitch(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-white/5 transition-colors ${currentUser.role === user.role ? 'bg-blue-500/10' : ''}`}
                >
                  <span>{getRoleIcon(user.role as UserRole)}</span>
                  <div className="text-left flex-1">
                    <div className="text-xs text-white font-medium">{user.name}</div>
                    <div className={`text-xs ${getRoleColor(user.role as UserRole)} px-1.5 rounded-full inline-block`}>{user.role}</div>
                  </div>
                  {currentUser.role === user.role && <span className="text-blue-400 text-xs">●</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); setShowRoleSwitch(false); }}
            className="flex items-center gap-2 pl-1"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
              {currentUser.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
          </button>

          {showProfile && (
            <div className="absolute right-0 top-8 w-56 bg-slate-900 border border-white/10 rounded-xl shadow-2xl z-[100] overflow-hidden">
              <div className="p-3 border-b border-white/10">
                <p className="text-sm font-semibold text-white">{currentUser.name}</p>
                <p className="text-xs text-white/40">{currentUser.email}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className={`text-xs px-1.5 py-0.5 rounded-full border ${getRoleColor(currentUser.role)}`}>{currentUser.role}</span>
                  {currentUser.kycVerified && <span className="text-green-400 text-xs">✓ KYC</span>}
                </div>
              </div>
              <div className="p-2">
                <div className="px-2 py-1.5 text-xs text-white/40">
                  <div>Cert: {currentUser.certificateId}</div>
                  <div className="mt-0.5">Last login: {formatDateTime(currentUser.lastLogin)}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {(showNotifs || showRoleSwitch || showProfile) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowNotifs(false); setShowRoleSwitch(false); setShowProfile(false); }} />
      )}
    </header>
  );
}
