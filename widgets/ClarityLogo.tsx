// ═══════════════════════════════════════════════════════
// clArIty — Animated Logo Component
// Displays "clArIty" with glowing cyan A and I letters
// ═══════════════════════════════════════════════════════

import React from 'react';

interface ClarityLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const ClarityLogo: React.FC<ClarityLogoProps> = ({ size = 'md' }) => {
  const sizeClasses: Record<string, string> = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };

  return (
    <span className={`${sizeClasses[size]} font-light text-slate-300 tracking-wide select-none leading-none`}>
      cl
      <span className="font-extrabold text-cyan-400 clarity-glow">A</span>
      r
      <span className="font-extrabold text-cyan-400 clarity-glow clarity-glow-delayed">I</span>
      ty
    </span>
  );
};

export default ClarityLogo;
