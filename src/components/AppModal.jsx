import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import IPhoneFrame from './IPhoneFrame';
import { AppleLogo, GooglePlayLogo } from './BrandLogos';

export default function AppModal({ isOpen, onClose }) {
  const [activeScreen, setActiveScreen] = useState('hub');
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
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
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl rounded-3xl dark-glass p-6 sm:p-8 gold-border-glow shadow-[0_25px_80px_rgba(0,0,0,0.9)] z-10 overflow-hidden text-left my-8"
        >
          {/* Top Gold Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          {/* Close button */}
          <button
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
                  imgSrc={
                    activeScreen === 'roster'
                      ? '/images/app_screen_roster.jpg'
                      : activeScreen === 'lexor'
                      ? '/images/app_player_lexor.jpg'
                      : activeScreen === 'tripik'
                      ? '/images/app_player_tripik.jpg'
                      : activeScreen === 'youngchampion'
                      ? '/images/app_player_youngchampion.jpg'
                      : activeScreen === 'hasfer'
                      ? '/images/app_player_hasfer.jpg'
                      : activeScreen === 'bogdanych'
                      ? '/images/app_player_bogdanych.jpg'
                      : activeScreen === 'hallowed_bread'
                      ? '/images/app_player_hallowed_bread.jpg'
                      : activeScreen === 'lunnek'
                      ? '/images/app_player_lunnek.jpg'
                      : activeScreen === 'gorchak'
                      ? '/images/app_player_gorchak.jpg'
                      : activeScreen === 'ethe'
                      ? '/images/app_player_ethe.jpg'
                      : activeScreen === 'kirillpeltik'
                      ? '/images/app_player_kirillpeltik.jpg'
                      : activeScreen === 'tka4uk'
                      ? '/images/app_player_tka4uk.jpg'
                      : activeScreen === 'karteron'
                      ? '/images/app_player_karteron.jpg'
                      : activeScreen === 'winner91'
                      ? '/images/app_player_winner91.jpg'
                      : activeScreen === 'vestern'
                      ? '/images/app_player_vestern.jpg'
                      : activeScreen === 'andrew'
                      ? '/images/app_player_andrew.jpg'
                      : activeScreen === 'sirious'
                      ? '/images/app_player_sirious.jpg'
                      : activeScreen === 'player'
                      ? '/images/app_screen_player.jpg'
                      : activeScreen === 'splash'
                      ? '/images/app_screen_splash.jpg'
                      : '/images/app_screen_hub.jpg'
                  }
                  showDynamicIsland={false}
                  imgAlt="Brothers Real App Interface"
                />
              </div>

              {/* Screen selector mini-tabs */}
              <div className="flex flex-wrap items-center justify-center gap-1 mt-3 max-w-[310px]">
                {[
                  { id: 'hub', label: 'Хаб' },
                  { id: 'roster', label: 'Склад' },
                  { id: 'lexor', label: 'Lexor' },
                  { id: 'tripik', label: 'Tripik' },
                  { id: 'youngchampion', label: 'Young' },
                  { id: 'hasfer', label: 'Hasfer' },
                  { id: 'bogdanych', label: 'Bogdanych' },
                  { id: 'hallowed_bread', label: 'Hallowed' },
                  { id: 'lunnek', label: 'Lunnek' },
                  { id: 'gorchak', label: 'Gorchak' },
                  { id: 'kirillpeltik', label: 'Peltik' },
                  { id: 'tka4uk', label: 'Tka4uk' },
                  { id: 'karteron', label: 'Karteron' },
                  { id: 'winner91', label: 'Winner91' },
                  { id: 'vestern', label: 'Vestern' },
                  { id: 'ethe', label: 'Ethe' },
                  { id: 'andrew', label: 'Andrew' },
                  { id: 'sirious', label: 'Sirious' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveScreen(s.id)}
                    className={`px-1.5 py-0.5 rounded text-[8.5px] font-mono tracking-wider transition-all cursor-pointer ${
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

                <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0] tracking-wide mb-1">
                  Мобільний Додаток Brothers
                </h3>
                <p className="font-cormorant text-base sm:text-lg italic text-[#D4AF37] mb-5">
                  «Вся екосистема клубу у твоєму смартфоні»
                </p>

                {/* Key Features from the Real App */}
                <div className="space-y-2 mb-6 text-xs text-[#E0DCD1]">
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
                    <span><strong>Важлива інформація:</strong> Новини, оголошення та правила VPG</span>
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

                {/* Download Platforms Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5 mt-6">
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
                  Brothers Digital Syndicate • VPG Verified App
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
