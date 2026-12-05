import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Award, Swords, X, Info, CalendarClock, Medal } from 'lucide-react';
import TiltCard from './TiltCard';
import CupCard from './arena/CupCard';
import LeagueCard from './arena/LeagueCard';
import MatchCenter from './arena/MatchCenter';
import { STAGE_LONG, STAGE_SHORT, buildUcflStages, buildVpgStages } from './arena/arenaUtils';

const CUP_POINTS_TABLE = [
  { stage: 'Чемпіон', lowerTier: 200, midTier: 300, highTier: 500, code: 'CHAMPION' },
  { stage: 'Фіналіст', lowerTier: 140, midTier: 200, highTier: 350, code: 'FINAL' },
  { stage: 'Півфінал', lowerTier: 110, midTier: 160, highTier: 275, code: 'SF' },
  { stage: 'Чвертьфінал', lowerTier: 80, midTier: 120, highTier: 200, code: 'QF' },
  { stage: '1/8 фіналу', lowerTier: 60, midTier: 90, highTier: 150, code: 'R016' },
  { stage: '1/16 фіналу', lowerTier: 40, midTier: 65, highTier: 100, code: 'R032' },
  { stage: '1/32 фіналу', lowerTier: 30, midTier: 45, highTier: 75, code: 'R064' },
  { stage: 'Переможець групи', lowerTier: 20, midTier: 30, highTier: 50, code: 'GW' },
  { stage: '2-ге місце в групі', lowerTier: 10, midTier: 20, highTier: 30, code: 'GR' },
];

const ACCENTS = {
  pro: { accent: '#D4AF37', soft: 'rgba(212,175,55,0.16)' },
  sunday: { accent: '#A78BFA', soft: 'rgba(167,139,250,0.16)' },
  ucflCup: { accent: '#60A5FA', soft: 'rgba(96,165,250,0.16)' },
  ucfl: { accent: '#38BDF8' },
  l4: { accent: '#D4AF37' },
};

function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
      <div className="text-left">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase font-cinzel tracking-[0.24em] text-[#D4AF37]">
          <Icon className="w-3.5 h-3.5" />
          {eyebrow}
        </span>
        <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] mt-1">{title}</h3>
      </div>
      {description && <p className="text-xs sm:text-sm text-[#A6A295] max-w-md sm:text-right">{description}</p>}
    </div>
  );
}

function vpgHistory(cup) {
  return (cup?.knockoutMatches || [])
    .filter((m) => m.outcome !== 'SCHEDULED')
    .map((m) => ({
      stage: STAGE_SHORT[m.stageCode] || m.stageCode,
      opponent: m.opponent,
      logo: m.opponentLogo,
      score: m.score,
      outcome: m.outcome,
    }));
}

function vpgNextMatch(cup) {
  const m = (cup?.knockoutMatches || []).find((x) => x.outcome === 'SCHEDULED');
  if (!m) return null;
  return {
    opponent: m.opponent,
    logo: m.opponentLogo,
    iso: m.datetime,
    stageLabel: STAGE_LONG[m.stageCode] || m.stageLabel,
  };
}

