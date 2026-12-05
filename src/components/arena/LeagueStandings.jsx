import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Trophy, Calendar, Flame } from 'lucide-react';
import TeamBadge from './TeamBadge';
import { OUTCOME_STYLES, formatKyiv, ucflDateToIso } from './arenaUtils';

function FormPills({ form = [] }) {
  if (!form.length) return null;
  return (
    <div className="flex items-center gap-1" title="Останні 5 матчів">
      {form.slice(0, 5).map((ch, i) => {
        const s = OUTCOME_STYLES[ch] || OUTCOME_STYLES.D;
        return (
          <span
            key={i}
            className={`w-5 h-5 rounded-md border text-[10px] font-mono font-bold flex items-center justify-center ${s.chip}`}
          >
            {s.label}
          </span>
        );
      })}
    </div>
  );
}

function WdlBar({ wins = 0, draws = 0, losses = 0 }) {
  const total = Math.max(1, wins + draws + losses);
  const wPct = (wins / total) * 100;
  const dPct = (draws / total) * 100;
  const lPct = (losses / total) * 100;
  return (
    <div>
      <div className="h-1.5 rounded-full overflow-hidden flex bg-white/[0.06] gap-[2px]">
        {wins > 0 && <div style={{ width: `${wPct}%` }} className="bg-emerald-400 rounded-l-full" />}
        {draws > 0 && <div style={{ width: `${dPct}%` }} className="bg-amber-300/80" />}
        {losses > 0 && <div style={{ width: `${lPct}%` }} className="bg-rose-400/80 rounded-r-full" />}
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[#A6A295]">
        <span>
          <strong className="text-emerald-300">{wins}</strong>В · <strong className="text-amber-200">{draws}</strong>Н ·{' '}
          <strong className="text-rose-300">{losses}</strong>П
        </span>
        <span>{Math.round((wins / total) * 100)}% перемог</span>
      </div>
    </div>
  );
}

function StandingsTable({ rows = [] }) {
  return (
    <div className="rounded-2xl bg-[#050814]/85 border border-white/[0.07] overflow-hidden">
      <div className="grid grid-cols-[24px_1fr_32px_48px_36px] items-center px-3.5 py-2 text-[10px] font-mono uppercase tracking-wider text-[#7E7A6E] border-b border-white/[0.06] bg-white/[0.02]">
        <span>#</span>
        <span>Клуб</span>
        <span className="text-center">І</span>
        <span className="text-center">Мʼячі</span>
        <span className="text-right text-[#C5A059]">Очк</span>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {rows.slice(0, 6).map((row) => {
          const isMe = row.team?.toLowerCase() === 'brothers';
          return (
            <div
              key={`${row.rank}-${row.team}`}
              className={`grid grid-cols-[24px_1fr_32px_48px_36px] items-center px-3.5 py-2 text-xs transition-colors ${
                isMe
                  ? 'bg-gradient-to-r from-[#D4AF37]/22 via-[#D4AF37]/10 to-transparent text-[#FBF8F0] font-semibold relative'
                  : 'text-[#C4C0B3] hover:bg-white/[0.02]'
              }`}
            >
              <span
                className={`font-mono text-[11px] ${
                  row.rank === 1
                    ? 'text-[#FFE27D] font-bold'
                    : isMe
                    ? 'text-[#D4AF37] font-bold'
                    : 'text-[#7E7A6E]'
                }`}
              >
                {row.rank}
              </span>
              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                <TeamBadge name={row.team} logo={row.logo} size="xs" highlight={isMe} />
                <span className={`truncate ${isMe ? 'font-cinzel tracking-wide text-[#FBF8F0]' : ''}`}>
                  {row.team}
                </span>
              </div>
              <span className="text-center font-mono text-[11px] text-[#9E9A8E]">{row.played}</span>
              <span className="text-center font-mono text-[11px] text-[#9E9A8E]">
                {row.gf}:{row.ga}
              </span>
              <span
                className={`text-right font-mono font-bold ${
                  isMe ? 'text-[#FFE27D] text-sm' : 'text-[#EAE6DF]'
                }`}
              >
                {row.points}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LeaguePanel({
  eyebrow,
  sourceHost,
  sourceUrl,
  title,
  seasonLabel,
  standing,
  leader,
  rows,
  form,
  recent,
  nextMatch,
  onOpenPrizes,
}) {
  const rank = standing?.rank ?? 2;
  const points = standing?.points ?? 0;
  const played = standing?.played ?? 0;
  const gd = standing ? standing.gf - standing.ga : 0;
  const gapToFirst = leader && rank > 1 ? leader.points - points : 0;
  const gamesInHand = leader && leader.played > played ? leader.played - played : 0;

  let gapNote = 'Лідери чемпіонату';
  if (rank > 1 && leader) {
    gapNote = `−${gapToFirst} ${gapToFirst === 1 ? 'очко' : gapToFirst < 5 ? 'очки' : 'очок'} до 1-го місця`;
    if (gamesInHand > 0) gapNote += ` · ${gamesInHand} гра в запасі`;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-3xl bg-gradient-to-b from-[#0D1631]/90 via-[#080E22]/95 to-[#050814] border border-[#C5A059]/35 hover:border-[#D4AF37]/65 transition-colors p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)] flex flex-col justify-between overflow-hidden text-left"
    >
      {/* Subtle watermark rank */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-4 right-4 font-cinzel font-black text-[110px] leading-none text-[#D4AF37]/[0.055]"
      >
        #{rank}
      </span>
      <div className="absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

      <div className="relative space-y-5">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#050814]/90 border border-[#C5A059]/35 text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              {seasonLabel}
            </span>
            <span className="text-[11px] font-cinzel tracking-wider uppercase text-[#A6A295]">
              {eyebrow}
            </span>
          </div>
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[10px] font-mono text-emerald-300 hover:border-emerald-300 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{sourceHost}</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Title + Big KPI strip */}
        <div>
          <h4 className="font-cinzel text-2xl sm:text-[26px] font-bold text-[#FBF8F0] tracking-wide">
            {title}
          </h4>

          <div className="mt-3 p-4 rounded-2xl bg-[#050814]/80 border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFE27D] via-[#D4AF37] to-[#8C6527] text-[#050814] font-cinzel font-black text-xl flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                #{rank}
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-extrabold text-[#FBF8F0]">{points}</span>
                  <span className="text-xs font-mono uppercase text-[#C5A059]">очок</span>
                  <span className="text-xs font-mono text-[#7E7A6E]">· {played} турів</span>
                </div>
                <div className="text-[11px] text-[#D4AF37] flex items-center gap-1 mt-0.5">
                  <Flame className="w-3 h-3 shrink-0" />
                  <span>{gapNote}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 ml-auto">
              <FormPills form={form} />
              <span className="text-[10px] font-mono text-[#8E8A7D]">
                Різниця мʼячів:{' '}
                <strong className="text-emerald-300">{gd >= 0 ? `+${gd}` : gd}</strong> (
                {standing?.gf ?? 0}:{standing?.ga ?? 0})
              </span>
            </div>
          </div>
        </div>

        {/* W / D / L distribution */}
        {standing && <WdlBar wins={standing.wins} draws={standing.draws} losses={standing.losses} />}

        {/* Standings table */}
        <StandingsTable rows={rows} />

        {/* Recent results */}
        {recent?.length > 0 && (
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#8E8A7D] mb-2">
              Останні матчі Brothers
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {recent.slice(0, 3).map((m, i) => {
                const st = OUTCOME_STYLES[m.outcome] || OUTCOME_STYLES.D;
                return (
                  <div
                    key={i}
                    className="px-2.5 py-2 rounded-xl bg-[#050814]/75 border border-white/[0.06] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <TeamBadge name={m.opponent} logo={m.opponentLogo} size="xs" />
                      <span className="text-[11px] text-[#E0DCD1] truncate">{m.opponent}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold shrink-0 ${st.chip}`}>
                      {m.score}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Next match or Prize pool button */}
      <div className="relative mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
        {nextMatch ? (
          <div className="flex items-center gap-2 text-xs font-mono min-w-0">
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="text-[#8E8A7D]">Далі:</span>
            <span className="text-[#FBF8F0] font-semibold truncate">vs {nextMatch.opponent}</span>
            <span className="text-[#D4AF37] shrink-0">· {nextMatch.when}</span>
          </div>
        ) : (
          <span className="text-xs font-mono text-[#8E8A7D]">Таблиця оновлюється автоматично</span>
        )}

        {onOpenPrizes ? (
          <button
            type="button"
            onClick={onOpenPrizes}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/45 text-[11px] font-cinzel font-bold text-[#FFE27D] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Призові $650 & LAN $10K</span>
          </button>
        ) : (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-xs font-cinzel font-semibold text-[#D4AF37] hover:text-[#FFE27D] transition-colors"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Повна таблиця</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function LeagueStandings({ clubStats, onOpenPrizes }) {
  const ucfl = clubStats?.ucfl;
  const ucflStanding = ucfl?.standing;
  const ucflRows = ucfl?.tableTop || [];
  const ucflNext = ucfl?.upcomingMatches?.[0];

  const l4 = clubStats?.vpg?.leagues?.leagueFour;
  const l4Standing = l4?.standing;
  const l4Rows = l4?.tableTop || [];
  const l4Recent = (clubStats?.vpg?.recentMatches || []).filter((m) => m.competition === 'League Four');

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 text-left">
        <div>
          <span className="text-xs uppercase font-cinzel tracking-[0.24em] text-[#D4AF37] block">
            Регулярні Чемпіонати · 2 Дивізіони
          </span>
          <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] mt-1">
            Турнірне Становище у Лігах
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#9E9A8E] max-w-md font-light">
          Національний чемпіонат сканується з <code className="text-[#D4AF37]">ucfl.pro</code>, європейський дивізіон — з{' '}
          <code className="text-[#D4AF37]">virtualprogaming.com</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <LeaguePanel
          eyebrow="Україна · Вища ліга"
          sourceHost="ucfl.pro"
          sourceUrl="https://www.ucfl.pro/"
          title="Ліга UCFL"
          seasonLabel={`Сезон ${ucfl?.season || 11}`}
          standing={ucflStanding}
          leader={ucflRows[0]}
          rows={ucflRows}
          form={ucflStanding?.form || []}
          recent={ucfl?.recentMatches || []}
          nextMatch={
            ucflNext
              ? {
                  opponent: ucflNext.opponent,
                  when: formatKyiv(ucflDateToIso(ucflNext.date)),
                }
              : null
          }
        />

        <LeaguePanel
          eyebrow="VPG Europe · Cross-Play"
          sourceHost="virtualprogaming.com"
          sourceUrl="https://virtualprogaming.com/league/League-4-PS5/table"
          title="VPG League Four"
          seasonLabel={`Сезон ${l4?.season || 20}`}
          standing={l4Standing}
          leader={l4Rows[0]}
          rows={l4Rows}
          form={l4?.form || []}
          recent={l4Recent}
          onOpenPrizes={onOpenPrizes}
        />
      </div>
    </div>
  );
}
