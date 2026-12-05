import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ChevronDown, Crown, ArrowRight, Music } from 'lucide-react';

export default function Hero({ clubStats }) {
  const ucflRank = clubStats?.ucfl?.standing?.rank;
  const ucflPts = clubStats?.ucfl?.standing?.points;
  const l4Rank = clubStats?.vpg?.leagues?.leagueFour?.standing?.rank;
  const l4Pts = clubStats?.vpg?.leagues?.leagueFour?.standing?.points;
  const proSeriesStage = clubStats?.vpg?.cups?.proSeriesLT?.knockoutMatches?.find((m) => m.outcome === 'SCHEDULED')?.stageCode;
  const sundayStage = clubStats?.vpg?.cups?.sundayCup?.knockoutMatches?.find((m) => m.outcome === 'SCHEDULED')?.stageCode;
  const shortStage = { R064: '1/32', R032: '1/16', R016: '1/8', QF: '1/4', SF: '1/2', FINAL: 'Фінал' };

  const statsItems = [
    {
      label: 'Ліга UCFL (Сезон 11)',
      value: ucflRank ? `#${ucflRank} Місце` : 'Топ-2',
      detail: ucflPts ? `${ucflPts} очок • ucfl.pro` : 'Боротьба за золото',
    },
    {
      label: 'VPG League Four',
      value: l4Rank ? `#${l4Rank} Місце` : 'Топ-2',
      detail: l4Pts ? `${l4Pts} очок • VPG Europe` : 'Європейський дивізіон',
    },
    {
      label: 'Кубки VPG',
      value: `${shortStage[proSeriesStage] || '1/4'} • ${shortStage[sundayStage] || '1/16'}`,
      detail: 'Pro Series • Sunday League',
    },
    {
      label: 'Кубок UCFL',
      value: 'Володарі 🏆',
      detail: 'Титул S10 • старт S11 з 1/4',
    },
  ];

  return (
    <section className="relative min-h-[96vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Image with Dark Luxury Vignette and Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_bg.jpg"
          alt="Brothers Club Lounge & Stadium"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center filter brightness-[0.42] contrast-[1.12] scale-105"
        />
        {/* Multilayered Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/70 to-[#050814]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#050814]/60 to-[#050814]" />
        {/* Subtle Gold Ambient Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Elite Badge */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full dark-glass gold-border mb-6 sm:mb-8 shadow-[0_0_20px_rgba(197,160,89,0.15)] max-w-full"
        >
          <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] shrink-0" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] font-cinzel text-[#FBF8F0] font-semibold truncate sm:whitespace-normal">
            UCFL & VPG Europe • EA FC 27 Pro Clubs
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping shrink-0" />
        </motion.div>

        {/* Central Logo Emblem Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative mb-6 sm:mb-8"
        >
          <div className="w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 mx-auto relative flex items-center justify-center">
            {/* Ambient Aura */}
            <div className="absolute inset-0 rounded-full bg-[#D4AF37]/25 blur-3xl animate-pulse pointer-events-none" />
            <img
              src="/logo.png"
              alt="Brothers Official Crest"
              width="288"
              height="288"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_15px_35px_rgba(212,175,55,0.45)] hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="font-cinzel text-4xl sm:text-7xl md:text-8xl font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase text-[#FBF8F0] mb-4 leading-none"
        >
          <span className="gold-text-gradient">BROTHERS</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#C5A059]" />
          <h2 className="font-cormorant text-xl sm:text-2xl md:text-3xl italic tracking-wide text-[#D4AF37] font-normal">
            Еліта українського кіберспорту. Засновано у 2025.
          </h2>
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#C5A059]" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="max-w-2xl text-base sm:text-lg text-[#C8C4B7] font-light leading-relaxed mb-10 tracking-wide"
        >
          Професійний український кіберклуб в EA FC 27 (Pro Clubs). Клуб, що створює власну спадщину на всеукраїнській та європейській аренах.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto mb-16"
        >
          <a
            href="#syndicate"
            className="w-full sm:w-auto px-8 py-4 rounded-xl gold-btn-primary shimmer-effect flex items-center justify-center gap-3 text-sm font-bold tracking-[0.16em] uppercase cursor-pointer"
          >
            <span>Склад та Історія</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#arena"
            className="w-full sm:w-auto px-8 py-4 rounded-xl gold-btn-secondary flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.16em] uppercase cursor-pointer"
          >
            <Trophy className="w-4 h-4 text-[#D4AF37]" />
            <span>Ліги та Кубки</span>
          </a>

          <a
            href="#empire"
            className="w-full sm:w-auto px-6 py-4 rounded-xl dark-glass gold-border text-[#D4AF37] hover:text-[#FBF8F0] hover:border-[#D4AF37] flex items-center justify-center gap-2.5 text-sm font-cinzel font-semibold tracking-wider transition-all shadow-md group cursor-pointer"
          >
            <Music className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <span>Гімн: «Брати після гри»</span>
          </a>
        </motion.div>

        {/* Live Club Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
        >
          {statsItems.map((item, idx) => (
            <div
              key={idx}
              className="dark-glass rounded-xl p-4 border border-[#C5A059]/20 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-[#D4AF37]/50 hover:bg-[#0B132B]/80"
            >
              <span className="font-cinzel text-xl sm:text-2xl font-bold text-[#FBF8F0] tracking-wider">
                {item.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">
                {item.label}
              </span>
              <span className="text-[11px] text-[#A6A295] mt-0.5 font-light">
                {item.detail}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Subtle scroll down indicator */}
        <motion.a
          href="#syndicate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.2, duration: 0.6 },
            y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
          }}
          className="mt-14 inline-flex flex-col items-center gap-1.5 text-xs text-[#C5A059]/70 hover:text-[#D4AF37] transition-colors font-cinzel tracking-[0.2em] uppercase"
        >
          <span>Гортати вниз</span>
          <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
        </motion.a>
      </div>
    </section>
  );
}
