import React from 'react';
import { ArrowUpRight, Clock, Radio } from 'lucide-react';
import TeamBadge from './TeamBadge';
import StageTrack from './StageTrack';
import { OUTCOME_STYLES, formatKyiv, formatWeekday, timeUntil, useNow } from './arenaUtils';

/**
 * Premium cup tracker card.
 */
export default function CupCard({
  accent = '#D4AF37',
  accentSoft = 'rgba(212,175,55,0.14)',
  icon,
  eyebrow,
  title,
  subtitle,
  status,
  statusTone = 'live', // 'live' | 'champion' | 'upcoming' | 'out'
  stages,
  nextMatch, // { opponent, logo, iso, note, stageLabel, projected }
  history = [], // [{ stage, opponent, logo, score, outcome, note }]
  highlights = [], // [{ label, value, tone }]
  link,
  sourceLabel,
}) {
  const now = useNow(30000);
  const countdown = nextMatch?.iso ? timeUntil(nextMatch.iso, now) : null;

  const statusStyles = {
    live: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/40',
    champion: 'bg-[#D4AF37]/15 text-[#FBE7A1] border-[#D4AF37]/50',
    upcoming: 'bg-sky-500/12 text-sky-200 border-sky-400/40',
    out: 'bg-rose-500/12 text-rose-300 border-rose-400/40',
  };

  return (
    <article
      className="group relative h-full flex flex-col rounded-[22px] overflow-hidden border border-white/[0.07] bg-gradient-to-b from-[#0C1430] via-[#080D20] to-[#060A18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14]"
      style={{ '--accent': accent }}
    >
      {/* Accent top line + glow */}
      <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[120%] h-48 rounded-full blur-3xl opacity-60 pointer-events-none transition-opacity duration-500 group-hover:opacity-90"
        style={{ background: `radial-gradient(closest-side, ${accentSoft}, transparent)` }}
      />

      {/* Header */}
      <header className="relative px-5 sm:px-6 pt-6 pb-4 flex items-start gap-4">
        <div
          className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-xl border"
          style={{ background: accentSoft, borderColor: `${accent}55`, color: accent }}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8E8A7D] truncate">{eyebrow}</div>
          <h4 className="font-cinzel text-lg sm:text-xl font-bold text-[#FBF8F0] leading-tight mt-0.5">{title}</h4>
          {subtitle && <p className="text-[11px] text-[#A6A295] mt-1 leading-snug">{subtitle}</p>}
        </div>
      </header>

      <div className="relative px-5 sm:px-6">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ${statusStyles[statusTone]}`}
        >
          {statusTone === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
          {status}
        </span>
      </div>

      {/* Stage track */}
      <div className="relative px-4 sm:px-5 mt-5">
        <StageTrack stages={stages} accent={accent} />
      </div>

      {/* Next match */}
      {nextMatch && (
        <div className="relative mx-5 sm:mx-6 mt-4 rounded-2xl border border-white/[0.08] bg-[#050814]/80 overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5" style={{ color: accent }}>
              <Radio className="w-3 h-3" />
              {nextMatch.projected ? 'Ймовірний суперник' : 'Наступний матч'}
              {nextMatch.stageLabel ? ` • ${nextMatch.stageLabel}` : ''}
            </span>
            {countdown && !countdown.live && (
              <span className="text-[#C8C4B7] normal-case">
                {countdown.days > 0 ? `${countdown.days}д ` : ''}
                {countdown.hours}г {countdown.minutes}хв
              </span>
            )}
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3">
            <div className="flex flex-col items-center text-center gap-1.5 min-w-0">
              <TeamBadge name="Brothers" size="lg" />
              <span className="font-cinzel text-[11px] font-bold text-[#FBF8F0] truncate max-w-full">Brothers</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-cinzel text-lg font-black text-[#6F6B60]">VS</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5 min-w-0">
              <TeamBadge name={nextMatch.opponent || 'TBD'} logo={nextMatch.logo} size="lg" />
              <span className="font-cinzel text-[11px] font-bold text-[#FBF8F0] truncate max-w-full">
                {nextMatch.opponent || 'Визначається'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 px-4 pb-3 text-[11px] font-mono text-[#A6A295]">
            <Clock className="w-3 h-3" />
            {nextMatch.iso ? (
              <span>
                <span className="capitalize">{formatWeekday(nextMatch.iso)}</span>, {formatKyiv(nextMatch.iso)} (Київ)
              </span>
            ) : (
              <span>{nextMatch.note || 'Дата буде оголошена'}</span>
            )}
          </div>
          {nextMatch.iso && nextMatch.note && (
            <div className="px-4 pb-3 -mt-1 text-center text-[10px] font-mono text-[#7E7A6E]">{nextMatch.note}</div>
          )}
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="relative px-5 sm:px-6 mt-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#7E7A6E] mb-2">Шлях у турнірі</div>
          <ul className="space-y-1.5">
            {history.map((h, i) => {
              const style = OUTCOME_STYLES[h.outcome] || OUTCOME_STYLES.D;
              return (
                <li
                  key={`${h.stage}-${i}`}
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 bg-white/[0.02] border border-white/[0.05]"
                >
                  <span className="w-9 shrink-0 text-[10px] font-mono font-bold text-[#8E8A7D]">{h.stage}</span>
                  <TeamBadge name={h.opponent || 'Bye'} logo={h.logo} size="xs" />
                  <span className="flex-1 min-w-0 text-[12px] text-[#E0DCD1] truncate">{h.opponent || h.note || 'Автопрохід'}</span>
                  {h.score && <span className="font-mono text-[12px] font-bold text-[#FBF8F0]">{h.score}</span>}
                  <span className={`w-7 text-center shrink-0 px-1 py-0.5 rounded-md border text-[10px] font-bold ${style.chip}`}>
                    {style.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Highlights */}
      {highlights.length > 0 && (
        <div className="relative grid grid-cols-3 gap-2 px-5 sm:px-6 mt-4">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-xl px-2 py-2.5 text-center bg-white/[0.025] border border-white/[0.06]">
              <div
                className={`font-mono text-sm font-extrabold ${h.tone === 'accent' ? '' : 'text-[#FBF8F0]'}`}
                style={h.tone === 'accent' ? { color: accent } : undefined}
              >
                {h.value}
              </div>
              <div className="text-[9px] font-mono uppercase tracking-wider text-[#7E7A6E] mt-0.5">{h.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="relative mt-auto px-5 sm:px-6 pt-4 pb-5">
        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
          <span className="text-[#6F6B60]">{sourceLabel}</span>
          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-[#FBF8F0]"
              style={{ color: accent }}
            >
              {link.label}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </footer>
    </article>
  );
}
