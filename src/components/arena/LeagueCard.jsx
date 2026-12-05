import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import TeamBadge from './TeamBadge';
import { OUTCOME_STYLES } from './arenaUtils';

function ordinalUk(n) {
  return n ? `${n}-е` : '—';
}

/**
 * Premium league standings card.
 */
export default function LeagueCard({
  accent = '#D4AF37',
  eyebrow,
  title,
  standing,
  table = [],
  form = [],
  recent = [],
  link,
  sourceLabel,
}) {
  const leader = table[0];
  const gapToLeader = leader && standing ? leader.points - standing.points : null;
  const total = standing ? standing.wins + standing.draws + standing.losses || 1 : 1;
  const gd = standing ? standing.gd ?? standing.gf - standing.ga : 0;

  return (
    <article className="relative flex flex-col rounded-[22px] overflow-hidden border border-white/[0.07] bg-gradient-to-b from-[#0C1430] via-[#080D20] to-[#060A18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

      {/* Header + KPI hero */}
      <div className="relative px-5 sm:px-7 pt-6 pb-5 grid grid-cols-[auto_1fr] gap-5 items-center">
        <div className="relative">
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl flex flex-col items-center justify-center border"
            style={{ borderColor: `${accent}55`, background: `radial-gradient(circle at 30% 20%, ${accent}26, transparent 70%)` }}
          >
            <span className="font-cinzel text-5xl sm:text-6xl font-black leading-none" style={{ color: accent }}>
              {standing?.rank ?? '—'}
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#A6A295] mt-1">місце</span>
          </div>
        </div>

        <div className="min-w-0">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8E8A7D]">{eyebrow}</div>
          <h4 className="font-cinzel text-xl sm:text-2xl font-bold text-[#FBF8F0] mt-0.5">{title}</h4>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div>
              <div className="font-mono text-xl font-extrabold text-[#FBF8F0] leading-none">{standing?.points ?? '—'}</div>
              <div className="text-[9px] font-mono uppercase text-[#7E7A6E] mt-1">очок</div>
            </div>
            <div>
              <div className="font-mono text-xl font-extrabold text-[#FBF8F0] leading-none">{standing?.played ?? '—'}</div>
              <div className="text-[9px] font-mono uppercase text-[#7E7A6E] mt-1">матчів</div>
            </div>
            <div>
              <div className={`font-mono text-xl font-extrabold leading-none ${gd >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                {gd > 0 ? `+${gd}` : gd}
              </div>
              <div className="text-[9px] font-mono uppercase text-[#7E7A6E] mt-1">різниця</div>
            </div>
          </div>
        </div>
      </div>

      {/* W-D-L bar + form */}
      {standing && (
        <div className="px-5 sm:px-7">
          <div className="flex h-2 rounded-full overflow-hidden bg-white/[0.05]">
            <div className="bg-emerald-400/80" style={{ width: `${(standing.wins / total) * 100}%` }} />
            <div className="bg-amber-300/80" style={{ width: `${(standing.draws / total) * 100}%` }} />
            <div className="bg-rose-400/80" style={{ width: `${(standing.losses / total) * 100}%` }} />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-[#A6A295]">
              <span className="text-emerald-300">{standing.wins}В</span> · <span className="text-amber-200">{standing.draws}Н</span> ·{' '}
              <span className="text-rose-300">{standing.losses}П</span> · м’ячі {standing.gf}:{standing.ga}
            </span>
            {form.length > 0 && (
              <span className="flex items-center gap-1">
                <span className="text-[#6F6B60] mr-1">форма</span>
                {form.slice(0, 5).map((f, i) => (
                  <span
                    key={i}
                    className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold border ${
                      (OUTCOME_STYLES[f] || OUTCOME_STYLES.D).chip
                    }`}
                  >
                    {(OUTCOME_STYLES[f] || OUTCOME_STYLES.D).label}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Standings table */}
      <div className="mx-5 sm:mx-7 mt-5 rounded-2xl border border-white/[0.06] overflow-hidden">
        <div className="grid grid-cols-[22px_1fr_26px_34px_34px] sm:grid-cols-[32px_1fr_repeat(5,34px)_48px] gap-1 px-3 py-2 bg-white/[0.03] text-[9px] font-mono uppercase tracking-wider text-[#7E7A6E]">
          <span>#</span>
          <span>Клуб</span>
          <span className="text-center">І</span>
          <span className="text-center hidden sm:block">В</span>
          <span className="text-center hidden sm:block">Н</span>
          <span className="text-center hidden sm:block">П</span>
          <span className="text-center">РМ</span>
          <span className="text-right">О</span>
        </div>
        <ul>
          {table.slice(0, 6).map((row) => {
            const isBro = row.team?.toLowerCase() === 'brothers';
            const rowGd = row.gd ?? row.gf - row.ga;
            return (
              <li
                key={`${row.rank}-${row.team}`}
                className={`grid grid-cols-[22px_1fr_26px_34px_34px] sm:grid-cols-[32px_1fr_repeat(5,34px)_48px] gap-1 items-center px-3 py-2 text-xs font-mono border-t border-white/[0.04] ${
                  isBro ? 'relative bg-gradient-to-r from-[#D4AF37]/[0.16] to-transparent' : ''
                }`}
              >
                {isBro && <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: accent }} />}
                <span className={`font-bold ${row.rank <= 3 ? 'text-[#FBF8F0]' : 'text-[#7E7A6E]'}`}>{row.rank}</span>
                <span className="flex items-center gap-2 min-w-0">
                  <TeamBadge name={row.team} logo={row.logo} size="xs" />
                  <span className={`truncate ${isBro ? 'font-cinzel font-bold text-[#FBF8F0]' : 'text-[#C8C4B7]'}`}>{row.team}</span>
                </span>
                <span className="text-center text-[#A6A295]">{row.played}</span>
                <span className="text-center text-[#A6A295] hidden sm:block">{row.wins}</span>
                <span className="text-center text-[#A6A295] hidden sm:block">{row.draws}</span>
                <span className="text-center text-[#A6A295] hidden sm:block">{row.losses}</span>
                <span className={`text-center ${rowGd >= 0 ? 'text-emerald-300/80' : 'text-rose-300/80'}`}>
                  {rowGd > 0 ? `+${rowGd}` : rowGd}
                </span>
                <span className="text-right font-extrabold" style={{ color: isBro ? accent : '#FBF8F0' }}>
                  {row.points}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {gapToLeader !== null && standing?.rank > 1 && (
        <p className="px-5 sm:px-7 mt-2 text-[11px] font-mono text-[#8E8A7D]">
          {gapToLeader === 0 ? 'Рівно за очками з лідером' : `${gapToLeader} оч. до лідера`} · {ordinalUk(standing.rank)} місце
        </p>
      )}

      {/* Recent results */}
      {recent.length > 0 && (
        <div className="px-5 sm:px-7 mt-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#7E7A6E] mb-2">Останні матчі</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {recent.slice(0, 3).map((m, i) => {
              const style = OUTCOME_STYLES[m.outcome] || OUTCOME_STYLES.D;
              return (
                <div
                  key={`${m.opponent}-${i}`}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-2 bg-white/[0.02] border border-white/[0.05]"
                >
                  <TeamBadge name={m.opponent} logo={m.opponentLogo} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] text-[#E0DCD1] truncate">{m.opponent}</div>
                    <div className="font-mono text-[12px] font-bold text-[#FBF8F0]">{m.score}</div>
                  </div>
                  <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold border ${style.chip}`}>
                    {style.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <footer className="mt-auto px-5 sm:px-7 pt-4 pb-5">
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
