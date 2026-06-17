import type { DrugStatus, RiskLevel, UserRole } from '../types';

export function getStatusColor(status: DrugStatus): string {
  const map: Record<DrugStatus, string> = {
    Manufactured: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    InTransit: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    Received: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    Dispensed: 'text-green-400 bg-green-400/10 border-green-400/30',
    Recalled: 'text-red-400 bg-red-400/10 border-red-400/30',
    Expired: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
    NonCompliant: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
    Suspicious: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
    Unknown: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
  };
  return map[status] || 'text-gray-400 bg-gray-400/10 border-gray-400/30';
}

export function getRiskColor(level: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    Low: 'text-green-400 bg-green-400/10 border-green-400/30',
    Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    High: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
    Critical: 'text-red-400 bg-red-400/10 border-red-400/30',
  };
  return map[level] || 'text-gray-400';
}

export function getRiskBgColor(score: number): string {
  if (score <= 30) return 'from-green-500 to-emerald-500';
  if (score <= 60) return 'from-amber-500 to-yellow-500';
  if (score <= 80) return 'from-orange-500 to-red-400';
  return 'from-red-500 to-rose-600';
}

export function getRoleColor(role: UserRole): string {
  const map: Record<UserRole, string> = {
    PharmaOrg: 'text-blue-400 bg-blue-400/10',
    DistributorOrg: 'text-cyan-400 bg-cyan-400/10',
    WholesaleOrg: 'text-purple-400 bg-purple-400/10',
    HospitalOrg: 'text-green-400 bg-green-400/10',
    RegulatorOrg: 'text-amber-400 bg-amber-400/10',
    Patient: 'text-pink-400 bg-pink-400/10',
  };
  return map[role] || 'text-gray-400 bg-gray-400/10';
}

export function getRoleIcon(role: UserRole): string {
  const map: Record<UserRole, string> = {
    PharmaOrg: '🏭',
    DistributorOrg: '🚚',
    WholesaleOrg: '🏪',
    HospitalOrg: '🏥',
    RegulatorOrg: '⚖️',
    Patient: '👤',
  };
  return map[role] || '👤';
}

export function formatDate(iso: string): string {
  if (!iso || iso === 'N/A') return 'N/A';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  } catch { return iso; }
}

export function formatDateTime(iso: string): string {
  if (!iso || iso === 'N/A') return 'N/A';
  try {
    return new Date(iso).toLocaleString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  } catch { return iso; }
}

export function truncateHash(hash: string, chars = 10): string {
  if (!hash || hash.length <= chars) return hash;
  return hash.slice(0, chars) + '...' + hash.slice(-6);
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

export function getVerificationResultColor(result: string): string {
  const map: Record<string, string> = {
    Valid: 'text-green-400 bg-green-400/10 border-green-400/30',
    Invalid: 'text-red-400 bg-red-400/10 border-red-400/30',
    Recalled: 'text-red-500 bg-red-500/10 border-red-500/30',
    Expired: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
    Suspicious: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
    Unknown: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
  };
  return map[result] || 'text-gray-400';
}

export function calculateRecallProgress(recovered: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((recovered / total) * 100);
}
