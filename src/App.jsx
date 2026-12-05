import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Syndicate from './components/Syndicate';
import Empire from './components/Empire';
import Arena from './components/Arena';
import Amsterdam from './components/Amsterdam';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import initialClubStats from './data/clubStats.json';
import { Volume2, VolumeX } from 'lucide-react';

const AppModal = lazy(() => import('./components/AppModal'));

export default function App() {
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [ambientAudioOn, setAmbientAudioOn] = useState(false);
  const [clubStats, setClubStats] = useState(initialClubStats);

  const audioCtxRef = useRef(null);
  const noiseSourceRef = useRef(null);
  const filterNodeRef = useRef(null);
  const gainNodeRef = useRef(null);

  // Live stats sync directly from GitHub Raw CDN (0 Netlify build credits used!) with local fallback
  useEffect(() => {
    let cancelled = false;
    const LIVE_STATS_URLS = [
      'https://raw.githubusercontent.com/Lexor-UA/brothers-website/main/public/data/club-stats.json',
      '/data/club-stats.json',
    ];

    (async () => {
      for (const url of LIVE_STATS_URLS) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const fresh = await res.json();
          if (!cancelled && fresh?.updatedAt && fresh?.roster?.length) {
            setClubStats((prev) =>
              !prev?.updatedAt || new Date(fresh.updatedAt) >= new Date(prev.updatedAt)
                ? fresh
                : prev
            );
            break;
          }
        } catch {
          // try fallback source
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const stopAmbientNodes = () => {
    if (noiseSourceRef.current) {
      try {
        noiseSourceRef.current.stop();
        noiseSourceRef.current.disconnect();
      } catch {
        // ignore
      }
      noiseSourceRef.current = null;
    }
    if (filterNodeRef.current) {
      try {
        filterNodeRef.current.disconnect();
      } catch {
        // ignore
      }
      filterNodeRef.current = null;
    }
    if (gainNodeRef.current) {
      try {
        gainNodeRef.current.disconnect();
      } catch {
        // ignore
      }
      gainNodeRef.current = null;
    }
  };

  // Gentle atmospheric audio synthesiser (warm vinyl fireplace crackle)
  const toggleAmbientSound = () => {
    if (!ambientAudioOn) {
      try {
        stopAmbientNodes();
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = audioCtxRef.current || new AudioContext();
        audioCtxRef.current = ctx;

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = Math.random() < 0.002 ? Math.random() * 0.4 : white * 0.012;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start(0);
        noiseSourceRef.current = whiteNoise;
        filterNodeRef.current = filter;
        gainNodeRef.current = gainNode;
        setAmbientAudioOn(true);
      } catch (e) {
        console.error('Audio initialization error:', e);
      }
    } else {
      stopAmbientNodes();
      setAmbientAudioOn(false);
    }
  };

  useEffect(() => {
    return () => {
      stopAmbientNodes();
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050814] text-[#EAE6DF] font-sans selection:bg-[#C5A059] selection:text-[#050814]">
      {/* Background Gold Embers / Dust */}
      <ParticleBackground />

      {/* Floating Ambient Atmosphere Audio Toggle */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          type="button"
          onClick={toggleAmbientSound}
          aria-label={ambientAudioOn ? 'Вимкнути атмосферний звук' : 'Увімкнути атмосферу клубу'}
          className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full dark-glass gold-border text-xs font-cinzel tracking-wider text-[#D4AF37] hover:text-[#FBF8F0] hover:border-[#D4AF37] transition-all shadow-xl cursor-pointer"
          title={ambientAudioOn ? 'Вимкнути атмосферний звук' : 'Увімкнути атмосферу клубу'}
        >
          {ambientAudioOn ? (
            <>
              <Volume2 className="w-4 h-4 text-[#D4AF37] animate-pulse" />
              <span className="hidden sm:inline">Атмосфера: Увімкнено</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-[#A6A295]" />
              <span className="hidden sm:inline">Атмосфера клубу</span>
            </>
          )}
        </button>
      </div>

      {/* Header Navigation */}
      <Navbar onOpenAppModal={() => setIsAppModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Hero clubStats={clubStats} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 2. Клуб Brothers (Про клуб, Керівництво, Склад та Тактика) */}
        <Syndicate
          onOpenAppModal={() => setIsAppModalOpen(true)}
          clubStats={clubStats}
        />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 3. Екосистема (Медіа, Музичний Лейбл та Додаток) */}
        <Empire onOpenAppModal={() => setIsAppModalOpen(true)} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 4. Зала Слави, Кубки та Ліги */}
        <Arena clubStats={clubStats} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 5. Шлях до Амстердама */}
        <Amsterdam clubStats={clubStats} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 6. FAQ */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* App Download Modal */}
      {isAppModalOpen && (
        <Suspense fallback={null}>
          <AppModal
            isOpen={isAppModalOpen}
            onClose={() => setIsAppModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
