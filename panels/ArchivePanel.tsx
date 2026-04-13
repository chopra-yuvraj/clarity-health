// ═══════════════════════════════════════════════════════
// clArIty — Archive Panel
// Displays historical diagnostic scan entries per profile
// ═══════════════════════════════════════════════════════

import React, { useEffect, useState } from 'react';
import { ArchiveEntry } from '../core/definitions';
import { SEVERITY_BADGE_CLASSES } from '../core/config';
import { Calendar, Trash2, ChevronRight, AlertTriangle, User } from 'lucide-react';

interface ArchivePanelProps {
  onEntrySelect: (entry: ArchiveEntry) => void;
  activeMemberId: string;
}

const STORAGE_KEY = 'clarity_health_log';

const ArchivePanel: React.FC<ArchivePanelProps> = ({ onEntrySelect, activeMemberId }) => {
  const [entries, setEntries] = useState<ArchiveEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const allEntries: ArchiveEntry[] = JSON.parse(stored);
      // Filter by active member and sort newest-first
      const memberEntries = allEntries
        .filter(entry => entry.profileId === activeMemberId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setEntries(memberEntries);
    } catch (parseError) {
      console.error("Failed to parse health archive:", parseError);
    }
  }, [activeMemberId]);

  const purgeArchive = () => {
    if (confirm("Are you sure you want to clear this profile's health log?")) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const allEntries: ArchiveEntry[] = JSON.parse(stored);
        const remainingEntries = allEntries.filter(entry => entry.profileId !== activeMemberId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remainingEntries));
        setEntries([]);
      }
    }
  };

  // Empty state
  if (entries.length === 0) {
    return (
      <div className="text-center py-20">
        <Calendar size={48} className="mx-auto mb-4 text-slate-700 opacity-40" />
        <p className="text-slate-400">No records found for this profile.</p>
        <p className="text-sm text-slate-600 mt-1">Run a diagnostic scan to see results here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2">
          <User size={20} className="text-slate-500"/> Health Archive
        </h2>
        <button 
          onClick={purgeArchive}
          className="text-sm text-red-400/70 hover:text-red-400 flex items-center gap-1 transition-colors"
        >
          <Trash2 size={14} /> Clear Archive
        </button>
      </div>

      <div className="grid gap-4">
        {entries.map((entry) => {
          const badgeClass = SEVERITY_BADGE_CLASSES[entry.riskLevel] || '';
          const badgeParts = badgeClass.split(' ');

          return (
            <div 
              key={entry.id}
              onClick={() => onEntrySelect(entry)}
              className="glass-card p-4 hover:border-white/20 transition-all cursor-pointer group flex items-center justify-between"
            >
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${badgeParts[0] || ''}`}>
                  <AlertTriangle size={18} className={badgeParts[1] || ''} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-1">
                    {new Date(entry.date).toLocaleDateString()} • {new Date(entry.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                  <p className="font-semibold text-slate-200 line-clamp-1">{entry.preview}</p>
                  <p className="text-sm text-slate-500 mt-1">
                    Severity: <span className={`font-medium ${badgeParts[1] || ''}`}>{entry.riskLevel}</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="text-slate-600 group-hover:text-cyan-400 transition-colors" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArchivePanel;
