import React from 'react';
import { Check, X } from 'lucide-react';

/**
 * Horizontal "road to the final" bracket progress track.
 * stages: [{ code, label, state: 'done'|'current'|'future'|'lost', detail }]
 */
export default function StageTrack({ stages, accent = '#D4AF37' }) {
  if (!stages?.length) return null;
  const doneCount = stages.filter((s) => s.state === 'done').length;
  const currentIdx = stages.findIndex((s) => s.state === 'current' || s.state === 'lost');
  const progressIdx = currentIdx === -1 ? doneCount - 1 : currentIdx;
  const progressPct = stages.length > 1 ? Math.max(0, progressIdx) / (stages.length - 1) : 0;

  return (
    <div className="relative px-1 pt-1 pb-0.5">
      {/* Rail */}
      <div className="absolute left-4 right-4 top-[17px] h-[2px] rounded-full bg-white/[0.07]" />
      <div
        className="absolute left-4 top-[17px] h-[2px] rounded-full transition-all duration-700"
        style={{
          width: `calc((100% - 2rem) * ${progressPct})`,
          background: `linear-gradient(90deg, #34D399, ${accent})`,
          boxShadow: `0 0 10px ${accent}66`,
        }}
      />

      <ol className="relative flex justify-between">
        {stages.map((s) => {
          const isDone = s.state === 'done';
          const isCurrent = s.state === 'current';
          const isLost = s.state === 'lost';
          return (
            <li key={s.code} className="flex flex-col items-center min-w-0 flex-1">
              <div className="relative">
                {isCurrent && (
                  <span
                    className="absolute inset-0 rounded-full animate-ping opacity-40"
                    style={{ backgroundColor: accent }}
                  />
                )}
                <span
                  className={`relative w-[34px] h-[34px] rounded-full flex items-center justify-center text-[10px] font-bold font-mono border transition-colors ${
                    isDone
                      ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                      : isLost
                      ? 'bg-rose-500/20 border-rose-400/70 text-rose-300'
                      : isCurrent
                      ? 'text-[#050814] border-transparent'
                      : 'bg-[#070C1C] border-white/10 text-[#6F6B60]'
                  }`}
                  style={isCurrent ? { backgroundColor: accent, boxShadow: `0 0 18px ${accent}AA` } : undefined}
                >
                  {isDone ? <Check className="w-4 h-4" strokeWidth={3} /> : isLost ? <X className="w-4 h-4" strokeWidth={3} /> : s.label === 'Фінал' ? '🏆' : ''}
                </span>
              </div>
              <span
                className={`mt-2 text-[10px] sm:text-[11px] font-cinzel font-bold tracking-wide whitespace-nowrap ${
                  isCurrent ? 'text-[#FBF8F0]' : isDone ? 'text-emerald-300/90' : isLost ? 'text-rose-300' : 'text-[#6F6B60]'
                }`}
              >
                {s.label}
              </span>
              <span className="h-3.5 mt-0.5 text-[9px] font-mono text-[#8E8A7D] whitespace-nowrap">
                {s.detail || (isCurrent ? 'зараз' : '')}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
