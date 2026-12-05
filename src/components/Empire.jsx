import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Video,
  Music,
  Smartphone,
  Play,
  Pause,
  Sparkles,
  Volume2,
  VolumeX,
  Download,
  RotateCcw,
  Layers,
  ArrowUpRight,
  Users,
  Shield,
  Activity,
} from 'lucide-react';
import TiltCard from './TiltCard';
import IPhoneFrame from './IPhoneFrame';
import { AppleLogo, GooglePlayLogo } from './BrandLogos';

export default function Empire({ onOpenAppModal }) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [phoneTab, setPhoneTab] = useState('hub');
  const audioElementRef = useRef(null);
  const audioCtxRef = useRef(null);
  const visualizerCanvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const analyserRef = useRef(null);

  // Time Formatter (mm:ss)
  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Initialize and get audio element
  const getAudio = () => {
    if (!audioElementRef.current) {
      const audio = new Audio('/audio/anthem.mp3');
      audio.preload = 'metadata';

      audio.addEventListener('loadedmetadata', () => {
        setDuration(audio.duration || 0);
      });

      audio.addEventListener('timeupdate', () => {
        setCurrentTime(audio.currentTime || 0);
        if (audio.duration && !duration) {
          setDuration(audio.duration);
        }
      });

      audio.addEventListener('ended', () => {
        setIsPlayingMusic(false);
        setCurrentTime(0);
      });

      // Connect Web Audio AnalyserNode for real frequency waveform
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        const source = ctx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        analyserRef.current = analyser;
        audioCtxRef.current = ctx;
      } catch (err) {
        console.log('Using synthetic audio visualizer fallback:', err);
      }

      audioElementRef.current = audio;
    }
    return audioElementRef.current;
  };

  // Play / Pause Toggle
  const toggleAnthem = async () => {
    const audio = getAudio();
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      try {
        await audioCtxRef.current.resume();
      } catch {
        // audio context resume on user gesture
      }
    }

    if (!isPlayingMusic) {
      try {
        await audio.play();
        setIsPlayingMusic(true);
      } catch (err) {
        console.warn('Audio play restricted or error:', err);
        setIsPlayingMusic(false);
      }
    } else {
      audio.pause();
      setIsPlayingMusic(false);
    }
  };

  // Seek bar click
  const handleSeek = (e) => {
    const audio = getAudio();
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    if (audio.duration) {
      audio.currentTime = ratio * audio.duration;
      setCurrentTime(audio.currentTime);
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    const audio = getAudio();
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Restart Track
  const restartTrack = async () => {
    const audio = getAudio();
    audio.currentTime = 0;
    setCurrentTime(0);
    if (!isPlayingMusic) {
      try {
        await audio.play();
        setIsPlayingMusic(true);
      } catch {
        setIsPlayingMusic(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Audio Canvas Visualizer (draws idle bars once when paused; animates at 60fps only while playing)
  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let t = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const bars = 22;
      const barWidth = canvas.width / bars - 2;

      let freqData = null;
      if (analyserRef.current && isPlayingMusic) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        freqData = new Uint8Array(bufferLength);
        analyserRef.current.getByteFrequencyData(freqData);
      }

      for (let i = 0; i < bars; i++) {
        let height = 3;
        if (isPlayingMusic) {
          if (freqData && freqData[i] !== undefined && freqData[i] > 0) {
            height = Math.max(4, (freqData[i] / 255) * canvas.height * 0.9);
          } else {
            height = Math.sin(t * 0.18 + i * 0.45) * 8 + 12 + Math.cos(t * 0.12 + i * 0.25) * 5;
          }
        }
        const x = i * (barWidth + 2);
        const y = canvas.height - height;

        ctx.fillStyle = isPlayingMusic ? '#D4AF37' : 'rgba(197, 160, 89, 0.3)';
        ctx.fillRect(x, y, barWidth, height);
      }
      t += 1;
      if (isPlayingMusic) {
        animFrameRef.current = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPlayingMusic]);

  return (
    <section id="empire" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050814]">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[140px] pointer-events-none" />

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
            <Layers className="w-3.5 h-3.5" />
            <span>Розділ II • Медіа та Екосистема</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.14em] uppercase text-[#FBF8F0] mb-5"
          >
            <span className="gold-text-gradient">Наша Імперія</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-base sm:text-lg text-[#C8C4B7] font-light max-w-2xl mx-auto"
          >
            Більше ніж просто клуб. Потужний мультимедійний холдинг зі студією трансляцій, власним музичним лейблом та цифровою інфраструктурою.
          </motion.p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Card 1: Медіа-відділ (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <TiltCard
              className="rounded-2xl dark-glass p-8 gold-border dark-glass-hover relative overflow-hidden flex flex-col justify-between min-h-[460px] h-full"
              maxTilt={8}
            >
              {/* Background Studio Visual with Dark Gradient */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/images/media_studio.jpg"
                  alt="Brothers Media Studio"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.2] transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/70 to-[#050814]/80" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#C5A059]/40 flex items-center justify-center text-[#D4AF37]">
                      <Video className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-cinzel font-semibold">
                        Broadcast Division
                      </span>
                      <h3 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide">
                        Медіа-відділ
                      </h3>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>ON AIR</span>
                  </div>
                </div>

                {/* Exact user text and leadership statement */}
                <div className="p-4 rounded-xl bg-[#050814]/85 border border-[#C5A059]/30 backdrop-blur-md mb-5 shadow-lg">
                  <p className="text-base sm:text-lg text-[#F5EEDB] font-cormorant italic leading-relaxed">
                    «Медіа-відділом займаються гравці нашого клубу. <strong className="text-[#D4AF37] not-italic font-cinzel">BRS_luneek1</strong> займається трансляціями матчів, а <strong className="text-[#D4AF37] not-italic font-cinzel">BRS_Hasfer23</strong> займається Тік Током.»
                  </p>
                </div>

                {/* Media Team Leads: Lunnek & Hasfer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  {/* BRS_luneek1 - Match Broadcasts */}
                  <div className="p-3 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 flex items-center gap-3">
                    <img
                      src="/images/player_card_lunnek.jpg"
                      alt="BRS_luneek1"
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-lg object-cover object-top border border-[#D4AF37]/50 shadow-md shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-cinzel text-xs font-bold text-[#FBF8F0] truncate">
                          BRS_luneek1
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-red-600/30 border border-red-500/40 text-[9px] font-mono text-red-300 font-bold">
                          STREAMER
                        </span>
                      </div>
                      <div className="text-[11px] text-[#D4AF37] font-mono mt-0.5 truncate">
                        Трансляції матчів
                      </div>
                      <div className="text-[10px] text-[#A6A295] truncate">
                        YouTube Live • Streamer #17
                      </div>
                    </div>
                  </div>

                  {/* BRS_Hasfer23 - TikTok */}
                  <div className="p-3 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 flex items-center gap-3">
                    <img
                      src="/images/player_card_hasfer.jpg"
                      alt="BRS_Hasfer23"
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-lg object-contain bg-[#050814] p-0.5 border border-[#D4AF37]/50 shadow-md shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-cinzel text-xs font-bold text-[#FBF8F0] truncate">
                          BRS_Hasfer23
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-[#101C3D] border border-[#C5A059]/40 text-[9px] font-mono text-[#D4AF37] font-bold">
                          TIKTOK
                        </span>
                      </div>
                      <div className="text-[11px] text-[#D4AF37] font-mono mt-0.5 truncate">
                        TikTok & Хайлайти
                      </div>
                      <div className="text-[10px] text-[#A6A295] truncate">
                        TikTok Leader • Медіа-відділ #4
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#B8B4A7] font-light leading-relaxed mb-6">
                  Кожен матч клубу у VPG транслюється наживо з автентичним голосовим зв’язком: у прямому ефірі чути живе спілкування та координацію гравців на полі, а в перервах між матчами лунають фірмові треки клубу Brothers. Найгарячіші моменти та хайлайти публікуються в офіційному TikTok.
                </p>

                {/* Media Metrics Bar */}
                <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-[#050814]/70 border border-[#C5A059]/20 mb-6 text-center">
                  <div>
                    <div className="text-[10px] text-[#A6A295] font-mono uppercase">Формат</div>
                    <div className="font-cinzel text-sm font-bold text-[#FBF8F0] mt-0.5">1080p 60FPS</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#A6A295] font-mono uppercase">Звук гри</div>
                    <div className="font-cinzel text-sm font-bold text-[#D4AF37] mt-0.5">Голос гравців</div>
                    <div className="text-[9px] text-[#A6A295] font-mono">Live Comms</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#A6A295] font-mono uppercase">У перервах</div>
                    <div className="font-cinzel text-sm font-bold text-[#FBF8F0] mt-0.5">Треки Клубу</div>
                    <div className="text-[9px] text-[#D4AF37] font-mono">Spiian Production</div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#C5A059]/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.youtube.com/@Brothers_UA1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-red-600/20 border border-red-500/40 text-[#F5EEDB] hover:bg-red-600/30 transition-all text-xs font-cinzel font-semibold tracking-wider flex items-center gap-1.5"
                  >
                    <span>YouTube Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@brothers_ua1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-[#101C3D]/80 border border-[#C5A059]/30 text-[#F5EEDB] hover:bg-[#101C3D] transition-all text-xs font-cinzel font-semibold tracking-wider flex items-center gap-1.5"
                  >
                    <span>TikTok</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://t.me/Brothers_UA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-[#229ED9]/20 border border-[#229ED9]/40 text-[#F5EEDB] hover:bg-[#229ED9]/30 transition-all text-xs font-cinzel font-semibold tracking-wider flex items-center gap-1.5"
                  >
                    <span>Telegram Клубу</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://discord.gg/A48XngUTRd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-[#5865F2]/20 border border-[#5865F2]/45 text-[#F5EEDB] hover:bg-[#5865F2]/30 transition-all text-xs font-cinzel font-semibold tracking-wider flex items-center gap-1.5"
                  >
                    <span>Discord Арена</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <span className="text-xs text-[#C5A059] font-mono">
                  BROTHERS MEDIA
                </span>
              </div>
            </TiltCard>
          </motion.div>

          {/* Card 2: Музичний Лейбл (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-5"
          >
            <TiltCard
              className="rounded-2xl dark-glass p-8 gold-border dark-glass-hover relative overflow-hidden flex flex-col justify-between min-h-[460px] h-full"
              maxTilt={8}
            >
              {/* Background Vinyl Visual */}
              <div className="absolute inset-0 z-0 opacity-30">
                <img
                  src="/images/gold_vinyl.jpg"
                  alt="Gold Vinyl Record"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/70 to-[#050814]/90" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#C5A059]/40 flex items-center justify-center text-[#D4AF37]">
                      <Music className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-cinzel font-semibold">
                        Sound & Culture
                      </span>
                      <h3 className="font-cinzel text-2xl font-bold text-[#FBF8F0] tracking-wide">
                        Музичний Лейбл
                      </h3>
                      <div className="text-[11px] text-[#D4AF37] font-mono mt-0.5">
                        Продюсування: <strong className="text-[#FBF8F0] font-semibold">Spiian Production</strong>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold tracking-wider">
                    OUT NOW
                  </div>
                </div>

                {/* Label Statement */}
                <div className="p-4 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 backdrop-blur-md mb-6">
                  <p className="text-base sm:text-lg text-[#F5EEDB] font-cormorant italic leading-relaxed">
                    «Власний лейбл клубу <strong className="text-[#FBF8F0] not-italic font-cinzel">Brothers</strong> на всіх музичних платформах під продюсуванням від <strong className="text-[#D4AF37] not-italic font-cinzel">Spiian Production</strong>.»
                  </p>
                </div>

                {/* Interactive Vinyl Audio Player */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#0B132B]/90 border border-[#C5A059]/35 shadow-xl relative">
                  <div className="flex items-center gap-4 mb-3">
                    <button
                      type="button"
                      className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.5)] flex-shrink-0 cursor-pointer group focus:outline-none"
                      onClick={toggleAnthem}
                      aria-label={isPlayingMusic ? 'Пауза гімну' : 'Слухати гімн «Брати після гри»'}
                      title={isPlayingMusic ? 'Пауза' : 'Слухати гімн «Брати після гри»'}
                    >
                      <img
                        src="/images/gold_vinyl.jpg"
                        alt="24k Gold Vinyl"
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover transition-transform ${
                          isPlayingMusic ? 'animate-spin' : 'group-hover:scale-105'
                        }`}
                        style={{ animationDuration: '3.5s' }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-[#050814] border border-[#D4AF37]" />
                      </div>
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-cinzel truncate font-bold">
                          «Брати після гри»
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[9px] font-mono text-[#FBF8F0]">
                          MP3
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A6A295] truncate">
                        Офіційний Гімн Brothers • Single #1 • Prod. by Spiian Production
                      </div>

                      {/* Canvas Frequency Visualizer */}
                      <canvas
                        ref={visualizerCanvasRef}
                        width={180}
                        height={24}
                        className="w-full h-6 mt-1.5 rounded bg-[#050814]/60 border border-[#C5A059]/20"
                      />
                    </div>

                    <button
                      onClick={toggleAnthem}
                      className="w-12 h-12 rounded-full gold-btn-primary flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer"
                      aria-label={isPlayingMusic ? 'Зупинити гімн' : 'Слухати гімн'}
                    >
                      {isPlayingMusic ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                  {/* Interactive Seekable Progress Bar */}
                  <div
                    onClick={handleSeek}
                    className="w-full bg-[#050814] h-2.5 rounded-full overflow-hidden border border-[#C5A059]/30 cursor-pointer relative group my-2"
                    title="Натисніть для перемотки треку"
                  >
                    <div
                      className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] h-full transition-all duration-150 relative"
                      style={{
                        width: `${duration ? (currentTime / duration) * 100 : 0}%`,
                      }}
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FBF8F0] shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>

                  {/* Audio Controls Bar: Timestamps & Quick Actions */}
                  <div className="flex items-center justify-between text-[11px] text-[#A6A295] pt-1">
                    <span className="font-mono text-[#D4AF37] font-medium">
                      {formatTime(currentTime)} / {formatTime(duration || 148)}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={restartTrack}
                        className="p-1 rounded text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer"
                        title="Почати спочатку"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={toggleMute}
                        className="p-1 rounded text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer"
                        title={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
                      >
                        {isMuted ? (
                          <VolumeX className="w-3.5 h-3.5 text-red-400" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        )}
                      </button>

                      <a
                        href="/audio/anthem.mp3"
                        download="Брати_після_гри_Brothers.mp3"
                        className="p-1 rounded text-[#A6A295] hover:text-[#D4AF37] transition-colors cursor-pointer flex items-center gap-1 text-[10px] font-cinzel"
                        title="Завантажити оригінальний трек у MP3"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>MP3</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-[#C5A059]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8B4A7]">
                <div className="flex flex-wrap items-center gap-2">
                  <span>Артист: <strong className="text-[#FBF8F0] font-cinzel">Lexor</strong></span>
                  <span className="text-[#C5A059]/50">•</span>
                  <span>Spotify • Apple Music • YouTube Music</span>
                  <span className="text-[#C5A059]/50">•</span>
                  <span className="text-[#D4AF37] font-cinzel font-semibold">Spiian Production</span>
                </div>
                <span className="font-cinzel text-[#D4AF37] font-semibold">
                  Офіційний реліз
                </span>
              </div>
            </TiltCard>
          </motion.div>

          {/* Card 3: Мобільний Додаток (12 cols) with Interactive Smartphone UI */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="lg:col-span-12 rounded-2xl dark-glass p-8 sm:p-10 gold-border dark-glass-hover relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-4">
                  <Smartphone className="w-4 h-4" />
                  <span>Digital Ecosystem</span>
                </div>

                <h3 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#FBF8F0] tracking-wide mb-4">
                  Мобільний Додаток
                </h3>

                <div className="p-4 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 backdrop-blur-md mb-6 inline-block">
                  <p className="text-lg sm:text-xl text-[#F5EEDB] font-cormorant italic leading-relaxed">
                    «Вся екосистема клубу у твоєму смартфоні.»
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#C4C0B3] font-light leading-relaxed mb-4 max-w-xl">
                  Офіційний мобільний застосунок клубу Brothers із повним функціоналом для команди та спільноти:
                </p>

                {/* 6 Key Modules of the Application */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6 max-w-xl">
                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">🗳️</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Збори на гру</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Голосування: хто буде / хто ні</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">💬</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Клубні Чати</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Для гравців та окремо для фанатів</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">📌</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Важлива інфо</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Новини, правила та оголошення</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">🎴</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Картки Гравців</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Детальні профілі, білди, статка</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">🏆</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Трофеї Клубу</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Зал слави та кубки турнірів</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25 flex items-center gap-2.5 shadow-sm">
                    <span className="text-base shrink-0">🔒</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold font-cinzel text-[#FBF8F0] truncate">Закритий Кабінет</div>
                      <div className="text-[9px] text-[#A6A295] truncate">Для тренерів та медіа-відділу</div>
                    </div>
                  </div>
                </div>

                {/* Interactive Real Phone Screen Selector Tabs */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-xs uppercase tracking-wider text-[#A6A295] mr-2 font-mono">
                    Екрани додатку:
                  </span>
                  {[
                    { id: 'hub', label: 'Матчдей Хаб & Збори', icon: Activity, desc: 'VPG UCFL Matchday & Збори' },
                    { id: 'roster', label: 'Склад Клубу (91 OVR)', icon: Users, desc: 'Ростер: Lexor, Gorchak, Hasfer' },
                    { id: 'player', label: 'Картка Гравця', icon: Sparkles, desc: 'Білди Pro Clubs: Nederfox 5★/5★' },
                    { id: 'splash', label: 'Сплеш-екран', icon: Shield, desc: 'Завантаження Хабу Синдикату' },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setPhoneTab(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                          phoneTab === tab.id
                            ? 'bg-[#D4AF37] text-[#050814] shadow-md scale-105'
                            : 'bg-[#101C3D] text-[#C5A059] border border-[#C5A059]/30 hover:border-[#D4AF37]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Description of Selected Screen */}
                <div className="p-4 rounded-xl bg-[#050814]/80 border border-[#C5A059]/25 mb-6 text-xs text-[#E0DCD1] transition-all">
                  {phoneTab === 'roster' ? (
                    <div>
                      <span className="font-cinzel text-[#D4AF37] font-bold block mb-1">
                        👥 АКТУАЛЬНИЙ РОСТЕР, ПРОФІЛІ ГРАВЦІВ ТА ТРОФЕЇ
                      </span>
                      Повний оновлений склад клубу <strong className="text-[#FBF8F0]">Brothers</strong>, детальні картки керівництва та лідерів: <strong className="text-[#FBF8F0]">Lexor_UA (#99, ЦЗ)</strong>, <strong className="text-[#FBF8F0]">BRS_gorchak_ua (#2, ЦЗ)</strong>, <strong className="text-[#FBF8F0]">BRS_Hasfer23 (#4, TikTok)</strong> та <strong className="text-[#FBF8F0]">BRS_luneek1 (#17, Streamer)</strong>, а також закритий кабінет для тренерського штабу та медіа-відділу.
                    </div>
                  ) : phoneTab === 'player' ? (
                    <div>
                      <span className="font-cinzel text-[#D4AF37] font-bold block mb-1">
                        ⚽ ДЕТАЛЬНИЙ ПРОФАЙЛ ГРАВЦЯ ТА ФІЗИЧНИЙ БІЛД
                      </span>
                      Повна статистика профілю: зріст, вага, робоча нога, показники <strong>5★ Skill Moves</strong> та <strong>5★ Weak Foot</strong>, архетипи (Finisher, Boss, Playmaker) та історія виступів у клубі.
                    </div>
                  ) : phoneTab === 'splash' ? (
                    <div>
                      <span className="font-cinzel text-[#D4AF37] font-bold block mb-1">
                        🛡️ ОФІЦІЙНИЙ ВХІД У ДОДАТОК BROTHERS
                      </span>
                      Сплеш-скрін завантаження з фірмовим гербом Brothers та швидким доступом до всіх клубних розділів.
                    </div>
                  ) : (
                    <div>
                      <span className="font-cinzel text-[#D4AF37] font-bold block mb-1">
                        ⚡ ЗБОРИ, МАТЧДЕЙ ХАБ ТА ЧАТИ
                      </span>
                      Голосування на гру у розділі «Збори» (хто буде / хто ні), живий розклад VPG UCFL (<span className="text-emerald-400 font-semibold">Active</span>: Brothers vs Arsenal), окремі чати для гравців та фанатів клубу, важлива інформація та правила.
                    </div>
                  )}
                </div>

                {/* Apple & Google Play Download Cluster */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Apple App Store Button */}
                    <a
                      href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group px-4 sm:px-5 py-3 rounded-xl bg-gradient-to-b from-[#101C3D] to-[#0A1227] hover:from-[#15234A] hover:to-[#0F1C3D] border border-[#C5A059]/40 hover:border-[#D4AF37] text-left flex items-center gap-3 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.25)] hover:scale-[1.02] cursor-pointer"
                      title="Завантажити у App Store"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#050814] border border-[#C5A059]/30 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37] transition-colors">
                        <AppleLogo className="w-5 h-5 text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                          Завантажити в
                        </div>
                        <div className="text-sm font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                          App Store
                        </div>
                      </div>
                    </a>

                    {/* Google Play / Play Market Button */}
                    <a
                      href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group px-4 sm:px-5 py-3 rounded-xl bg-gradient-to-b from-[#101C3D] to-[#0A1227] hover:from-[#15234A] hover:to-[#0F1C3D] border border-[#C5A059]/40 hover:border-[#D4AF37] text-left flex items-center gap-3 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.25)] hover:scale-[1.02] cursor-pointer"
                      title="Завантажити у Play Market"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#050814] border border-[#C5A059]/30 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37] transition-colors">
                        <GooglePlayLogo className="w-5 h-5" variant="color" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                          Завантажити в
                        </div>
                        <div className="text-sm font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                          Play Market
                        </div>
                      </div>
                    </a>

                    {onOpenAppModal && (
                      <button
                        onClick={onOpenAppModal}
                        className="group px-4 py-3 rounded-xl bg-[#050814] hover:bg-[#101C3D] border border-[#C5A059]/40 hover:border-[#D4AF37] text-left flex items-center gap-2.5 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:scale-[1.02] cursor-pointer"
                        title="Детальний огляд додатку та QR-код"
                      >
                        <Smartphone className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                            Огляд
                          </div>
                          <div className="text-sm font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                            QR & Інфо
                          </div>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Status Indicator */}
                  <div className="flex items-center gap-2 text-[11px] text-[#A6A295] font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Синхронізація з VPG Cyber Club • iOS 16+ та Android 12+</span>
                  </div>
                </div>
              </div>

              {/* Photorealistic iPhone 16 Pro UI Mockup with Real App Screenshot */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[325px]">
                  <IPhoneFrame
                    imgSrc={
                      phoneTab === 'roster'
                        ? '/images/app_screen_roster.jpg'
                        : phoneTab === 'player'
                        ? '/images/app_screen_player.jpg'
                        : phoneTab === 'splash'
                        ? '/images/app_screen_splash.jpg'
                        : '/images/app_screen_hub.jpg'
                    }
                    showDynamicIsland={false}
                    imgAlt="Brothers Real App Screen"
                    badge={
                      phoneTab === 'roster'
                        ? 'Склад Клубу • 91 OVR'
                        : phoneTab === 'player'
                        ? 'Картка Гравця • Pro Clubs'
                        : phoneTab === 'splash'
                        ? 'Вхід у Додаток • Brothers'
                        : 'Matchday Hub • Brothers'
                    }
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
