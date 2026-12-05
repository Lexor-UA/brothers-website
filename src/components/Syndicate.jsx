import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Award, Shield, Sparkles, Trophy } from 'lucide-react';
import TiltCard from './TiltCard';
import TacticalBoard from './TacticalBoard';
import RosterShowcase from './RosterShowcase';

export default function Syndicate({ onOpenAppModal, clubStats }) {
  const leaders = [
    {
      name: 'Lexor',
      realName: 'Олександр Спіян',
      gamertag: 'Lexor_UA',
      number: '#99',
      ovr: '90 OVR',
      role: 'Діючий Співвласник Клубу',
      heritage: 'Ветеран кіберфутболу • Польовий гравець #99',
      badge: 'FOUNDER #99',
      image: '/images/lexor.jpg',
      bio: 'Один із засновників та ідейних лідерів клубу Brothers. Легендарний гравець з багаторічним чемпіонським досвідом. Сьогодні професійно керує стратегічним розвитком, медійним масштабуванням та партнерствами клубу.',
      trophies: [
        {
          title: 'Регіональний Чемпіон України',
          sub: '2004 та 2011 роки • FIFA 05 & FIFA 12',
          type: 'trophy',
        },
        {
          title: 'Кращий Захисник та MVP',
          sub: 'VPG Europe Season 17',
          type: 'award',
        },
      ],
      signature: 'Олександр Спіян (Lexor_UA)',
    },
    {
      name: 'Gorchak',
      realName: 'Петро Горчак',
      gamertag: 'BRS_gorchak_ua',
      number: '#2',
      ovr: '90 OVR',
      role: 'Співзасновник Клубу • Діючий Гравець',
      heritage: 'Один із кращих захисників • Піонер Pro Clubs з 2012',
      badge: 'CO-FOUNDER #2',
      image: '/images/gorchak.jpg',
      bio: 'Один із засновників клубу Brothers та діючий польовий гравець, один із кращих захисників команди (70+ матчів у UCFL). Розпочав шлях у Pro Clubs ще у 2012–2013 роках у складі першої української команди «Ukraine». Володар Кубка UCFL 10-го сезону з великим досвідом виступів у VPG Europe — Elite B та Championship A.',
      trophies: [
        {
          title: 'Володар Кубка UCFL (Сезон 10)',
          sub: 'Чемпіонський кубок разом із командою Brothers',
          type: 'trophy',
        },
        {
          title: 'VPG Europe: Elite B & Championship A',
          sub: 'Європейські дивізіони • Піонер Pro Clubs з 2012 (к-да Ukraine)',
          type: 'award',
        },
      ],
      signature: 'Петро Горчак (BRS_gorchak_ua)',
    },
    {
      name: 'Dr. House',
      realName: 'Олександр Сірик',
      gamertag: 'Hou5e',
      number: '#1',
      ovr: '90 OVR',
      role: 'Головний Тренер Клубу',
      heritage: 'Олександр Сірик • Очільник Тренерського Штабу',
      badge: 'HEAD COACH',
      image: '/images/house.jpg',
      bio: 'Тактичний мозок та головний стратег команди. Олександр Сірик розробляє унікальні схеми розіграшів у Pro Clubs EA FC 27, особисто цементує оборону на полі (89.4% точних передач у UCFL) та веде Brothers до європейських вершин.',
      trophies: [
        {
          title: 'Головний Тренер Brothers',
          sub: 'Архітектор тактичних схем Pro Clubs',
          type: 'trophy',
        },
        {
          title: 'Топ-2 UCFL & VPG League Four',
          sub: 'Чвертьфіналіст VPG European Pro Series',
          type: 'award',
        },
      ],
      signature: 'Олександр Сірик (Hou5e)',
    },
  ];

  return (
    <section id="syndicate" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050814]">
      {/* Subtle Background Pattern & Boardroom Ambient Lighting */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img
          src="/images/leadership_study.jpg"
          alt="Boardroom study"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050814] via-[#050814]/85 to-[#050814]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title with Roman Index */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass gold-border text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel mb-4"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Розділ I • Рада Директорів</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.14em] uppercase text-[#FBF8F0] mb-6"
          >
            Клуб <span className="gold-text-gradient">Brothers</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-8"
          />

          {/* Executive Syndicate Manifesto Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="relative rounded-2xl bg-gradient-to-b from-[#0C142A]/90 via-[#070D1C]/95 to-[#040712]/98 p-8 sm:p-12 border border-[#C5A059]/35 shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(212,175,55,0.25)] overflow-hidden text-center"
          >
            {/* Fine Corner Accents */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#D4AF37]/50 pointer-events-none" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#D4AF37]/50 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#D4AF37]/50 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#D4AF37]/50 pointer-events-none" />

            {/* Watermark Crest Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
              <img src="/logo.png" alt="Brothers crest watermark" loading="lazy" decoding="async" className="w-96 h-96 object-contain filter grayscale" />
            </div>

            {/* Top Manifesto Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] uppercase font-cinzel font-bold tracking-[0.24em] text-[#D4AF37] mb-8 shadow-sm">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Офіційний Маніфест Клубу</span>
            </div>

            {/* Core Founding Statement - Seamless Typographic Harmony */}
            <blockquote className="max-w-4xl mx-auto mb-8">
              <p className="font-cormorant text-2xl sm:text-3xl lg:text-[32px] text-[#FBF8F0] italic leading-relaxed sm:leading-[1.65] font-light">
                «<span className="font-cinzel not-italic font-bold text-[#FBF8F0] tracking-wide">Brothers</span> — це український кіберспортивний клуб, створений у <span className="text-[#D4AF37] font-semibold not-italic font-mono">2025</span> році на принципах непохитного братерства та професіоналізму. Засновники клубу — <span className="font-cinzel not-italic font-bold text-[#D4AF37] tracking-wider">LEXOR</span> <span className="text-[#C4C0B3] text-xl sm:text-2xl not-italic font-cormorant font-normal">(Олександр Спіян)</span> та <span className="font-cinzel not-italic font-bold text-[#D4AF37] tracking-wider">GORCHAK</span> <span className="text-[#C4C0B3] text-xl sm:text-2xl not-italic font-cormorant font-normal">(Петро Горчак)</span>. Згодом до керівництва приєднався <span className="font-cinzel not-italic font-bold text-[#D4AF37] tracking-wider">Dr. HOUSE</span> <span className="text-[#C4C0B3] text-xl sm:text-2xl not-italic font-cormorant font-normal">(Олександр Сірик)</span> у ролі головного тренера.»
              </p>
            </blockquote>

            {/* Decorative Golden Hairline */}
            <div className="h-[1px] w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mx-auto mb-6" />

            {/* Secondary Editorial Status */}
            <p className="font-sans text-sm sm:text-base text-[#B8B4A6] max-w-2xl mx-auto leading-relaxed mb-10 font-light">
              Сьогодні в клубі функціонує повноцінний професійний тренерський штаб. Позаду — два успішно зіграні сезони бойового загартування, а попереду — нові турнірні вершини на європейській та національній аренах.
            </p>

            {/* 3 Foundation Milestone Pillars - Refined Tripartite Architectural Ribbon */}
            <div className="grid grid-cols-1 sm:grid-cols-3 pt-8 border-t border-[#C5A059]/25 max-w-3xl mx-auto divide-y sm:divide-y-0 sm:divide-x divide-[#C5A059]/20">
              <div className="py-3 sm:py-0 px-4 flex items-center justify-center gap-3.5 group">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors">
                  <Shield className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-[#8E8A7D] uppercase tracking-[0.2em] font-mono block">Заснування</span>
                  <span className="font-cinzel text-sm font-bold text-[#FBF8F0] tracking-wider">Сезон 2025</span>
                </div>
              </div>

              <div className="py-3 sm:py-0 px-4 flex items-center justify-center gap-3.5 group">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors">
                  <Trophy className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-[#8E8A7D] uppercase tracking-[0.2em] font-mono block">Бойовий Досвід</span>
                  <span className="font-cinzel text-sm font-bold text-[#FBF8F0] tracking-wider">2 Зіграні Сезони</span>
                </div>
              </div>

              <div className="py-3 sm:py-0 px-4 flex items-center justify-center gap-3.5 group">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-[#8E8A7D] uppercase tracking-[0.2em] font-mono block">Арена Змагань</span>
                  <span className="font-cinzel text-sm font-bold text-[#FBF8F0] tracking-wider">VPG Europe & UCFL</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Board of Directors Cards with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.15,
              }}
            >
              <TiltCard
                className="h-full rounded-2xl dark-glass p-5 sm:p-6 gold-border dark-glass-hover flex flex-col justify-between overflow-hidden shadow-2xl relative"
                maxTilt={10}
              >
                {/* Ornate corner watermark */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/10 to-transparent pointer-events-none" />

                <div>
                  {/* 1. Header Portrait / Monogram Showcase Banner */}
                  {leader.image ? (
                    <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden mb-5 border border-[#C5A059]/40 shadow-2xl group/img">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Cinematic gradient fade at bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/30 to-transparent pointer-events-none" />

                      {/* Floating Kit Number Badge */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#050814]/90 border border-[#D4AF37] text-xs font-mono font-bold text-[#D4AF37] shadow-xl backdrop-blur-md flex items-center gap-1.5">
                        {leader.badge.includes('FOUNDER') ? (
                          <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                        ) : (
                          <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
                        )}
                        <span>{leader.number}</span>
                      </div>

                      {/* Floating Role Badge */}
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#050814]/90 border border-[#C5A059]/60 text-[10px] font-cinzel font-bold text-[#FBF8F0] tracking-widest uppercase shadow-xl backdrop-blur-md">
                        {leader.badge}
                      </div>

                      {/* Bottom Tag Over Image */}
                      <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-[#D4AF37] font-semibold tracking-wider">
                          ID: {leader.gamertag}
                        </span>
                        <span className="text-[10px] font-mono text-[#FBF8F0] px-2 py-0.5 rounded bg-[#050814]/80 border border-[#C5A059]/40">
                          {leader.ovr}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden mb-5 border border-[#C5A059]/30 bg-gradient-to-b from-[#101C3D] via-[#0B132B] to-[#050814] flex flex-col items-center justify-center p-6 text-center shadow-xl">
                      {/* Floating Badges */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#050814]/90 border border-[#C5A059]/40 text-xs font-mono font-bold text-[#D4AF37] shadow-lg">
                        {leader.number}
                      </div>
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#050814]/90 border border-[#C5A059]/50 text-[10px] font-cinzel font-bold text-[#FBF8F0] tracking-widest uppercase shadow-lg">
                        {leader.badge}
                      </div>

                      {/* Monogram Crest */}
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 via-[#0B132B] to-[#050814] border-2 border-[#C5A059]/50 flex items-center justify-center shadow-[0_0_25px_rgba(197,160,89,0.3)] mb-3 group-hover:scale-105 transition-transform">
                        <span className="font-cinzel text-3xl font-bold text-[#D4AF37]">
                          {leader.name[0]}
                        </span>
                      </div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-cinzel">Brothers Executive</span>

                      {/* Bottom Tag */}
                      <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-[#D4AF37]">
                          ID: {leader.gamertag}
                        </span>
                        <span className="text-[10px] font-mono text-[#FBF8F0] px-2 py-0.5 rounded bg-[#050814]/80 border border-[#C5A059]/40">
                          {leader.ovr}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* 2. Leader Title & Role */}
                  <div className="mb-3">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wider group-hover:text-[#D4AF37] transition-colors">
                        {leader.name}
                      </h3>
                      {leader.realName && (
                        <span className="text-xs sm:text-sm text-[#C5A059] font-medium font-sans">
                          ({leader.realName})
                        </span>
                      )}
                    </div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#C5A059] font-semibold mt-1">
                      {leader.role}
                    </div>
                    <div className="text-[11px] text-[#A6A295] font-mono mt-0.5">
                      {leader.heritage}
                    </div>
                  </div>

                  {/* Hairline Divider */}
                  <div className="h-[1px] w-full bg-gradient-to-r from-[#C5A059]/40 via-[#D4AF37]/60 to-transparent mb-4" />

                  {/* 3. Biography */}
                  <p className="text-sm text-[#C4C0B3] leading-relaxed font-light mb-5">
                    {leader.bio}
                  </p>

                  {/* 4. Trophy & Accolades Plaques */}
                  {leader.trophies && leader.trophies.length > 0 && (
                    <div className="space-y-2.5 mb-6">
                      <div className="text-[10px] uppercase font-cinzel font-bold text-[#D4AF37] tracking-[0.2em] flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        <span>Досягнення & Титули</span>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {leader.trophies.map((t, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-gradient-to-r from-[#0E1730]/90 to-[#060A16]/90 border border-[#C5A059]/25 hover:border-[#D4AF37]/60 transition-all flex items-start gap-2.5 shadow-sm"
                          >
                            <div className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0 mt-0.5">
                              {t.type === 'trophy' ? (
                                <Trophy className="w-3.5 h-3.5 text-[#D4AF37]" />
                              ) : (
                                <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                              )}
                            </div>
                            <div className="flex flex-col text-left leading-tight">
                              <span className="font-cinzel text-xs font-bold text-[#FBF8F0] tracking-wide">
                                {t.title}
                              </span>
                              <span className="text-[10.5px] text-[#C5A059] font-mono mt-0.5">
                                {t.sub}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 5. Directorate Signature Footer */}
                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs text-[#9E9A8E]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
                    <span className="font-cormorant italic text-sm text-[#D4AF37] tracking-wider font-semibold">
                      {leader.signature}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-[#A6A295] uppercase">
                    DIRECTORATE
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Coaching Staff & Season Kickoff Countdown Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl dark-glass p-8 sm:p-10 gold-border-glow relative overflow-hidden mb-16"
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Професійна Підготовка</span>
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-3">
                Повноцінний Професійний Тренерський Штаб
              </h3>
              <p className="text-sm sm:text-base text-[#C4C0B3] leading-relaxed max-w-2xl mb-4 font-light">
                Ми підходимо до кіберфутболу як до елітарної спортивної дисципліни. Наш штаб аналітиків опрацьовує кожну фазу гри: від стандартних положень до зонного пресингу у Pro Clubs EA FC 27.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs text-[#D4AF37] font-cinzel tracking-wider">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  2 Успішно Завершені Сезони
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Індивідуальні плани розвитку гравців
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Тактичний відеоаналіз суперників
                </span>
              </div>
            </div>

            {/* Staff Standards & Performance Pillars Plaque */}
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-xl bg-gradient-to-b from-[#0E1730]/95 to-[#060A16]/98 border border-[#C5A059]/40 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/20 mb-4">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#FBF8F0] font-cinzel font-bold">
                    Аналітичний Центр
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
                  PRO CLUBS
                </span>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#C4C0B3] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    Базові схеми:
                  </span>
                  <span className="font-mono text-[#FBF8F0] font-semibold">4-2-3-1 & 3-5-2</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#C4C0B3] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    Аналітика суперника:
                  </span>
                  <span className="font-mono text-[#D4AF37] font-semibold">Покадровий скаутинг</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#C4C0B3] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    Формат виступів:
                  </span>
                  <span className="font-mono text-[#FBF8F0] font-semibold">VPG Europe & UCFL</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#C5A059]/15 text-left">
                <p className="font-cormorant italic text-xs sm:text-[13px] text-[#D4AF37] leading-relaxed">
                  «Тактика виграє окремі матчі, а дисципліна та взаємодопомога — трофеї.»
                </p>
                <span className="text-[10px] font-mono text-[#8E8A7D] uppercase tracking-wider block mt-1">
                  — Олександр Сірик (Dr. House)
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Roster & Pro Clubs Cards Showcase (Real App Data) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <RosterShowcase onOpenAppModal={onOpenAppModal} clubStats={clubStats} />
        </motion.div>

        {/* Interactive Tactical Board Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <TacticalBoard />
        </motion.div>
      </div>
    </section>
  );
}
