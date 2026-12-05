import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Syndicate from './components/Syndicate';
import Empire from './components/Empire';
import Arena from './components/Arena';
import Amsterdam from './components/Amsterdam';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import { Volume2, VolumeX } from 'lucide-react';

const AppModal = lazy(() => import('./components/AppModal'));

export default function App() {
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [ambientAudioOn, setAmbientAudioOn] = useState(false);
  const [audioCtx, setAudioCtx] = useState(null);

  // Gentle atmospheric audio synthesiser (warm vinyl fireplace crackle)
  const toggleAmbientSound = () => {
    if (!ambientAudioOn) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = audioCtx || new AudioContext();
        setAudioCtx(ctx);

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        // Generate warm soft vinyl ambient noise buffer
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (Math.random() < 0.002 ? (Math.random() * 0.4) : white * 0.012);
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // Warm lowpass filter (muffled fireplace & vinyl crackle)
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start(0);
        window._ambientNoiseSource = whiteNoise;
        window._ambientGain = gainNode;
        setAmbientAudioOn(true);
      } catch (e) {
        console.error('Audio initialization error:', e);
      }
    } else {
      if (window._ambientNoiseSource) {
        try {
          window._ambientNoiseSource.stop();
        } catch {
          // ignore if already stopped
        }
      }
      setAmbientAudioOn(false);
    }
  };

  // Cleanup audio resources on unmount
  useEffect(() => {
    return () => {
      if (window._ambientNoiseSource) {
        try {
          window._ambientNoiseSource.stop();
        } catch {
          // ignore
        }
      }
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch {
          // ignore
        }
      }
    };
  }, [audioCtx]);

  return (
    <div className="relative min-h-screen bg-[#050814] text-[#EAE6DF] font-sans selection:bg-[#C5A059] selection:text-[#050814]">
      {/* Background Gold Embers / Dust */}
      <ParticleBackground />

      {/* Floating Ambient Atmosphere Audio Toggle */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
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
        <Hero />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 2. The Syndicate (Про клуб та Керівництво) */}
        <Syndicate onOpenAppModal={() => setIsAppModalOpen(true)} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 3. The Empire (Медіа та Екосистема) */}
        <Empire onOpenAppModal={() => setIsAppModalOpen(true)} />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 4. The Arena (Досягнення та Ліги) */}
        <Arena />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 5. The Ultimate Goal (Шлях до Амстердаму) */}
        <Amsterdam />

        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        </div>

        {/* 6. Knowledge Hub & FAQ (Питання та Відповіді) */}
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
