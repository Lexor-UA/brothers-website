import React, { useMemo } from 'react';
import TeamBadge from './TeamBadge';
import { STAGE_LONG, formatKyiv, formatWeekday, timeUntil, ucflDateToIso, useNow } from './arenaUtils';

const COMP_STYLES = {
  pro: { label: 'VPG Pro Series Cup', color: '#D4AF37' },
  sunday: { label: 'Sunday League Cup', color: '#A78BFA' },
  ucfl: { label: 'Ліга UCFL', color: '#38BDF8' },
  l4: { label: 'VPG League Four', color: '#E9DAA9' },
};

function collectFixtures(clubStats) {
  const list = [];
  const pro = clubStats?.vpg?.cups?.proSeriesLT;
  const sunday = clubStats?.vpg?.cups?.sundayCup;

  for (const m of pro?.knockoutMatches || []) {
    if (m.outcome === 'SCHEDULED' && m.datetime) {
      list.push({ comp: 'pro', stage: STAGE_LONG[m.stageCode], opponent: m.opponent, logo: m.opponentLogo, iso: m.datetime });
    }
  }
  for (const m of sunday?.knockoutMatches || []) {
    if (m.outcome === 'SCHEDULED' && m.datetime) {
      list.push({ comp: 'sunday', stage: STAGE_LONG[m.stageCode], opponent: m.opponent, logo: m.opponentLogo, iso: m.datetime });
    }
  }
  for (const m of clubStats?.ucfl?.upcomingMatches || []) {
    const iso = ucflDateToIso(m.date);
    if (iso) {
      const round = (m.competition || '').match(/Round\s+(\d+)/i)?.[1];
      list.push({ comp: 'ucfl', stage: round ? `Тур ${round}` : 'Сезон 11', opponent: m.opponent, logo: m.opponentLogo, iso });
    }
  }
  return list;
}

export default function MatchCenter({ clubStats }) {
  const now = useNow(30000);
  const fixtures = useMemo(() => collectFixtures(clubStats), [clubStats]);
  const upcoming = useMemo(
    () =>
      fixtures
        .filter((f) => new Date(f.iso).getTime() > now - 2 * 3600000)
        .sort((a, b) => new Date(a.iso) - new Date(b.iso))
        .slice(0, 4),
    [fixtures, now]
  );

  if (upcoming.length === 0) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-[#0B1228]/60 p-6 text-center text-sm text-[#A6A295]">
        Розклад наступних матчів з’явиться після оновлення даних турнірів.
      </div>
    );
  }

  const [featured, ...rest] = upcoming;
  const featuredStyle = COMP_STYLES[featured.comp];
  const cd = timeUntil(featured.iso, now);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      {/* Featured fixture */}
      <div
        className="lg:col-span-3 relative rounded-[22px] overflow-hidden border border-white/[0.08] bg-gradient-to-br from-[#101A3A] via-[#0A1026] to-[#060A18] p-5 sm:p-7"
      >
        <div
          className="absolute -right-20 -top-20 w-72 h-72 rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{ background: `radial-gradient(closest-side, ${featuredStyle.color}55, transparent)` }}
        />
        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border"
            style={{ color: featuredStyle.color, borderColor: `${featuredStyle.color}55`, background: `${featuredStyle.color}14` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: featuredStyle.color }} />
            {featuredStyle.label} · {featured.stage}
          </span>
          <span className="text-[11px] font-mono text-[#A6A295]">
            <span className="capitalize">{formatWeekday(featured.iso)}</span>, {formatKyiv(featured.iso)}
          </span>
        </div>

        <div className="relative mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="flex flex-col items-center gap-2 text-center">
            <TeamBadge name="Brothers" size="xl" />
            <span className="font-cinzel text-sm sm:text-base font-bold text-[#FBF8F0]">Brothers</span>
          </div>
          <div className="flex flex-col items-center">
            {cd && !cd.live ? (
              <div className="flex items-end gap-1.5 sm:gap-2">
                {[
                  { v: cd.days, l: 'дн' },
                  { v: cd.hours, l: 'год' },
                  { v: cd.minutes, l: 'хв' },
                ].map((u) => (
                  <div key={u.l} className="flex flex-col items-center">
                    <span className="font-cinzel text-2xl sm:text-4xl font-black text-[#FBF8F0] tabular-nums leading-none">
                      {String(u.v).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-mono uppercase text-[#7E7A6E] mt-1">{u.l}</span>
                  </div>
                ))}
              </div>
            ) : (
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 text-xs font-mono font-bold">
                МАТЧ ТРИВАЄ
              </span>
            )}
            <span className="mt-2 font-cinzel text-xs text-[#6F6B60] tracking-[0.3em]">VS</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <TeamBadge name={featured.opponent} logo={featured.logo} size="xl" />
            <span className="font-cinzel text-sm sm:text-base font-bold text-[#FBF8F0] truncate max-w-[140px]">{featured.opponent}</span>
          </div>
        </div>
      </div>

      {/* Upcoming list */}
      <div className="lg:col-span-2 flex flex-col gap-3">
        {rest.map((f, i) => {
          const s = COMP_STYLES[f.comp];
          return (
            <div
              key={`${f.comp}-${f.opponent}-${i}`}
              className="flex-1 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#0A1026]/80 px-4 py-3"
            >
              <div className="flex flex-col items-center justify-center w-12 shrink-0 text-center">
                <span className="font-cinzel text-lg font-bold text-[#FBF8F0] leading-none">
                  {new Date(f.iso).toLocaleDateString('uk-UA', { day: '2-digit', timeZone: 'Europe/Kyiv' })}
                </span>
                <span className="text-[9px] font-mono uppercase text-[#7E7A6E] mt-0.5">
                  {new Date(f.iso).toLocaleDateString('uk-UA', { month: 'short', timeZone: 'Europe/Kyiv' })}
                </span>
              </div>
              <div className="w-px self-stretch bg-white/[0.06]" />
              <TeamBadge name={f.opponent} logo={f.logo} size="md" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-mono uppercase tracking-wider truncate" style={{ color: s.color }}>
                  {s.label} · {f.stage}
                </div>
                <div className="font-cinzel text-sm font-bold text-[#FBF8F0] truncate">vs {f.opponent}</div>
              </div>
              <span className="text-[11px] font-mono text-[#A6A295] shrink-0">
                {new Date(f.iso).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Kyiv' })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
