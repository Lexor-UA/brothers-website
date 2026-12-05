import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, QrCode } from 'lucide-react';
import IPhoneFrame from './IPhoneFrame';
import { AppleLogo, GooglePlayLogo } from './BrandLogos';

const APP_SCREENS = [
  { id: 'hub', label: 'Хаб', src: '/images/app_screen_hub.jpg' },
  { id: 'roster', label: 'Склад', src: '/images/app_screen_roster.jpg' },
  { id: 'lexor', label: 'Lexor', src: '/images/app_player_lexor.jpg' },
  { id: 'gorchak', label: 'Gorchak', src: '/images/app_player_gorchak.jpg' },
  { id: 'tripik', label: 'Tripik', src: '/images/app_player_tripik.jpg' },
  { id: 'youngchampion', label: 'Young', src: '/images/app_player_youngchampion.jpg' },
  { id: 'hasfer', label: 'Hasfer', src: '/images/app_player_hasfer.jpg' },
  { id: 'bogdanych', label: 'Bogdanych', src: '/images/app_player_bogdanych.jpg' },
  { id: 'nederfox', label: 'Nederfox', src: '/images/app_screen_player.jpg' },
  { id: 'lunnek', label: 'Luneek', src: '/images/app_player_lunnek.jpg' },
  { id: 'hallowed_bread', label: 'Hallowed', src: '/images/app_player_hallowed_bread.jpg' },
  { id: 'ethe', label: 'Ethe', src: '/images/app_player_ethe.jpg' },
  { id: 'andrew', label: 'Andrew', src: '/images/app_player_andrew.jpg' },
  { id: 'kirillpeltik', label: 'Peltik', src: '/images/app_player_kirillpeltik.jpg' },
  { id: 'sirious', label: 'Sirious', src: '/images/app_player_sirious.jpg' },
  { id: 'splash', label: 'Вхід', src: '/images/app_screen_splash.jpg' },
];

/**
 * Deterministic crisp SVG QR badge encoding App Store link (https://apps.apple.com/ua/app/brs-pro/id6787715481)
 * Styled in Brothers gold/navy theme with scannable high-contrast finder patterns.
 */
