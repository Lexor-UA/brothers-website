import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Award,
  Swords,
  Star,
  Sparkles,
  ChevronRight,
  X,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import TiltCard from './TiltCard';
import CountdownTimer from './CountdownTimer';

const CUP_POINTS_TABLE = [
  { stage: 'Champion', lowerTier: '200 pts', midTier: '300 pts', highTier: '500 pts' },
  { stage: 'Runner-up', lowerTier: '140 pts', midTier: '200 pts', highTier: '350 pts' },
  { stage: 'Semi Final (1/2)', lowerTier: '110 pts', midTier: '160 pts', highTier: '275 pts' },
  { stage: 'Quarter Final (1/4)', lowerTier: '80 pts', midTier: '120 pts', highTier: '200 pts' },
  { stage: 'R016 (1/8)', lowerTier: '60 pts', midTier: '90 pts', highTier: '150 pts' },
  { stage: 'R032 (1/16)', lowerTier: '40 pts', midTier: '65 pts', highTier: '100 pts' },
  { stage: 'R064 (1/32)', lowerTier: '30 pts', midTier: '45 pts', highTier: '75 pts' },
  { stage: 'Group Winner', lowerTier: '20 pts', midTier: '30 pts', highTier: '50 pts' },
  { stage: 'Group Runner-up', lowerTier: '10 pts', midTier: '20 pts', highTier: '30 pts' },
];

function formatKyivDate(isoOrStr) {
  if (!isoOrStr) return '';
  try {
    if (isoOrStr.includes('T')) {
      return new Date(isoOrStr).toLocaleString('uk-UA', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Kyiv',
      });
    }
    return isoOrStr.slice(5, 16).replace('-', '.');
  } catch {
    return isoOrStr;
  }
}