export default function Arena({ clubStats }) {
  const [modalOpen, setModalOpen] = useState(false);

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

  const ucfl = useMemo(() => clubStats?.ucfl || {}, [clubStats]);
  const vpg = useMemo(() => clubStats?.vpg || {}, [clubStats]);
  const proSeries = vpg.cups?.proSeriesLT;
  const sundayCup = vpg.cups?.sundayCup;
  const ucflCup = useMemo(() => ucfl.cup || {}, [ucfl]);
  const l4 = vpg.leagues?.leagueFour;

  const cups = useMemo(() => {
    const proStage = proSeries?.knockoutMatches?.find((m) => m.outcome === 'SCHEDULED')?.stageCode;
    const sundayStage = sundayCup?.knockoutMatches?.find((m) => m.outcome === 'SCHEDULED')?.stageCode;
    const sundayGroupResults = (vpg.recentMatches || [])
      .filter((m) => m.competition === 'SuperLeague Series')
      .slice(0, 3)
      .map((m) => ({ stage: 'Гр', opponent: m.opponent, logo: m.opponentLogo, score: m.score, outcome: m.outcome }));

    const ucflPath = (ucflCup.brothersPath || []).map((p) => ({
      stage: STAGE_SHORT[p.stageCode] || p.stageLabel,
      opponent: p.opponent,
      logo: p.opponentLogo,
      score: p.score,
      outcome: p.outcome,
      note: p.outcome === 'BYE' ? 'Автопрохід — сіяні як чинні чемпіони' : null,
    }));

    const projected = ucflCup.projectedOpponent;

    return [
      {
        key: 'pro',
        ...ACCENTS.pro,
        icon: <Trophy className="w-6 h-6" />,
        eyebrow: `VPG Europe • Сезон ${proSeries?.season || 20}`,
        title: 'VPG Pro Series Cup',
        subtitle: 'European Pro Series (Lower Tier) — відбір на LAN-фінал в Амстердамі',
        status: proSeries?.eliminated ? 'Завершили виступ' : proStage ? STAGE_LONG[proStage] : proSeries?.currentStage,
        statusTone: proSeries?.eliminated ? 'out' : 'live',
        stages: buildVpgStages(proSeries),
        nextMatch: vpgNextMatch(proSeries),
        history: vpgHistory(proSeries),
        highlights: [
          { label: 'Cup Points', value: proSeries?.guaranteedCupPoints ?? 0, tone: 'accent' },
          {
            label: 'Група',
            value: proSeries?.groupStanding
              ? `${proSeries.groupStanding.wins}-${proSeries.groupStanding.draws}-${proSeries.groupStanding.losses}`
              : '—',
          },
          { label: 'LAN фонд', value: '$10K' },
        ],
        link: { href: 'https://virtualprogaming.com/tournament/European-Pro-Series-LT', label: 'Сітка на VPG' },
        sourceLabel: 'virtualprogaming.com',
      },
      {
        key: 'sunday',
        ...ACCENTS.sunday,
        icon: <Medal className="w-6 h-6" />,
        eyebrow: `VPG International • Сезон ${sundayCup?.season || 20}`,
        title: 'Sunday League Cup',
        subtitle: 'SuperLeague Series — недільний кубок: груповий етап і плей-оф на виліт',
        status: sundayCup?.eliminated ? 'Завершили виступ' : sundayStage ? STAGE_LONG[sundayStage] : sundayCup?.currentStage,
        statusTone: sundayCup?.eliminated ? 'out' : 'live',
        stages: buildVpgStages(sundayCup),
        nextMatch: vpgNextMatch(sundayCup),
        history: vpgHistory(sundayCup).length ? vpgHistory(sundayCup) : sundayGroupResults,
        highlights: [
          {
            label: 'Місце в групі',
            value: sundayCup?.groupStanding ? `${sundayCup.groupStanding.rank}/${sundayCup.groupStanding.totalTeams}` : '—',
            tone: 'accent',
          },
          {
            label: 'В-Н-П',
            value: sundayCup?.groupStanding
              ? `${sundayCup.groupStanding.wins}-${sundayCup.groupStanding.draws}-${sundayCup.groupStanding.losses}`
              : '—',
          },
          {
            label: 'М’ячі',
            value: sundayCup?.groupStanding ? `${sundayCup.groupStanding.gf}:${sundayCup.groupStanding.ga}` : '—',
          },
        ],
        link: { href: 'https://virtualprogaming.com/tournament/SuperLeague-Series', label: 'Сітка на VPG' },
        sourceLabel: 'virtualprogaming.com',
      },
      {
        key: 'ucflCup',
        ...ACCENTS.ucflCup,
        icon: <span className="text-2xl leading-none">🏆</span>,
        eyebrow: `ucfl.pro • Сезон ${ucflCup.season || ucfl.season || 11}`,
        title: 'Кубок UCFL',
        subtitle: 'Захищаємо титул чемпіонів 10-го сезону — старт з 1/4 фіналу',
        status: ucflCup.eliminated ? 'Завершили виступ' : `Чинні володарі • ${ucflCup.currentStage || 'Чвертьфінал'}`,
        statusTone: ucflCup.eliminated ? 'out' : 'champion',
        stages: buildUcflStages(ucflCup),
        nextMatch: ucflCup.eliminated
          ? null
          : {
              opponent: projected?.name || null,
              logo: projected?.logo || null,
              iso: null,
              projected: Boolean(projected),
              stageLabel: ucflCup.currentStage || 'Чвертьфінал',
              note: projected?.via ? `Дата буде оголошена • за сіткою: ${projected.via}` : 'Дата буде оголошена на ucfl.pro',
            },
        history: ucflPath,
        highlights: [
          { label: 'Титул', value: 'S10 🏆', tone: 'accent' },
          { label: 'Elo UCFL', value: ucfl.clubOverview?.elo ?? '—' },
          { label: 'Сухі матчі', value: ucfl.clubOverview?.cleanSheets ?? '—' },
        ],
        link: { href: 'https://www.ucfl.pro/', label: 'Сітка на ucfl.pro' },
        sourceLabel: 'ucfl.pro',
      },
    ];
  }, [proSeries, sundayCup, ucflCup, ucfl, vpg.recentMatches]);

  const l4Recent = useMemo(
    () => (vpg.recentMatches || []).filter((m) => m.competition === 'League Four'),
    [vpg.recentMatches]
  );

  const currentProCode = proSeries?.knockoutMatches?.find((m) => m.outcome === 'SCHEDULED')?.stageCode;

  return (
    <section id="arena" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050814]">
      <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-[#C5A059]/[0.07] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#6366F1]/[0.06] rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass gold-border text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel mb-4"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Розділ III • Кубки та Ліги</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.14em] uppercase text-[#FBF8F0] mb-5"
          >
            <span className="gold-text-gradient">Арена</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#A6A295]">
            Три кубки та два чемпіонати, у яких Brothers виступає цього сезону. Дані UCFL — з{' '}
            <span className="text-[#D4AF37]">ucfl.pro</span>, турніри VPG — з{' '}
            <span className="text-[#D4AF37]">virtualprogaming.com</span>. Оновлюється автоматично.
          </p>
        </div>

        {/* Trophy Showcase (compact) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <TiltCard
            className="rounded-[26px] dark-glass p-6 sm:p-8 gold-border-glow relative overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.8)]"
            maxTilt={4}
          >
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-b from-[#D4AF37]/20 via-[#C5A059]/5 to-transparent blur-[80px] pointer-events-none" />
            <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl p-1.5 bg-gradient-to-b from-[#C5A059]/50 via-[#101C3D]/60 to-[#050814] border border-[#D4AF37]/50 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
                  <img
                    src="/images/trophy_gold.jpg"
                    alt="Кубок UCFL 10 сезону"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
              <div className="md:col-span-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-semibold uppercase tracking-wider mb-3">
                  <Award className="w-3.5 h-3.5" />
                  <span>Головне досягнення клубу</span>
                </div>
                <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#FBF8F0] leading-tight">
                  Володарі Кубка UCFL
                </h3>
                <p className="font-cormorant text-lg sm:text-xl text-[#F5EEDB] italic mt-2">
                  10 сезон — Українська ліга. Цього сезону захищаємо титул.
                </p>
              </div>
              <div className="md:col-span-3 grid grid-cols-3 md:grid-cols-1 gap-2">
                {[
                  { l: 'Матчів у UCFL', v: ucfl.clubOverview?.matches ?? '—' },
                  { l: 'Win Rate', v: ucfl.clubOverview?.winRate ? `${ucfl.clubOverview.winRate}%` : '—' },
                  { l: 'Голів забито', v: ucfl.clubOverview?.goalsScored ?? '—' },
                ].map((k) => (
                  <div key={k.l} className="rounded-xl px-3 py-2.5 bg-[#050814]/70 border border-[#C5A059]/20 text-center md:text-left">
                    <div className="font-mono text-lg font-extrabold text-[#FBF8F0] leading-none">{k.v}</div>
                    <div className="text-[9px] font-mono uppercase tracking-wider text-[#8E8A7D] mt-1">{k.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Match Center */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <SectionHeading
            icon={CalendarClock}
            eyebrow="Матч-центр"
            title="Найближчі матчі"
            description="Розклад з усіх турнірів в одному місці. Час — київський."
          />
          <MatchCenter clubStats={clubStats} />
        </motion.div>

        {/* Cups */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <SectionHeading
            icon={Trophy}
            eyebrow="Кубкові турніри"
            title="Шлях Brothers у кубках"
            description="Сітка плей-оф, результати раундів і наступний суперник у кожному кубку."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {cups.map((cup, idx) => (
              <motion.div
                key={cup.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <CupCard
                  accent={cup.accent}
                  accentSoft={cup.soft}
                  icon={cup.icon}
                  eyebrow={cup.eyebrow}
                  title={cup.title}
                  subtitle={cup.subtitle}
                  status={cup.status}
                  statusTone={cup.statusTone}
                  stages={cup.stages}
                  nextMatch={cup.nextMatch}
                  history={cup.history}
                  highlights={cup.highlights}
                  link={cup.link}
                  sourceLabel={cup.sourceLabel}
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/35 bg-[#0B132B]/80 text-xs font-cinzel font-semibold tracking-wider text-[#D4AF37] hover:text-[#FBF8F0] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              Як нараховуються Cup Points і призові VPG
            </button>
          </div>
        </motion.div>

        {/* Leagues */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeading
            icon={Swords}
            eyebrow="Регулярні чемпіонати"
            title="Турнірні таблиці"
            description="Поточне становище Brothers у лігах сезону."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <LeagueCard
              accent={ACCENTS.ucfl.accent}
              eyebrow={`ucfl.pro • Сезон ${ucfl.season || 11}`}
              title="Ліга UCFL"
              standing={ucfl.standing}
              table={ucfl.tableTop || []}
              form={ucfl.standing?.form || []}
              recent={ucfl.recentMatches || []}
              link={{ href: 'https://www.ucfl.pro/', label: 'Таблиця на ucfl.pro' }}
              sourceLabel="ucfl.pro"
            />
            <LeagueCard
              accent={ACCENTS.l4.accent}
              eyebrow={`VPG Europe • Сезон ${l4?.season || 20}`}
              title="VPG League Four"
              standing={l4?.standing}
              table={l4?.tableTop || []}
              form={l4?.form || []}
              recent={l4Recent}
              link={{ href: 'https://virtualprogaming.com/league/League-4-PS5/table', label: 'Таблиця на VPG' }}
              sourceLabel="virtualprogaming.com"
            />
          </div>
        </motion.div>
      </div>

      {/* Cup Points & Prize Modal */}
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
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-[0_25px_80px_rgba(0,0,0,0.9)] relative bg-[#070b1a] text-left custom-scrollbar"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Закрити"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#101C3D] hover:bg-[#D4AF37]/20 border border-[#C5A059]/30 text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">VPG Europe • European Pro Series</span>
              <h3 id="prize-modal-title" className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] mt-1 mb-2">
                Cup Points та призові
              </h3>
              <p className="text-sm text-[#A8A497] mb-6">
                Бали за стадії кубків VPG визначають кваліфікацію на LAN-фінал в Амстердамі з призовим фондом $10,000.
              </p>

              <div className="rounded-2xl border border-white/[0.07] overflow-hidden mb-6">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-white/[0.03] text-[#8E8A7D] text-[10px] uppercase">
                      <th className="py-2.5 px-3">Стадія</th>
                      <th className="py-2.5 px-3 text-[#D4AF37]">Lower Tier</th>
                      <th className="py-2.5 px-3">Middle</th>
                      <th className="py-2.5 px-3">Higher</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.05]">
                    {CUP_POINTS_TABLE.map((row) => {
                      const isCurrent = row.code === currentProCode;
                      return (
                        <tr key={row.code} className={isCurrent ? 'bg-emerald-500/10' : ''}>
                          <td className="py-2 px-3 text-[#FBF8F0]">
                            {row.stage}
                            {isCurrent && <span className="ml-2 text-[9px] text-emerald-300">← Brothers зараз</span>}
                          </td>
                          <td className="py-2 px-3 text-[#D4AF37] font-bold">{row.lowerTier}</td>
                          <td className="py-2 px-3 text-[#A6A295]">{row.midTier}</td>
                          <td className="py-2 px-3 text-[#A6A295]">{row.highTier}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { r: 'League Four: 1-ше', p: '$400' },
                  { r: '2-ге місце', p: '$125' },
                  { r: '3-тє місце', p: '$75' },
                  { r: 'Плей-оф', p: '$50' },
                ].map((x) => (
                  <div key={x.r} className="rounded-xl p-3 text-center bg-white/[0.03] border border-white/[0.07]">
                    <div className="font-cinzel text-lg font-bold text-[#FBF8F0]">{x.p}</div>
                    <div className="text-[9px] font-mono uppercase text-[#8E8A7D] mt-0.5">{x.r}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