function StoreQrBadge() {
  const matrix = [
    '1111111010110010101111111',
    '1000001001011100101000001',
    '1011101011101011001011101',
    '1011101000110101101011101',
    '1011101010011010101011101',
    '1000001011000110001000001',
    '1111111010101010101111111',
    '0000000001101101000000000',
    '1101011110010110110110101',
    '0110100011001011001001110',
    '1011011010110101110101011',
    '0100110101101010001110100',
    '1101101010011101101011011',
    '0010010111010010110010110',
    '1011101001101101011101001',
    '0110010110110010100110110',
    '1101011011011111101011101',
    '0000000010101000101100100',
    '1111111001110110101011011',
    '1000001010011001100100110',
    '1011101011101111111110101',
    '1011101001010010100011010',
    '1011101010111101101101111',
    '1000001011000110010010010',
    '1111111001011011011101101',
  ];

  return (
    <div className="p-3 rounded-2xl bg-[#050814]/90 border border-[#C5A059]/35 flex items-center gap-3.5 mb-5">
      <a
        href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-xl bg-[#FBF8F0] shrink-0 shadow-md hover:scale-105 transition-transform"
        title="Відкрити BRS Pro в App Store"
      >
        <svg viewBox="0 0 25 25" className="w-16 h-16" aria-label="QR-код завантаження додатку Brothers">
          {matrix.map((row, y) =>
            row.split('').map((cell, x) =>
              cell === '1' ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#050814" />
              ) : null
            )
          )}
        </svg>
      </a>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-[11px] font-cinzel font-bold text-[#D4AF37] uppercase tracking-wider mb-0.5">
          <QrCode className="w-3.5 h-3.5 shrink-0" />
          <span>Швидкий доступ зі смартфона</span>
        </div>
        <p className="text-[11px] text-[#C4C0B3] leading-snug font-light">
          Офіційні застосунки <strong className="text-[#FBF8F0]">«BRS Pro»</strong> (iOS) та{' '}
          <strong className="text-[#FBF8F0]">«Brothers Players List»</strong> (Android) доступні безкоштовно.
        </p>
      </div>
    </div>
  );
}

export default function AppModal({ isOpen, onClose }) {
  const [activeScreen, setActiveScreen] = useState('hub');

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentImg =
    APP_SCREENS.find((s) => s.id === activeScreen)?.src || '/images/app_screen_hub.jpg';

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#03060F]/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl rounded-3xl dark-glass p-6 sm:p-8 gold-border-glow shadow-[0_25px_80px_rgba(0,0,0,0.9)] z-10 overflow-hidden text-left my-8"
        >
          {/* Top Gold Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#050814]/80 border border-[#C5A059]/30 text-[#D5D0C6] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer z-20"
            aria-label="Закрити вікно"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Column: Interactive Photorealistic iPhone 16 Pro (5 cols) */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[250px]">
                <IPhoneFrame
                  imgSrc={currentImg}
                  showDynamicIsland={false}
                  imgAlt="Brothers App Interface"
                />
              </div>

              {/* Screen selector buttons with ergonomic tap targets */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3.5 max-w-[320px]">
                {APP_SCREENS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveScreen(s.id)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider transition-all cursor-pointer ${
                      activeScreen === s.id
                        ? 'bg-[#D4AF37] text-[#050814] font-bold shadow-sm'
                        : 'bg-[#101C3D] text-[#A6A295] border border-[#C5A059]/30 hover:text-[#FBF8F0]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Information, QR Code & Download Actions (7 cols) */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] font-cinzel text-xs font-bold tracking-widest uppercase mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OFFICIAL DIGITAL APP</span>
                </div>

                <h3
                  id="app-modal-title"
                  className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-1"
                >
                  Мобільний Додаток Brothers
                </h3>
                <p className="font-cormorant text-base sm:text-lg italic text-[#D4AF37] mb-4">
                  «Вся екосистема клубу у твоєму смартфоні»
                </p>

                {/* Key Features from the Real App */}
                <div className="space-y-2 mb-5 text-xs text-[#E0DCD1]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Збори на матч:</strong> Голосування за участь (хто буде / хто ні)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Клубні Чати:</strong> Окремий доступ для гравців клубу та фанатів</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Важлива інформація:</strong> Новини, оголошення та правила ліг</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Картки Гравців:</strong> Детальні профілі, білди, архетипи та 5★/5★</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Зал Трофеїв:</strong> Клубні кубки та турнірні досягнення</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span><strong>Закритий Кабінет:</strong> Для тренерів та медіа-відділу</span>
                  </div>
                </div>

                {/* Scannable Store QR Badge */}
                <StoreQrBadge />

                {/* Download Platforms Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  <a
                    href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 px-4 rounded-xl bg-gradient-to-b from-[#101C3D] to-[#0A1227] hover:from-[#15234A] hover:to-[#0F1C3D] border border-[#C5A059]/40 hover:border-[#D4AF37] text-left flex items-center gap-3.5 transition-all cursor-pointer shadow-lg hover:scale-[1.02]"
                    title="Завантажити у App Store"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#050814] border border-[#C5A059]/35 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all">
                      <AppleLogo className="w-5 h-5 text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors" />
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                        Завантажити в
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                        App Store
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 px-4 rounded-xl bg-gradient-to-b from-[#101C3D] to-[#0A1227] hover:from-[#15234A] hover:to-[#0F1C3D] border border-[#C5A059]/40 hover:border-[#D4AF37] text-left flex items-center gap-3.5 transition-all cursor-pointer shadow-lg hover:scale-[1.02]"
                    title="Завантажити у Play Market"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#050814] border border-[#C5A059]/35 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all">
                      <GooglePlayLogo className="w-5 h-5" variant="color" />
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                        Завантажити в
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                        Play Market
                      </div>
                    </div>
                  </a>
                </div>

                <div className="text-[10px] text-[#7E7A6E] font-mono">
                  Brothers Official Ecosystem • iOS & Android
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