export default function Arena({ clubStats }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [referenceNow] = useState(() => Date.now());

  useEffect(() => {
    if (!modalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  const ucflStanding = clubStats?.ucfl?.standing;
  const ucflTable = clubStats?.ucfl?.tableTop || [];
  const ucflRecent = (clubStats?.ucfl?.recentMatches || []).slice(0, 5);
  const ucflOverview = clubStats?.ucfl?.clubOverview || {};
  const ucflCup = clubStats?.ucfl?.cup || {};

  const l4 = clubStats?.vpg?.leagues?.leagueFour;
  const l4Standing = l4?.standing;
  const l4Table = l4?.tableTop || [];

  const superLeague = clubStats?.vpg?.leagues?.superLeague;
  const slGroup = superLeague?.groupStanding;
  const proSeries = clubStats?.vpg?.cups?.proSeriesLT;

  // Compute the nearest upcoming scheduled match across VPG Cups & UCFL
  const nextFixture = useMemo(() => {
    const candidates = [];

    for (const m of proSeries?.knockoutMatches || []) {
      if (m.status === 'scheduled' && m.datetime) {
        const ts = +new Date(m.datetime);
        if (ts > referenceNow) {
          candidates.push({
            ts,
            iso: m.datetime,
            title: `VPG Pro Series (${m.stageLabel}): Brothers vs ${m.opponent}`,
          });
        }
      }
    }

    for (const m of superLeague?.knockoutMatches || []) {
      if (m.status === 'scheduled' && m.datetime) {
        const ts = +new Date(m.datetime);
        if (ts > referenceNow) {
          candidates.push({
            ts,
            iso: m.datetime,
            title: `SuperLeague Плей-оф (${m.stageLabel}): Brothers vs ${m.opponent}`,
          });
        }
      }
    }

    for (const m of clubStats?.ucfl?.upcomingMatches || []) {
      if (m.date) {
        const isoGuess = `${m.date.replace(' ', 'T')}:00+02:00`;
        const ts = +new Date(isoGuess);
        if (ts > referenceNow) {
          candidates.push({
            ts,
            iso: isoGuess,
            title: `${m.competition}: Brothers vs ${m.opponent}`,
          });
        }
      }
    }

    candidates.sort((a, b) => a.ts - b.ts);
    return (
      candidates[0] || {
        iso: '2026-12-08T21:35:00Z',
        title: 'VPG Pro Series (1/4 Фіналу): Brothers vs No Loss eSports',
      }
    );
  }, [proSeries, superLeague, clubStats?.ucfl?.upcomingMatches, referenceNow]);

  return (
    <section id="arena" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050814]">
      {/* Ambient Glows */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass gold-border text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel mb-4"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Розділ III • Тріумфи, Кубки та Ліги</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.14em] uppercase text-[#FBF8F0] mb-5"
          >
            <span className="gold-text-gradient">Зала Слави та Арена</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-8"
          />
        </div>

        {/* Grand Glowing Gold Trophy Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <TiltCard
            className="rounded-3xl dark-glass p-8 sm:p-12 gold-border-glow relative overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.8)]"
            maxTilt={6}
          >
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-b from-[#D4AF37]/20 via-[#C5A059]/5 to-transparent blur-[80px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left: Trophy Visual */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[340px] aspect-square rounded-2xl p-2 bg-gradient-to-b from-[#C5A059]/40 via-[#101C3D]/60 to-[#050814] border border-[#D4AF37]/50 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
                  <div className="w-full h-full rounded-xl overflow-hidden relative bg-[#03060F]">
                    <img
                      src="/images/trophy_gold.jpg"
                      alt="UCFL 10th Season Championship Cup"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover filter brightness-[1.05] contrast-[1.1] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent opacity-60" />

                    <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#050814]/80 border border-[#D4AF37]/50 text-[10px] font-cinzel uppercase tracking-widest text-[#D4AF37]">
                      Офіційний Трофей
                    </div>
                    <div className="absolute bottom-3 inset-x-3 text-center py-1.5 rounded bg-[#050814]/85 border border-[#C5A059]/30 text-xs font-cinzel tracking-wider text-[#FBF8F0]">
                      UCFL CHAMPIONSHIP • SEASON 10
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Trophy Details */}
              <div className="lg:col-span-7 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-4">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>Головне Досягнення Клубу</span>
                </div>

                <h3 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FBF8F0] tracking-wide mb-4 leading-tight">
                  Володарі кубка UCFL
                  <span className="block text-2xl sm:text-3xl text-[#D4AF37] font-medium mt-1">
                    (10 сезон — Українська ліга) 🏆
                  </span>
                </h3>

                <div className="p-4 sm:p-5 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 mb-6">
                  <p className="font-cormorant text-lg sm:text-xl text-[#F5EEDB] italic leading-relaxed">
                    «Золота сторінка в історії клубу Brothers. Пройшовши крізь запеклі стадії плей-оф, команда довела тактичне домінування на українській арені та сьогодні захищає свій титул у новому сезоні.»
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">Турнір</div>
                    <div className="font-cinzel text-sm sm:text-base font-bold text-[#FBF8F0] mt-0.5">
                      UCFL Cup
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">Титул</div>
                    <div className="font-cinzel text-sm sm:text-base font-bold text-[#D4AF37] mt-0.5">
                      Чемпіони S10
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">Elo UCFL</div>
                    <div className="font-mono text-sm sm:text-base font-bold text-[#FBF8F0] mt-0.5">
                      {ucflOverview.elo || 1179}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">Сухі матчі</div>
                    <div className="font-mono text-sm sm:text-base font-bold text-emerald-400 mt-0.5">
                      {ucflOverview.cleanSheets || 22} CS
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* NEW: LIVE CUP ANALYTICS HUB (VPG Pro Series Cups + UCFL Cup) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="text-left">
              <span className="text-xs uppercase font-cinzel tracking-[0.22em] text-[#D4AF37] block">
                Аналітика Кубкових Турнірів (Live Tracker)
              </span>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] mt-1">
                Кубки VPG Pro Series та Кубок UCFL
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#101C3D] border border-[#D4AF37]/40 text-[11px] font-mono text-[#D4AF37]">
              Автоматичне сканування VPG & ucfl.pro
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 1. VPG European Pro Series Cup Tracker */}
            <div className="p-6 sm:p-7 rounded-2xl dark-glass border border-[#D4AF37]/45 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between text-left">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#C5A059]/20">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block">
                      virtualprogaming.com • Tournaments • Сезон {proSeries?.season || 20}
                    </span>
                    <h4 className="font-cinzel text-xl font-bold text-[#FBF8F0] mt-0.5">
                      {proSeries?.name || 'VPG European Pro Series (Lower Tier)'}
                    </h4>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-xs font-bold">
                    {proSeries?.currentStage || 'Чвертьфінал (1/4)'}
                  </div>
                </div>

                {/* Pro Series Summary KPIs */}
                <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
                  <div className="p-2.5 rounded-xl bg-[#050814]/85 border border-[#C5A059]/25">
                    <div className="text-[9px] font-mono uppercase text-[#A6A295]">Груповий етап</div>
                    <div className="font-mono text-sm font-bold text-[#FBF8F0] mt-0.5">
                      {proSeries?.groupStanding
                        ? `${proSeries.groupStanding.wins}В–${proSeries.groupStanding.losses}П (${proSeries.groupStanding.gf}:${proSeries.groupStanding.ga})`
                        : 'Кваліфіковано'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050814]/85 border border-[#D4AF37]/40">
                    <div className="text-[9px] font-mono uppercase text-[#D4AF37]">Набрані бали</div>
                    <div className="font-mono text-sm font-extrabold text-[#D4AF37] mt-0.5">
                      {proSeries?.guaranteedCupPoints || 80} Cup Pts
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050814]/85 border border-[#C5A059]/25">
                    <div className="text-[9px] font-mono uppercase text-[#A6A295]">LAN Фонд</div>
                    <div className="font-mono text-sm font-bold text-emerald-400 mt-0.5">$10,000</div>
                  </div>
                </div>

                {/* Knockout Bracket Matches List */}
                <div className="space-y-2 mb-4">
                  <div className="text-[10px] font-cinzel uppercase tracking-wider text-[#C5A059]">
                    Шлях Brothers у сітці плей-оф Pro Series:
                  </div>
                  {(proSeries?.knockoutMatches || []).map((m) => (
                    <div
                      key={m.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs font-mono ${
                        m.outcome === 'SCHEDULED'
                          ? 'bg-[#101C3D]/80 border-[#D4AF37]/60'
                          : 'bg-[#050814]/80 border-[#C5A059]/20'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] text-[#D4AF37] font-bold mr-2">
                          [{m.stageCode}]
                        </span>
                        <span className="text-[#FBF8F0] font-semibold">
                          Brothers vs {m.opponent}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-[#A6A295]">
                          {formatKyivDate(m.datetime)}
                        </span>
                        {m.outcome === 'SCHEDULED' ? (
                          <span className="px-2 py-0.5 rounded bg-[#D4AF37] text-[#050814] text-[10px] font-bold">
                            СКОРО
                          </span>
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              m.outcome === 'W'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-red-500/20 text-red-300 border border-red-500/40'
                            }`}
                          >
                            {m.score} ({m.outcome})
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="text-[#D4AF37] hover:underline font-cinzel font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Система Cup Points та призові</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="https://virtualprogaming.com/tournament/European-Pro-Series-LT/brackets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#A6A295] hover:text-[#FBF8F0] inline-flex items-center gap-1"
                >
                  <span>Сітка на VPG</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* 2. UCFL Cup Season 11 Tracker */}
            <div className="p-6 sm:p-7 rounded-2xl dark-glass border border-[#C5A059]/35 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between text-left">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#C5A059]/20">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block">
                      ucfl.pro • Національний Кубок • Сезон {ucflCup.season || 11}
                    </span>
                    <h4 className="font-cinzel text-xl font-bold text-[#FBF8F0] mt-0.5">
                      Кубок UCFL (Захист Чемпіонського Титулу)
                    </h4>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#FBF8F0] font-mono text-xs font-bold">
                    🏆 Чинні Володарі
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#050814]/85 border border-[#D4AF37]/35 mb-4">
                  <div className="flex items-center gap-2 text-xs font-cinzel font-bold text-[#D4AF37] mb-1">
                    <Star className="w-4 h-4 text-[#D4AF37]" />
                    <span>Поточна стадія Brothers: {ucflCup.currentStage || 'Чвертьфінал (1/4 Фіналу)'}</span>
                  </div>
                  <p className="text-xs text-[#C8C4B7] leading-relaxed font-light">
                    Як чинний володар трофею 10-го сезону, клуб <strong className="text-[#FBF8F0]">Brothers</strong> отримав сіяний автопрохід стадії 1/8 фіналу на <code className="text-[#D4AF37]">ucfl.pro</code> та розпочинає боротьбу за новий кубок одразу зі стадії <strong className="text-[#D4AF37]">1/4 фіналу</strong>.
                  </p>
                </div>

                {/* UCFL Cup Stages Road */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5 text-center text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                    <div className="text-[9px] text-emerald-300 uppercase">1/8 Фіналу</div>
                    <div className="font-bold text-[#FBF8F0] mt-0.5">Автопрохід ✓</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#101C3D] border border-[#D4AF37]">
                    <div className="text-[9px] text-[#D4AF37] uppercase">1/4 Фіналу</div>
                    <div className="font-bold text-[#FBF8F0] mt-0.5">Скоро старт</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050814]/70 border border-[#C5A059]/20">
                    <div className="text-[9px] text-[#8E8A7D] uppercase">1/2 Фіналу</div>
                    <div className="font-bold text-[#A6A295] mt-0.5">Очікується</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050814]/70 border border-[#C5A059]/20">
                    <div className="text-[9px] text-[#8E8A7D] uppercase">Фінал UCFL</div>
                    <div className="font-bold text-[#D4AF37] mt-0.5">Захист Титулу</div>
                  </div>
                </div>

                {/* Upcoming UCFL Fixtures from ucfl.pro */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-cinzel uppercase tracking-wider text-[#C5A059]">
                    Найближчі офіційні матчі в UCFL (ucfl.pro):
                  </div>
                  {(clubStats?.ucfl?.upcomingMatches || []).slice(0, 3).map((m, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-xl bg-[#050814]/80 border border-[#C5A059]/20 flex items-center justify-between text-xs font-mono"
                    >
                      <span className="text-[#FBF8F0] truncate">Brothers vs {m.opponent}</span>
                      <span className="text-[10px] text-[#D4AF37] shrink-0 ml-2">
                        {formatKyivDate(m.date)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Достовірне джерело: ucfl.pro</span>
                </span>
                <a
                  href="https://www.ucfl.pro/teams/4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#D4AF37] hover:underline inline-flex items-center gap-1"
                >
                  <span>Профіль на ucfl.pro</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Match Countdown Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mx-auto mb-14 p-5 sm:p-6 rounded-2xl dark-glass gold-border-glow shadow-xl"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-xs uppercase tracking-[0.16em] font-cinzel text-[#D4AF37] font-semibold text-center">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Найближчий Офіційний Матч Brothers</span>
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
          </div>
          <CountdownTimer
            targetDate={nextFixture.iso}
            caption={nextFixture.title}
          />
        </motion.div>

        {/* Leagues Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#101C3D] border border-[#C5A059]/30 text-xs text-[#D4AF37] uppercase tracking-wider font-cinzel mb-3">
            <Swords className="w-3.5 h-3.5" />
            <span>Регулярні Чемпіонати</span>
          </div>
          <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-2">
            Поточне Турнірне Становище у Лігах
          </h3>
          <p className="text-sm sm:text-base text-[#C8C4B7] font-light">
            Дані по лізі UCFL оновлюються з <code className="text-[#D4AF37]">ucfl.pro</code>, а міжнародні дивізіони VPG — з платформи <code className="text-[#D4AF37]">virtualprogaming.com</code>.
          </p>
        </div>

        {/* 3 Live League Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: UCFL Season 11 (from ucfl.pro) */}
          <TiltCard
            className="h-full rounded-2xl dark-glass p-7 border border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.2)] dark-glass-hover flex flex-col justify-between relative overflow-hidden text-left"
            maxTilt={8}
          >
            <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#050814] text-[10px] font-cinzel font-bold px-3 py-1 rounded-bl-lg tracking-widest uppercase">
              UCFL.PRO LIVE
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 pr-20">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/30 text-[#C5A059]">
                  Сезон {clubStats?.ucfl?.season || 11}
                </span>
              </div>

              <h4 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                ▪️ Ліга UCFL
              </h4>
              <div className="text-[11px] font-mono text-[#D4AF37] mb-3 uppercase font-semibold">
                🇺🇦 #{ucflStanding?.rank || 2} Місце • {ucflStanding?.points || 38} Очок ({ucflStanding?.played || 15} ігор)
              </div>

              {/* Mini Standings Table from ucfl.pro */}
              <div className="mb-4 p-3 rounded-xl bg-[#050814]/85 border border-[#C5A059]/25">
                <div className="text-[10px] font-mono text-[#A6A295] uppercase mb-2 flex justify-between">
                  <span>Топ таблиці UCFL</span>
                  <span>І • РМ • О</span>
                </div>
                <div className="space-y-1 text-xs font-mono">
                  {ucflTable.slice(0, 5).map((row) => (
                    <div
                      key={row.team}
                      className={`flex items-center justify-between px-2 py-1 rounded ${
                        row.team === 'Brothers'
                          ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#FBF8F0] font-bold'
                          : 'text-[#B8B4A7]'
                      }`}
                    >
                      <span className="truncate">
                        {row.rank}. {row.team}
                      </span>
                      <span className="shrink-0 ml-2">
                        {row.played} • {row.gf}:{row.ga} •{' '}
                        <strong className="text-[#D4AF37]">{row.points}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent UCFL Matches */}
              <div className="space-y-1 mb-4">
                <div className="text-[10px] font-mono text-[#A6A295] uppercase">
                  Останні матчі в UCFL:
                </div>
                {ucflRecent.slice(0, 3).map((m, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-[11px] font-mono px-2.5 py-1 rounded bg-[#050814]/60 border border-[#C5A059]/15"
                  >
                    <span className="text-[#E0DCD1] truncate">vs {m.opponent}</span>
                    <span
                      className={
                        m.outcome === 'W'
                          ? 'text-emerald-400 font-bold'
                          : m.outcome === 'L'
                          ? 'text-red-400 font-bold'
                          : 'text-[#D4AF37]'
                      }
                    >
                      {m.score} ({m.outcome})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
              <span className="text-[#A6A295] font-mono">
                {ucflStanding ? `${ucflStanding.wins}В–${ucflStanding.draws}Н–${ucflStanding.losses}П` : 'Топ-2'}
              </span>
              <a
                href="https://www.ucfl.pro/teams/4"
                target="_blank"
                rel="noopener noreferrer"
                className="font-cinzel font-semibold text-[#D4AF37] hover:underline inline-flex items-center gap-1"
              >
                <span>Таблиця ucfl.pro</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </TiltCard>

          {/* Card 2: VPG Europe League Four */}
          <TiltCard
            className="h-full rounded-2xl dark-glass p-7 gold-border dark-glass-hover flex flex-col justify-between relative overflow-hidden text-left"
            maxTilt={8}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/30 text-[#C5A059]">
                  EU Pro Series • S{l4?.season || 20}
                </span>
                <span className="text-xs text-[#A6A295] font-cinzel">VPG Europe</span>
              </div>

              <h4 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                ▪️ VPG League Four
              </h4>
              <div className="text-[11px] font-mono text-[#D4AF37] mb-3 uppercase font-semibold">
                🌍 #{l4Standing?.rank || 2} Місце • {l4Standing?.points || 75} Очок ({l4Standing?.played || 36} ігор)
              </div>

              {/* Mini Standings Table from VPG */}
              <div className="mb-4 p-3 rounded-xl bg-[#050814]/85 border border-[#C5A059]/25">
                <div className="text-[10px] font-mono text-[#A6A295] uppercase mb-2 flex justify-between">
                  <span>Лідерська група L4</span>
                  <span>І • РМ • О</span>
                </div>
                <div className="space-y-1 text-xs font-mono">
                  {l4Table.slice(0, 5).map((row) => (
                    <div
                      key={row.slug}
                      className={`flex items-center justify-between px-2 py-1 rounded ${
                        row.team === 'Brothers'
                          ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#FBF8F0] font-bold'
                          : 'text-[#B8B4A7]'
                      }`}
                    >
                      <span className="truncate">
                        {row.rank}. {row.team}
                      </span>
                      <span className="shrink-0 ml-2">
                        {row.played} • {row.gf}:{row.ga} •{' '}
                        <strong className="text-[#D4AF37]">{row.points}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full mb-3 py-2 px-3 rounded-xl bg-[#101C3D]/80 hover:bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] hover:text-[#FBF8F0] text-xs font-cinzel font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Призовий фонд ($650) & LAN ($10K)</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            </div>

            <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
              <span className="text-[#A6A295] font-mono">
                {l4Standing ? `${l4Standing.wins}В–${l4Standing.draws}Н–${l4Standing.losses}П` : 'Боротьба за титул'}
              </span>
              <a
                href="https://virtualprogaming.com/league/League-4-PS5/table"
                target="_blank"
                rel="noopener noreferrer"
                className="font-cinzel font-semibold text-[#D4AF37] hover:underline inline-flex items-center gap-1"
              >
                <span>VPG Таблиця</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </TiltCard>

          {/* Card 3: VPG SuperLeague Series */}
          <TiltCard
            className="h-full rounded-2xl dark-glass p-7 gold-border dark-glass-hover flex flex-col justify-between relative overflow-hidden text-left"
            maxTilt={8}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/30 text-[#C5A059]">
                  {slGroup?.totalTeams || 60} Клубів • Tier 1
                </span>
                <span className="text-xs text-[#A6A295] font-cinzel">VPG International</span>
              </div>

              <h4 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                ▪️ SuperLeague Series
              </h4>
              <div className="text-[11px] font-mono text-[#D4AF37] mb-3 uppercase font-semibold">
                🦁 #{slGroup?.rank || 7} Місце в групі • Плей-оф {superLeague?.currentStage || 'R032'}
              </div>

              <p className="text-xs sm:text-sm text-[#B8B4A7] font-light leading-relaxed mb-4">
                Міжнародна недільна суперліга VPG. Brothers впевнено пройшов 15 турів регулярного етапу ({slGroup?.wins || 11} перемог, різниця м’ячів {slGroup ? `${slGroup.gf}:${slGroup.ga}` : '43:16'}) та вийшов у сітку плей-оф на виліт.
              </p>

              <div className="p-3 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 space-y-2 mb-4 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-[#8E8A7D]">Регулярний етап:</span>
                  <span className="text-[#FBF8F0] font-bold">
                    {slGroup ? `${slGroup.wins}В–${slGroup.draws}Н–${slGroup.losses}П (${slGroup.points} оч.)` : '35 очок'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8E8A7D]">Поточна стадія:</span>
                  <span className="text-emerald-400 font-bold">
                    {superLeague?.currentStage || '1/16 Фіналу (R032)'}
                  </span>
                </div>
                {superLeague?.knockoutMatches?.[0] && (
                  <div className="pt-2 border-t border-[#C5A059]/15 flex items-center justify-between text-[11px]">
                    <span className="text-[#D4AF37] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>vs {superLeague.knockoutMatches[0].opponent}</span>
                    </span>
                    <span className="text-[#FBF8F0]">
                      {formatKyivDate(superLeague.knockoutMatches[0].datetime)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
              <span className="text-[#A6A295] font-mono">Плей-оф R032</span>
              <a
                href="https://virtualprogaming.com/tournament/SuperLeague-Series/brackets"
                target="_blank"
                rel="noopener noreferrer"
                className="font-cinzel font-semibold text-[#D4AF37] hover:underline inline-flex items-center gap-1"
              >
                <span>Сітка SuperLeague</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Prize Pool & Cup Points Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="prize-modal-title"
            className="fixed inset-0 z-50 bg-[#050814]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl dark-glass p-6 sm:p-8 gold-border-glow shadow-[0_25px_80px_rgba(0,0,0,0.9)] relative bg-[#070b1a]/95 text-left custom-scrollbar"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Закрити вікно призових"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#101C3D] hover:bg-[#D4AF37]/20 border border-[#C5A059]/30 text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/40 text-[#D4AF37]">
                  EU Pro Series • Lower Tier
                </span>
                <span className="text-xs text-[#A6A295] font-cinzel">VPG Europe</span>
              </div>
              <h3
                id="prize-modal-title"
                className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-1"
              >
                VPG League Four & European Pro Series
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A497] font-light mb-6">
                Офіційна структура призових фондів, кубкових балів (Brothers вже у 1/4 фіналу — 80 балів гарантовано) та кваліфікації на LAN $10,000.
              </p>

              <div className="space-y-6">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#050814]/90 border border-[#D4AF37]/30">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-cinzel text-lg font-bold text-[#FBF8F0] flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-[#D4AF37]" />
                      <span>League Four Prize Pool</span>
                    </h4>
                    <span className="font-mono text-base sm:text-lg font-bold text-emerald-400">
                      $650
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { rank: '1ST PLACE', prize: '$400', highlight: true },
                      { rank: '2ND PLACE', prize: '$125', highlight: false },
                      { rank: '3RD PLACE', prize: '$75', highlight: false },
                      { rank: 'PLAYOFF WINNER', prize: '$50', highlight: false },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border text-center ${
                          item.highlight
                            ? 'bg-gradient-to-b from-[#D4AF37]/20 to-[#101C3D] border-[#D4AF37]'
                            : 'bg-[#101C3D]/60 border-[#C5A059]/20'
                        }`}
                      >
                        <div className="text-[10px] uppercase font-cinzel text-[#A6A295]">
                          {item.rank}
                        </div>
                        <div className="font-cinzel text-xl font-bold text-[#FBF8F0] mt-1">
                          {item.prize}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#050814]/90 border border-[#C5A059]/25">
                  <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <h4 className="font-cinzel text-base font-bold text-[#FBF8F0]">
                      EU Pro Series Cup Points
                    </h4>
                    <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono">
                      Поточна стадія Brothers: {proSeries?.currentStage || '1/4'} ({proSeries?.guaranteedCupPoints || 80} pts)
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="border-b border-[#C5A059]/20 text-[#A6A295] text-[10px] uppercase font-cinzel">
                          <th className="py-2 px-3">Стадія (Stage)</th>
                          <th className="py-2 px-3 text-[#D4AF37] font-bold bg-[#D4AF37]/10 rounded-t">
                            Lower Tier (L4)
                          </th>
                          <th className="py-2 px-3 text-[#A6A295]">Middle Tier</th>
                          <th className="py-2 px-3 text-[#A6A295]">Higher Tier</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#C5A059]/10">
                        {CUP_POINTS_TABLE.map((row, rIdx) => {
                          const isCurrent = row.stage.includes('1/4');
                          return (
                            <tr
                              key={rIdx}
                              className={
                                isCurrent
                                  ? 'bg-emerald-500/10 font-bold'
                                  : rIdx === 0
                                  ? 'bg-[#D4AF37]/5 font-bold'
                                  : 'hover:bg-[#101C3D]/30'
                              }
                            >
                              <td className="py-2 px-3 text-[#FBF8F0] font-cinzel text-xs flex items-center gap-1.5">
                                {isCurrent && (
                                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                )}
                                {row.stage}
                              </td>
                              <td className="py-2 px-3 text-[#D4AF37] font-bold bg-[#D4AF37]/10">
                                {row.lowerTier}
                              </td>
                              <td className="py-2 px-3 text-[#A6A295]">{row.midTier}</td>
                              <td className="py-2 px-3 text-[#A6A295]">{row.highTier}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs font-mono text-[#A6A295]">
                <span>EA SPORTS FC 27 • Virtual Pro Gaming</span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#F2C94C] text-[#050814] font-cinzel font-bold text-xs tracking-wider transition-colors cursor-pointer"
                >
                  Закрити
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
