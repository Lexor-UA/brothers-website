import React, { useState } from 'react';
import { initials } from './arenaUtils';

/**
 * Club crest with graceful fallback to monogram initials.
 */
export default function TeamBadge({ name, logo, size = 'md', highlight = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const isBrothers = name?.toLowerCase() === 'brothers';
  const src = isBrothers ? '/logo.png' : logo;

  const sizes = {
    xs: 'w-5 h-5 text-[8px]',
    sm: 'w-7 h-7 text-[9px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-14 h-14 text-sm',
    xl: 'w-16 h-16 sm:w-20 sm:h-20 text-base',
  };

  return (
    <div
      className={`${sizes[size]} shrink-0 rounded-full flex items-center justify-center overflow-hidden ${
        highlight || isBrothers
          ? 'bg-[#0B1228] ring-1 ring-[#D4AF37]/70 shadow-[0_0_18px_rgba(212,175,55,0.35)]'
          : 'bg-[#0B1228] ring-1 ring-white/10'
      } ${className}`}
      title={name}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-[82%] h-[82%] object-contain"
        />
      ) : (
        <span className="font-cinzel font-bold text-[#C5A059]">{initials(name)}</span>
      )}
    </div>
  );
}
