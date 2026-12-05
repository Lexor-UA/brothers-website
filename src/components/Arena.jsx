import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Award, Shield, Swords, Star, Sparkles, ChevronRight, X } from 'lucide-react';
import TiltCard from './TiltCard';
import CountdownTimer from './CountdownTimer';

export default function Arena() {
  const [selectedLeague, setSelectedLeague] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedLeague(null);
    };
    if (selectedLeague) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedLeague]);

  const leagues = [
    {
      name: 'Super League Sundays: Div D',
      tier: '128 Teams • Tier 1',
      platform: 'VPG International',
      tagline: '🦁 128 Teams • Every Sunday Matters',
      description: 'Престижний міжнародний турнір на 128 клубів (8 дивізіонів по 16 команд). 15 турів регулярного чемпіонату щонеділі, топ-8 дивізіону кваліфікуються в плей-оф R064 (Single Elimination) у боротьбі за кубок та очки на LAN-турнір.',
      status: 'Офіційно затверджено',
      statusColor: 'text-[#D4AF37]',
      accent: 'border-[#D4AF37]/50',
      matches: '15 турів (щонеділі)',
      teams: '16 клубів (з 128)',
      playoff: 'Топ-8 в R064 (Pot 1 / Pot 2)',
      extra: 'LAN Points & Grand Final',
    },
    {
      name: 'UCFL',
      tier: 'Українська Ліга',
      platform: 'VPG Ukraine',
      tagline: '🏆 Володарі Кубка 10-го Сезону',
      description: 'Головна національна арена України, де Brothers захищає свій статус тріумфаторів та діючих володарів золотого трофею.',
      status: 'Діючі Володарі Кубка',
      statusColor: 'text-[#FBF8F0]',
      accent: 'border-[#D4AF37]',
      featured: true,
      matches: 'Захист титулу',
      teams: 'Топ-еліта України',
      playoff: 'Золотий Кубок UCFL',
      extra: 'Official Trophy Holders',
    },
    {
      name: 'VPG Europe: League Four',
      tier: 'EU Pro Series • Lower Tier',
      platform: 'VPG Europe',
      tagline: '🏆 League Prize: $650 • LAN: $10,000',
      description: 'Офіційний європейський дивізіон у системі European Pro Series (Lower Tier). Боротьба за призовий фонд ліги ($400 за 1-е місце), рейтингові Cup Points (до 200 очок за чемпіонство) та путівку на Grand LAN із фондом $10,000.',
      status: 'Офіційно затверджено',
      statusColor: 'text-[#D4AF37]',
      accent: 'border-[#D4AF37]/50',
      matches: '1-е: $400 • 2-е: $125',
      teams: '3-є: $75 • Playoff: $50',
      playoff: 'Cup: 1st $150 • 2nd $50',
      extra: 'До 200 Cup Points',
      prizes: [
        { place: '1-е місце', award: '$400', color: 'text-[#D4AF37]' },
        { place: '2-е місце', award: '$125', color: 'text-[#FBF8F0]' },
        { place: '3-є місце', award: '$75', color: 'text-[#C5A059]' },
        { place: 'Плей-оф', award: '$50', color: 'text-emerald-400' },
      ],
      hasModal: true,
      modalDetails: {
        leaguePrize: {
          title: 'League Four Prize Pool',
          badge: 'EA Sports FC27 • Virtual Pro Gaming',
          total: '$650',
          items: [
            { rank: '1ST PLACE', prize: '$400', highlight: true },
            { rank: '2ND PLACE', prize: '$125', highlight: false },
            { rank: '3RD PLACE', prize: '$75', highlight: false },
            { rank: 'PLAYOFF WINNER', prize: '$50', highlight: false },
          ],
        },
        cupPrize: {
          title: 'Lower Tier Cup Prize Pool',
          subtitle: 'League Four • League Five • League Six',
          items: [
            { rank: '1ST PLACE', prize: '$150' },
            { rank: '2ND PLACE', prize: '$50' },
          ],
        },
        cupPoints: [
          { stage: 'Champion', lowerTier: '200 pts', midTier: '300 pts', highTier: '500 pts' },
          { stage: 'Runner-up', lowerTier: '140 pts', midTier: '200 pts', highTier: '350 pts' },
          { stage: 'Semi Final', lowerTier: '110 pts', midTier: '160 pts', highTier: '275 pts' },
          { stage: 'Quarter Final', lowerTier: '80 pts', midTier: '120 pts', highTier: '200 pts' },
          { stage: 'R016', lowerTier: '60 pts', midTier: '90 pts', highTier: '150 pts' },
          { stage: 'R032', lowerTier: '40 pts', midTier: '65 pts', highTier: '100 pts' },
          { stage: 'R064', lowerTier: '30 pts', midTier: '45 pts', highTier: '75 pts' },
          { stage: 'Group Winner', lowerTier: '20 pts', midTier: '30 pts', highTier: '50 pts' },
          { stage: 'Group Runner-up', lowerTier: '10 pts', midTier: '20 pts', highTier: '30 pts' },
        ],
        lanPool: {
          title: 'EU Pro Series LAN Prize Pool',
          total: '$10,000',
          lowerTier: '1st $150 • 2nd $50',
          note: 'Рейтингові Cup Points визначають кваліфікацію та посів на фінальний LAN-турнір!',
        },
      },
    },
  ];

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
            <span>Розділ III • Тріумфи та Змагання</span>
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

        {/* Grand Glowing Gold Trophy Showcase with 3D Tilt */}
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
            {/* Ambient Spotlight */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-b from-[#D4AF37]/20 via-[#C5A059]/5 to-transparent blur-[80px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left: Trophy Visual in Museum Display */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[340px] aspect-square rounded-2xl p-2 bg-gradient-to-b from-[#C5A059]/40 via-[#101C3D]/60 to-[#050814] border border-[#D4AF37]/50 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
                  <div className="w-full h-full rounded-xl overflow-hidden relative bg-[#03060F]">
                    <img
                      src="/images/trophy_gold.jpg"
                      alt="UCFL 10th Season Championship Cup"
                      className="w-full h-full object-cover filter brightness-[1.05] contrast-[1.1] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent opacity-60" />

                    {/* Corner Gold Embellishments */}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#050814]/80 border border-[#D4AF37]/50 text-[10px] font-cinzel uppercase tracking-widest text-[#D4AF37]">
                      Офіційний Трофей
                    </div>
                    <div className="absolute bottom-3 inset-x-3 text-center py-1.5 rounded bg-[#050814]/85 border border-[#C5A059]/30 text-xs font-cinzel tracking-wider text-[#FBF8F0]">
                      UCFL CHAMPIONSHIP • SEASON 10
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Trophy Details & Story */}
              <div className="lg:col-span-7 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-4">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>Головне Досягнення Клубу</span>
                </div>

                {/* Exact User Text for Trophy */}
                <h3 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FBF8F0] tracking-wide mb-4 leading-tight">
                  Володарі кубка UCFL
                  <span className="block text-2xl sm:text-3xl text-[#D4AF37] font-medium mt-1">
                    (10 сезон — Українська ліга) 🏆
                  </span>
                </h3>

                <div className="p-4 sm:p-5 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 mb-6">
                  <p className="font-cormorant text-lg sm:text-xl text-[#F5EEDB] italic leading-relaxed">
                    «Золота сторінка в історії синдикату Brothers. Пройшовши крізь запеклі стадії плей-оф, команда довела абсолютне тактичне домінування на українській арені.»
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">
                      Турнір
                    </div>
                    <div className="font-cinzel text-base font-bold text-[#FBF8F0] mt-0.5">
                      UCFL Cup
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">
                      Сезон
                    </div>
                    <div className="font-cinzel text-base font-bold text-[#D4AF37] mt-0.5">
                      10 Сезон
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-[#101C3D]/50 border border-[#C5A059]/20">
                    <div className="text-[10px] uppercase tracking-widest text-[#A6A295]">
                      Титул
                    </div>
                    <div className="font-cinzel text-base font-bold text-[#FBF8F0] mt-0.5">
                      Переможці
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Future Trophies Shelf (In Pursuit) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16"
        >
          <div className="p-6 rounded-2xl dark-glass border border-[#C5A059]/25 flex items-center gap-5">
            <div className="w-16 h-16 rounded-xl bg-[#101C3D] border border-[#C5A059]/40 flex items-center justify-center flex-shrink-0">
              <Shield className="w-8 h-8 text-[#C5A059]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-wider text-[#D4AF37]">
                <span>Сезон 2025/2026</span>
                <span>• В процесі</span>
              </div>
              <h4 className="font-cinzel text-lg font-bold text-[#FBF8F0] mt-0.5">
                Super League Sundays Trophy
              </h4>
              <p className="text-xs text-[#A8A497] mt-1 font-light">
                Битва серед 128 клубів, вихід у плей-оф R064 та боротьба за очки на LAN-турнір.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl dark-glass border border-[#C5A059]/25 flex items-center gap-5">
            <div className="w-16 h-16 rounded-xl bg-[#101C3D] border border-[#C5A059]/40 flex items-center justify-center flex-shrink-0">
              <Star className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-wider text-[#D4AF37]">
                <span>EU Pro Series</span>
                <span>• Lower Tier</span>
              </div>
              <h4 className="font-cinzel text-lg font-bold text-[#FBF8F0] mt-0.5">
                VPG League Four Championship
              </h4>
              <p className="text-xs text-[#A8A497] mt-1 font-light">
                Боротьба за титул чемпіона ($400), 200 Cup Points та путівку на Grand LAN із фондом $10,000.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Leagues Context */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#101C3D] border border-[#C5A059]/30 text-xs text-[#D4AF37] uppercase tracking-wider font-cinzel mb-3">
              <Swords className="w-3.5 h-3.5" />
              <span>Офіційний Календар</span>
            </div>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-3">
              Офіційно затверджені ліги на новий сезон
            </h3>
            {/* Exact Required Sentence */}
            <p className="text-base text-[#D4AF37] font-cormorant italic sm:text-lg">
              «Граємо виключно на преміальній платформі VPG. Офіційно затверджені ліги на новий сезон:»
            </p>
          </motion.div>
        </div>

        {/* Countdown to Kickoff Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mx-auto mb-12 p-5 sm:p-6 rounded-2xl dark-glass gold-border-glow shadow-xl"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-xs uppercase tracking-[0.2em] font-cinzel text-[#D4AF37] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Старт Офіційних Матчів • 19 Жовтня</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <CountdownTimer targetDate="2026-10-19T20:00:00" />
        </motion.div>

        {/* 3 League Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {leagues.map((league, idx) => (
            <motion.div
              key={league.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: idx * 0.15,
              }}
            >
              <TiltCard
                className={`h-full rounded-2xl dark-glass p-8 border ${
                  league.featured
                    ? 'border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.25)]'
                    : 'gold-border'
                } dark-glass-hover flex flex-col justify-between relative overflow-hidden`}
                maxTilt={10}
              >
                {league.featured && (
                  <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#050814] text-[10px] font-cinzel font-bold px-3 py-1 rounded-bl-lg tracking-widest uppercase">
                    DEFENDING CHAMPIONS
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/30 text-[#C5A059]">
                      {league.tier}
                    </span>
                    <span className="text-xs text-[#A6A295] font-cinzel">
                      {league.platform}
                    </span>
                  </div>

                  <h4 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                    ▪️ {league.name}
                  </h4>

                  {league.tagline && (
                    <div className="text-[10px] font-mono text-[#D4AF37] mb-3 tracking-wider uppercase font-semibold">
                      {league.tagline}
                    </div>
                  )}

                  <p className="text-sm text-[#B8B4A7] font-light leading-relaxed mb-5">
                    {league.description}
                  </p>

                  {/* League Prize Pool 4-badge preview for League Four */}
                  {league.prizes && (
                    <div className="mb-5 p-3 rounded-xl bg-gradient-to-br from-[#101C3D]/90 via-[#050814] to-[#101C3D]/90 border border-[#D4AF37]/35 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                      <div className="flex items-center justify-between text-[10px] font-cinzel uppercase tracking-widest text-[#D4AF37] mb-2">
                        <span className="flex items-center gap-1.5 font-bold">
                          <Trophy className="w-3.5 h-3.5 text-[#D4AF37]" />
                          League Prize Pool
                        </span>
                        <span className="font-mono text-emerald-400 font-bold">$650 Fund</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 text-center">
                        {league.prizes.map((p, pIdx) => (
                          <div
                            key={pIdx}
                            className="p-1.5 rounded-lg bg-[#050814]/90 border border-[#C5A059]/25"
                          >
                            <div className="text-[9px] uppercase tracking-wider text-[#A6A295] truncate">
                              {p.place}
                            </div>
                            <div className={`font-mono text-xs font-bold mt-0.5 ${p.color}`}>
                              {p.award}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono p-3 rounded-xl bg-[#050814]/70 border border-[#C5A059]/20 mb-5">
                    <div>
                      <span className="text-[#8C887B]">Матчі: </span>
                      <span className="text-[#FBF8F0]">{league.matches}</span>
                    </div>
                    <div>
                      <span className="text-[#8C887B]">Формат: </span>
                      <span className="text-[#D4AF37]">{league.teams}</span>
                    </div>
                    {league.playoff && (
                      <div className="col-span-2 pt-2 mt-1 border-t border-[#C5A059]/15 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                        <div>
                          <span className="text-[#8C887B]">Плей-оф: </span>
                          <span className="text-emerald-400 font-semibold">{league.playoff}</span>
                        </div>
                        {league.extra && (
                          <span className="text-[#D4AF37] font-semibold">{league.extra}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {league.hasModal && (
                    <button
                      type="button"
                      onClick={() => setSelectedLeague(league)}
                      className="w-full mb-4 py-2 px-3 rounded-xl bg-[#101C3D]/80 hover:bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] hover:text-[#FBF8F0] text-xs font-cinzel font-semibold tracking-wider flex items-center justify-center gap-2 transition-all duration-300 group cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                      <span>Таблиця балів, Кубок та LAN ($10K)</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>

                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                  <span className="text-xs text-[#A6A295] font-light">Статус:</span>
                  <span
                    className={`text-xs font-semibold font-cinzel tracking-wider ${league.statusColor}`}
                  >
                    {league.status}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* League Details Modal */}
      <AnimatePresence>
        {selectedLeague && selectedLeague.modalDetails && (
          <div
            className="fixed inset-0 z-50 bg-[#050814]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedLeague(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl dark-glass p-6 sm:p-8 gold-border-glow shadow-[0_25px_80px_rgba(0,0,0,0.9)] relative bg-[#070b1a]/95 text-left custom-scrollbar"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedLeague(null)}
                aria-label="Закрити вікно призових"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#101C3D] hover:bg-[#D4AF37]/20 border border-[#C5A059]/30 text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-[#050814] border border-[#C5A059]/40 text-[#D4AF37]">
                  {selectedLeague.tier}
                </span>
                <span className="text-xs text-[#A6A295] font-cinzel">
                  {selectedLeague.platform}
                </span>
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                {selectedLeague.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A497] font-light mb-6">
                Повна офіційна структура призових фондів, кубкових балів та кваліфікації на LAN $10,000.
              </p>

              <div className="space-y-6">
                {/* 1. League Four Prize Pool */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#050814]/90 border border-[#D4AF37]/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider">
                        Virtual Pro Gaming • EA FC27
                      </div>
                      <h4 className="font-cinzel text-lg font-bold text-[#FBF8F0] flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-[#D4AF37]" />
                        League Four Prize Pool
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#A6A295] block uppercase font-mono">Пул ліги</span>
                      <span className="font-mono text-base sm:text-lg font-bold text-emerald-400">$650</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedLeague.modalDetails.leaguePrize.items.map((item, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border text-center ${
                          item.highlight
                            ? 'bg-gradient-to-b from-[#D4AF37]/20 to-[#101C3D] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                            : 'bg-[#101C3D]/60 border-[#C5A059]/20'
                        }`}
                      >
                        <div className="text-[10px] uppercase font-cinzel text-[#A6A295] tracking-wider">
                          {item.rank}
                        </div>
                        <div className="font-cinzel text-xl sm:text-2xl font-bold text-[#FBF8F0] mt-1">
                          {item.prize}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Lower Tier Cup & LAN $10,000 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Lower Tier Cup */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#050814]/90 border border-[#C5A059]/25">
                    <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider mb-1">
                      Lower Tier Cup (L4, L5, L6)
                    </div>
                    <h4 className="font-cinzel text-base font-bold text-[#FBF8F0] mb-3">
                      Призовий фонд кубка
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-3 rounded-xl bg-[#101C3D]/60 border border-[#D4AF37]/40">
                        <div className="text-[10px] text-[#A6A295] uppercase font-cinzel">1st Place</div>
                        <div className="font-cinzel text-xl font-bold text-[#D4AF37] mt-0.5">$150</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#101C3D]/60 border border-[#C5A059]/20">
                        <div className="text-[10px] text-[#A6A295] uppercase font-cinzel">2nd Place</div>
                        <div className="font-cinzel text-xl font-bold text-[#FBF8F0] mt-0.5">$50</div>
                      </div>
                    </div>
                  </div>

                  {/* LAN Prize Pool */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#101C3D]/90 via-[#050814] to-[#101C3D]/90 border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider">
                        European Pro Series
                      </span>
                      <span className="font-mono text-xs font-bold text-[#D4AF37]">Grand Final</span>
                    </div>
                    <h4 className="font-cinzel text-base font-bold text-[#FBF8F0] mb-1">
                      LAN Prize Pool: $10,000
                    </h4>
                    <p className="text-[11px] text-[#A8A497] font-light leading-relaxed mb-3">
                      Кубкові бали (Cup Points) відкривають шлях до LAN-фіналу з призовим фондом $10,000.
                    </p>
                    <div className="p-2.5 rounded-xl bg-[#050814] border border-[#C5A059]/30 flex items-center justify-between text-xs font-mono">
                      <span className="text-[#A6A295]">Lower Tier LAN:</span>
                      <span className="text-[#D4AF37] font-bold">1st $150 • 2nd $50</span>
                    </div>
                  </div>
                </div>

                {/* 3. EU Pro Series Cup Points Table */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#050814]/90 border border-[#C5A059]/25">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider">
                        Таблиця рейтингу
                      </div>
                      <h4 className="font-cinzel text-base font-bold text-[#FBF8F0]">
                        EU Pro Series Cup Points
                      </h4>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded bg-[#101C3D] border border-[#D4AF37]/40 text-[#D4AF37] font-mono">
                      League Four: Lower Tier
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
                        {selectedLeague.modalDetails.cupPoints.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx === 0 ? 'bg-[#D4AF37]/5 font-bold' : 'hover:bg-[#101C3D]/30'}
                          >
                            <td className="py-2 px-3 text-[#FBF8F0] font-cinzel text-xs flex items-center gap-1.5">
                              {rIdx === 0 && <Award className="w-3.5 h-3.5 text-[#D4AF37]" />}
                              {row.stage}
                            </td>
                            <td className="py-2 px-3 text-[#D4AF37] font-bold bg-[#D4AF37]/10">
                              {row.lowerTier}
                            </td>
                            <td className="py-2 px-3 text-[#A6A295]">{row.midTier}</td>
                            <td className="py-2 px-3 text-[#A6A295]">{row.highTier}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs font-mono text-[#A6A295]">
                <span>EA SPORTS FC 27 • Virtual Pro Gaming</span>
                <button
                  type="button"
                  onClick={() => setSelectedLeague(null)}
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
