// ═══════════════════════════════════════════════════════
// clArIty — GlassCard Widget
// Reusable frosted-glass card with accent-colored header
// ═══════════════════════════════════════════════════════

import React from 'react';

interface GlassCardProps {
  title: string;
  icon: React.ReactNode;
  accentColor?: string;
  children: React.ReactNode;
  className?: string;
  isAccessibilityMode?: boolean;
}

const ACCENT_MAP: Record<string, string> = {
  cyan: 'border-cyan-500/30 text-cyan-400',
  violet: 'border-violet-500/30 text-violet-400',
  amber: 'border-amber-500/30 text-amber-400',
  emerald: 'border-emerald-500/30 text-emerald-400',
  rose: 'border-rose-500/30 text-rose-400',
  blue: 'border-blue-500/30 text-blue-400',
  orange: 'border-orange-500/30 text-orange-400',
  indigo: 'border-indigo-500/30 text-indigo-400',
  purple: 'border-purple-500/30 text-purple-400',
};

const GlassCard: React.FC<GlassCardProps> = ({ 
  title, 
  icon, 
  accentColor = 'cyan', 
  children, 
  className = '',
  isAccessibilityMode = false
}) => {
  const accent = ACCENT_MAP[accentColor] ?? ACCENT_MAP.cyan;

  return (
    <div className={`glass-card group hover:border-white/15 transition-all duration-300 ${className}`}>
      <div className={`px-5 py-3.5 border-b border-white/5 flex items-center gap-2.5 ${accent}`}>
        {icon}
        <h3 className={`font-semibold tracking-tight ${isAccessibilityMode ? 'text-lg' : 'text-sm'}`}>{title}</h3>
      </div>
      <div className={`p-5 ${isAccessibilityMode ? 'text-base' : 'text-sm'}`}>
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
