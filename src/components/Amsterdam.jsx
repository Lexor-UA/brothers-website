import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Trophy, Sparkles, Cpu, Crown, Download } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Amsterdam({ clubStats }) {
  const [ticketSaved, setTicketSaved] = useState(false);
  const [ticketId] = useState(() => Math.floor(1000 + Math.random() * 9000));
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const proSeries = clubStats?.vpg?.cups?.proSeriesLT;
  const guaranteedPts = proSeries?.guaranteedCupPoints || 80;
  const currentStage = proSeries?.currentStage || 'Чвертьфінал (1/4)';

  const stages = [
    {
      round: 'Етап 01',
      title: 'Груповий Відбір',
      status: proSeries?.groupStanding
        ? `Пройдено ✓ (${proSeries.groupStanding.wins}В–${proSeries.groupStanding.losses}П)`
        : 'Пройдено ✓',
      done: true,
    },
    {
      round: 'Етап 02',
      title: '1/32 та 1/16 Плей-оф',
      status: 'Пройдено ✓ (9:0 • 3:1)',
      done: true,
    },
    {
      round: 'Етап 03',
      title: '1/8 Фіналу Pro Series',
      status: 'Пройдено ✓ (1:0)',
      done: true,
    },
    {
      round: 'Етап 04',
      title: '1/4 та Півфінал',
      status: `Активно • ${guaranteedPts}+ Pts`,
      active: true,
    },
    {
      round: 'Гранд-Фінал',
      title: 'Амстердам Офлайн',
      status: 'Головна Мета ($10K)',
      isFinal: true,
    },
  ];

  const displayName = 'BROTHERS';

  const handleSaveTicket = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 420;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const bg = ctx.createLinearGradient(0, 0, 960, 420);
        bg.addColorStop(0, '#1C1406');
        bg.addColorStop(0.5, '#070B19');
        bg.addColorStop(1, '#1A1204');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 960, 420);

        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, 936, 396);

        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('GOLDEN VIP INVITATION • EUROPEAN PRO SERIES', 48, 64);

        ctx.fillStyle = '#FBF8F0';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BROTHERS', 48, 132);

        ctx.fillStyle = '#C5A059';
        ctx.font = '20px monospace';
        ctx.fillText(`KYIV (UA)  ──────✈──────  AMSTERDAM (NL)`, 48, 205);

        ctx.fillStyle = '#EAE6DF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText(`STAGE: ${currentStage}   |   CUP POINTS: ${guaranteedPts}+ PTS`, 48, 268);

        ctx.fillStyle = '#34D399';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('LAN PRIZE POOL: $10,000 USD', 48, 312);

        ctx.fillStyle = '#D4AF37';
        ctx.font = '16px monospace';
        ctx.fillText(`PASS #BRS-AMS-${ticketId}-GOLD-VIP • brothers.co.ua`, 48, 368);

        const link = document.createElement('a');
        link.download = `Brothers_Amsterdam_VIP_Pass_${ticketId}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
    } catch {
      // fallback to toast notification
    }

    setTicketSaved(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setTicketSaved(false), 4000);
  };

  return (
    <section id="amsterdam" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050814]">
      {/* Background with Amsterdam Canal Twilight & Gold Glow */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="/images/amsterdam_vip.jpg"
          alt="Amsterdam Grand Final Atmosphere"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/75 to-[#050814]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass gold-border text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel mb-4"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>Розділ IV • Головна Мета Клубу</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[0.12em] uppercase text-[#FBF8F0] mb-6"
        >
          <span className="gold-text-gradient">Шлях до Амстердама 🏆</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="font-cormorant text-xl sm:text-2xl text-[#F5EEDB] italic max-w-3xl mx-auto leading-relaxed mb-10"
        >
          «Клуб Brothers вже пробився до стадії {currentStage} у VPG European Pro Series, гарантувавши {guaranteedPts}+ рейтингових балів у боротьбі за путівку на офлайн-фінал в Амстердамі!»
        </motion.p>

        {/* Live Qualification Stages Stepper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-4xl mx-auto mb-12 p-4 sm:p-6 rounded-2xl dark-glass gold-border"
        >
          <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
            <span className="text-xs uppercase tracking-[0.2em] font-cinzel text-[#A6A295]">
              Живий Трекер Відбору (VPG European Pro Series)
            </span>
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
              ⚡ Поточна стадія: {currentStage} • {guaranteedPts} Cup Points
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {stages.map((stg, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-xl border text-center transition-all ${
                  stg.active
                    ? 'bg-gradient-to-b from-[#D4AF37]/25 to-[#101C3D]/80 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                    : stg.done
                    ? 'bg-emerald-950/30 border-emerald-500/40'
                    : stg.isFinal
                    ? 'bg-gradient-to-b from-[#D4AF37]/15 to-[#101C3D]/60 border-[#D4AF37]/60 col-span-2 sm:col-span-1'
                    : 'bg-[#050814]/70 border-[#C5A059]/25'
                }`}
              >
                <div className="text-[10px] uppercase font-mono tracking-wider text-[#A6A295]">
                  {stg.round}
                </div>
                <div className="font-cinzel text-xs font-bold text-[#FBF8F0] mt-1.5 mb-1">
                  {stg.title}
                </div>
                <div
                  className={`text-[10px] font-mono ${
                    stg.done
                      ? 'text-emerald-400 font-semibold'
                      : stg.active || stg.isFinal
                      ? 'text-[#D4AF37] font-bold'
                      : 'text-[#8C887B]'
                  }`}
                >
                  {stg.status}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* The 24K Golden VIP Boarding Ticket Design */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-4xl mx-auto p-[2.5px] rounded-[32px] bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] via-[#B8860B] via-[#FFE27D] to-[#8B6508] shadow-[0_20px_80px_rgba(212,175,55,0.45),0_0_120px_rgba(0,0,0,0.95)]"
        >
          <TiltCard
            className="rounded-[30px] bg-gradient-to-br from-[#1C1406] via-[#0B0E1B] via-[#1A1305] to-[#080602] border border-[#D4AF37]/50 overflow-hidden text-left relative"
            maxTilt={8}
            glowColor="rgba(255, 230, 130, 0.45)"
          >
            <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="gold-security-weave" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M0 20 Q10 0 20 20 T40 20" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
                  <path d="M0 20 Q10 40 20 20 T40 20" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
                  <circle cx="20" cy="20" r="1.5" fill="#D4AF37" opacity="0.4" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#gold-security-weave)" />
            </svg>

            <div className="hidden lg:block absolute -top-3.5 right-[33.333%] translate-x-1/2 w-7 h-7 rounded-full bg-[#050814] border-b-2 border-[#D4AF37] z-30 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.8)]" />
            <div className="hidden lg:block absolute -bottom-3.5 right-[33.333%] translate-x-1/2 w-7 h-7 rounded-full bg-[#050814] border-t-2 border-[#D4AF37] z-30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]" />

            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFF8D6] to-transparent z-10" />

            {/* Ticket Header Bar */}
            <div className="p-6 sm:p-7 border-b border-[#D4AF37]/35 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-[#2A1E07]/95 via-[#161105]/98 to-[#2A1E07]/95 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#FFF0A0] via-[#D4AF37] to-[#88652F] p-0.5 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                  <div className="w-full h-full rounded-[14px] bg-[#0A0702] flex items-center justify-center">
                    <img
                      src="/logo.png"
                      alt="Brothers"
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.5)]"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#FBF8F0] block">
                      BROTHERS
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[10px] font-mono font-bold text-[#D4AF37]">
                      UKRAINE
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-mono block mt-0.5 font-semibold">
                    OFFICIAL DELEGATION • PRO SERIES CUP
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-br from-[#FFE58F]/20 to-[#8C6527]/20 border border-[#D4AF37]/45">
                  <Cpu className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[10px] font-mono text-[#D4AF37] tracking-wider uppercase font-semibold">
                    24K GOLD CHIP
                  </span>
                </div>

                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37]/25 via-[#FFF3B0]/20 to-[#D4AF37]/25 border border-[#D4AF37]/60 text-[#FFF2A8] font-cinzel text-xs font-bold tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                  <span>GOLDEN VIP INVITATION</span>
                </div>
              </div>
            </div>

            {/* Ticket Main Body */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-6 lg:pr-6 lg:border-r-2 lg:border-dashed lg:border-[#D4AF37]/40">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#32230A]/95 via-[#181308]/95 to-[#32230A]/95 border border-[#D4AF37]/60 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono flex items-center gap-1.5">
                      <Crown className="w-3 h-3 text-[#D4AF37]" />
                      <span>PASS HOLDER / ВЛАСНИК ПРОПУСКУ:</span>
                    </div>
                    <div className="font-cinzel text-xl sm:text-2xl font-black gold-text-gradient tracking-widest mt-0.5">
                      {displayName}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono">
                      CUP POINTS ACCUMULATED
                    </div>
                    <div className="font-mono text-sm text-[#FFEBA8] font-bold tracking-wider">
                      {guaranteedPts}+ PTS • {currentStage}
                    </div>
                  </div>
                </div>

                {/* Flight / Destination Route */}
                <div className="flex items-center justify-between pb-6 border-b border-[#D4AF37]/25">
                  <div className="text-left">
                    <div className="text-[11px] uppercase tracking-widest text-[#C5A059] font-mono">
                      ORIGIN (KBP)
                    </div>
                    <div className="font-cinzel text-2xl sm:text-4xl font-extrabold text-[#FBF8F0] mt-1 tracking-wide">
                      KYIV
                    </div>
                    <div className="text-xs text-[#D4AF37] font-cinzel font-semibold tracking-wider">
                      UKRAINE
                    </div>
                  </div>

                  <div className="flex flex-col items-center px-4 flex-1 max-w-[220px]">
                    <div className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-mono mb-1 font-bold">
                      ROAD TO GLORY
                    </div>
                    <div className="w-full flex items-center gap-1.5">
                      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#D4AF37] via-[#FFF3B0] to-[#C5A059]" />
                      <div className="p-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50">
                        <Plane className="w-4 h-4 text-[#FFEBA8] transform rotate-90" />
                      </div>
                      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#C5A059] via-[#FFF3B0] to-[#D4AF37]" />
                    </div>
                    <div className="text-[10px] text-[#A6A295] mt-1.5 font-mono tracking-wider">
                      PRO SERIES S20 • LIVE
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-widest text-[#C5A059] font-mono">
                      DESTINATION (AMS)
                    </div>
                    <div className="font-cinzel text-2xl sm:text-4xl font-extrabold text-[#FFEBA8] mt-1 tracking-wide drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                      AMSTERDAM
                    </div>
                    <div className="text-xs text-[#D4AF37] font-cinzel font-semibold tracking-wider">
                      NETHERLANDS
                    </div>
                  </div>
                </div>

                {/* Tournament Breakdown Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                  <div className="p-3 rounded-xl bg-[#1C1407]/80 border border-[#D4AF37]/35 shadow-sm">
                    <div className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono">
                      Формат
                    </div>
                    <div className="font-cinzel text-xs font-bold text-[#FBF8F0] mt-1">
                      Offline Grand Final
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1C1407]/80 border border-[#D4AF37]/35 shadow-sm">
                    <div className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono">
                      Кубок
                    </div>
                    <div className="font-cinzel text-xs font-bold text-[#D4AF37] mt-1">
                      Pro Series LT
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1C1407]/80 border border-[#D4AF37]/35 shadow-sm">
                    <div className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono">
                      Стадія Brothers
                    </div>
                    <div className="font-cinzel text-xs font-bold text-emerald-400 mt-1">
                      {currentStage}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#2D2109] to-[#120F08] border border-[#D4AF37]/50">
                    <div className="text-[9px] uppercase tracking-wider text-[#D4AF37] font-mono font-bold">
                      LAN Prize Pool
                    </div>
                    <div className="font-mono text-xs font-extrabold text-emerald-400 mt-1">
                      $10,000 USD
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: 24K Gold Boarding Stub (4 cols) */}
              <div className="lg:col-span-4 flex flex-col items-center justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#38270A]/90 via-[#181308] to-[#2B1D06]/90 border border-[#D4AF37]/60 text-center relative shadow-[inset_0_0_30px_rgba(212,175,55,0.15),0_10px_35px_rgba(0,0,0,0.6)]">
                <div className="relative mb-3">
                  <div className="absolute inset-0 rounded-full bg-[#D4AF37] blur-md opacity-40 animate-pulse" />
                  <div className="relative w-18 h-18 rounded-full bg-gradient-to-br from-[#FFF5C0] via-[#D4AF37] to-[#88652F] p-0.5 shadow-[0_0_25px_rgba(212,175,55,0.5)]">
                    <div className="w-full h-full rounded-full bg-gradient-to-b from-[#1C1407] to-[#0A0702] flex items-center justify-center border border-[#D4AF37]/50">
                      <Trophy className="w-9 h-9 text-[#FFEBA8]" />
                    </div>
                  </div>
                </div>

                <div className="text-[10px] uppercase tracking-[0.25em] font-cinzel text-[#D4AF37] font-bold">
                  ✦ FIRST CLASS PASS ✦
                </div>
                <div className="font-cinzel text-xl sm:text-2xl font-black text-[#FBF8F0] mt-1 mb-1 tracking-wider">
                  PRO SERIES
                </div>

                <div className="text-[11px] text-[#C5A059] mb-5 font-light leading-relaxed">
                  Амстердам • Головний річний офлайн-турнір європейської еліти.
                </div>

                <button
                  type="button"
                  onClick={handleSaveTicket}
                  className="w-full py-3.5 px-4 rounded-xl font-cinzel text-xs font-black tracking-[0.12em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-[#FFF2A8] via-[#D4AF37] via-[#FFF8D6] to-[#AA8022] text-[#0A0702] shadow-[0_0_35px_rgba(212,175,55,0.7),0_6px_20px_rgba(0,0,0,0.8)] hover:shadow-[0_0_55px_rgba(212,175,55,1)] hover:scale-[1.03] active:scale-[0.98] shimmer-effect"
                >
                  <Download className="w-4 h-4 text-[#0A0702]" />
                  <span>Завантажити VIP-пропуск</span>
                </button>

                <div className="mt-5 pt-3 border-t border-[#D4AF37]/30 w-full flex flex-col items-center">
                  <div className="flex items-center justify-center gap-[2.5px] h-7 w-full max-w-[200px] mb-1.5 opacity-90">
                    {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 2, 3, 1, 2, 1, 4, 2].map((w, idx) => (
                      <div
                        key={idx}
                        className="bg-[#D4AF37] h-full rounded-[0.5px]"
                        style={{ width: `${w * 2}px` }}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] text-[#C5A059] font-mono tracking-widest font-semibold">
                    PASS #BRS-AMS-{ticketId}-GOLD-VIP
                  </span>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Confirmation Toast */}
        <AnimatePresence>
          {ticketSaved && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-10 right-6 sm:right-10 z-50 p-4 rounded-2xl dark-glass border-2 border-[#D4AF37] shadow-[0_10px_45px_rgba(212,175,55,0.6)] flex items-center gap-3 text-left bg-[#100C04]/95"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#FFF0A0] to-[#D4AF37] text-[#050814] flex items-center justify-center font-bold shrink-0">
                ✓
              </div>
              <div>
                <div className="font-cinzel text-xs font-bold text-[#FBF8F0]">
                  ЗОЛОТИЙ VIP-ПРОПУСК ЗБЕРЕЖЕНО!
                </div>
                <div className="text-[11px] text-[#D4AF37]">
                  {displayName} • Іменний PNG-квиток в Амстердам завантажено
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
