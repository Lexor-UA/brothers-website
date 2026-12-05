import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Smartphone, ChevronRight } from 'lucide-react';
import { AppleLogo, GooglePlayLogo, DiscordLogo } from './BrandLogos';

export default function Navbar({ onOpenAppModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Клуб', href: '#syndicate', index: 'I' },
    { name: 'Екосистема', href: '#empire', index: 'II' },
    { name: 'Арена', href: '#arena', index: 'III' },
    { name: 'Амстердам', href: '#amsterdam', index: 'IV' },
    { name: 'FAQ', href: '#faq', index: 'V' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050814]/95 backdrop-blur-xl py-2.5 sm:py-3 shadow-[0_15px_40px_rgba(0,0,0,0.9)] border-b border-[#C5A059]/25'
            : 'bg-gradient-to-b from-[#050814]/98 via-[#050814]/85 to-transparent backdrop-blur-md py-3 sm:py-4 lg:py-4.5 border-b border-[#C5A059]/15'
        }`}
      >
        {/* Subtle Luxury Top Hairline Gold Glow */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/35 to-transparent pointer-events-none" />

        {/* Subtle Luxury Bottom Hairline Gold Glow */}
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent pointer-events-none" />

        <div className="w-full max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between gap-3 sm:gap-4 lg:gap-6">
            
            {/* 1. Brand Crest & Name */}
            <a
              href="#"
              className="flex items-center gap-2.5 sm:gap-3.5 group cursor-pointer shrink-0 min-w-0"
              title="Головна сторінка Brothers"
            >
              <div className="relative shrink-0">
                {/* Gold Crest Outer Ring */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 2xl:w-16 2xl:h-16 rounded-full p-[2px] sm:p-[2.5px] bg-gradient-to-br from-[#FFE58F] via-[#D4AF37] to-[#88652F] shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-transform duration-300 group-hover:scale-105 shrink-0">
                  <div className="w-full h-full rounded-full bg-[#050814] flex items-center justify-center overflow-hidden border border-[#D4AF37]/45 shadow-inner">
                    <img
                      src="/logo.png"
                      alt="Brothers Crest"
                      width="64"
                      height="64"
                      decoding="async"
                      className="w-full h-full object-contain scale-120 transition-transform duration-300 group-hover:scale-125 drop-shadow-[0_2px_10px_rgba(212,175,55,0.5)]"
                    />
                  </div>
                </div>
                {/* Live Syndicate Pulse */}
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#050814] border border-[#C5A059] flex items-center justify-center shadow-md">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                </div>
              </div>

              <div className="flex flex-col text-left shrink-0">
                <span className="font-cinzel text-lg sm:text-xl lg:text-[22px] 2xl:text-2xl font-bold tracking-[0.14em] sm:tracking-[0.16em] text-transparent bg-clip-text bg-gradient-to-r from-[#FBF8F0] via-[#FFFFFF] to-[#EAE6DF] group-hover:from-[#D4AF37] group-hover:to-[#FBF8F0] transition-all leading-tight">
                  BROTHERS
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.24em] text-[#C5A059] uppercase font-semibold mt-0.5 flex items-center gap-1 sm:gap-1.5">
                  <span>UKRAINE</span>
                  <span className="text-[#D4AF37] text-[7px] sm:text-[8px]">✦</span>
                  <span>EST. 2025</span>
                </span>
              </div>
            </a>

            {/* 2. Grand Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-9 shrink-0">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative py-2 flex items-center gap-1.5 text-xs xl:text-[13px] 2xl:text-sm tracking-[0.12em] xl:tracking-[0.15em] uppercase text-[#D5D0C6] hover:text-[#FBF8F0] transition-colors font-cinzel font-semibold"
                >
                  <span className="text-[11px] text-[#C5A059] font-mono group-hover:text-[#D4AF37] transition-colors">
                    {link.index}.
                  </span>
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#C5A059] group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            {/* 3. Spacious & Prestigious Store & Discord Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 2xl:gap-3 shrink-0">
              
              {/* Official Discord Arena Badge */}
              <a
                href="https://discord.gg/A48XngUTRd"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex h-9 sm:h-9.5 2xl:h-10.5 px-3 sm:px-3.5 2xl:px-4 rounded-xl bg-gradient-to-b from-[#161E42] via-[#0D1430] to-[#050814] border border-[#C5A059]/45 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] items-center gap-2 text-[#FBF8F0] hover:text-[#D4AF37] transition-all duration-300 group cursor-pointer shadow-lg active:scale-95 shrink-0"
                title="Офіційний Discord Клубу (Вступ та Товарки)"
              >
                <DiscordLogo className="w-4 h-4 2xl:w-4.5 2xl:h-4.5 fill-current text-[#D4AF37] transition-transform group-hover:scale-110 shrink-0" />
                <span className="font-cinzel text-xs 2xl:text-[13px] font-bold tracking-wide text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                  Discord
                </span>
              </a>

              {/* Apple App Store Luxury Badge (hidden on mobile < md, shown on tablet & desktop) */}
              <a
                href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex h-9 sm:h-9.5 2xl:h-10.5 px-3 sm:px-3.5 2xl:px-4 rounded-xl bg-gradient-to-b from-[#101A38] via-[#0B1228] to-[#050814] border border-[#C5A059]/40 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] items-center gap-2 text-[#FBF8F0] hover:text-[#D4AF37] transition-all duration-300 group cursor-pointer shadow-lg active:scale-95 shrink-0"
                title="Завантажити в Apple App Store (iOS)"
              >
                <AppleLogo className="w-4 h-4 2xl:w-4.5 2xl:h-4.5 fill-current transition-transform group-hover:scale-110 shrink-0" />
                <span className="font-cinzel text-xs 2xl:text-[13px] font-bold tracking-wide text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                  App Store
                </span>
              </a>

              {/* Google Play / Play Market Luxury Badge (hidden on mobile < md, shown on tablet & desktop) */}
              <a
                href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex h-9 sm:h-9.5 2xl:h-10.5 px-3 sm:px-3.5 2xl:px-4 rounded-xl bg-gradient-to-b from-[#101A38] via-[#0B1228] to-[#050814] border border-[#C5A059]/40 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] items-center gap-2 text-[#FBF8F0] hover:text-[#D4AF37] transition-all duration-300 group cursor-pointer shadow-lg active:scale-95 shrink-0"
                title="Завантажити в Play Market (Android)"
              >
                <GooglePlayLogo className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 transition-transform group-hover:scale-110 shrink-0" variant="color" />
                <span className="font-cinzel text-xs 2xl:text-[13px] font-bold tracking-wide text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                  Play Market
                </span>
              </a>

              {/* Mobile Single Gold App Button (visible on mobile < md) */}
              <button
                onClick={onOpenAppModal}
                className="md:hidden flex items-center gap-1.5 sm:gap-2 h-9 px-2.5 sm:px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#8C6D23] text-[#050814] font-cinzel font-bold text-xs tracking-wider shadow-lg active:scale-95 cursor-pointer shrink-0"
                title="Огляд додатку Brothers"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#050814] shrink-0" />
                <span className="text-[11px] sm:text-xs">Додаток</span>
              </button>

              {/* Mobile & Tablet Drawer Menu Toggle (< lg) */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-[#0B132B]/90 border border-[#C5A059]/30 text-[#D4AF37] hover:text-[#FBF8F0] hover:border-[#D4AF37] transition-all focus:outline-none cursor-pointer shrink-0"
                aria-label="Перемикач меню"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Navigation (< lg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[58px] sm:top-[66px] z-40 bg-[#050814]/98 backdrop-blur-2xl border-b border-[#C5A059]/30 shadow-2xl lg:hidden px-5 sm:px-8 py-5 max-h-[calc(100vh-70px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-3.5 max-w-lg mx-auto">
              <div className="pb-2.5 border-b border-[#C5A059]/15 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-cinzel font-semibold">
                  Навігація Клубу
                </span>
                <span className="text-[10px] text-white/50 font-mono">PRO CLUBS</span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-[#0B132B]/50 border border-[#C5A059]/15 text-[#EAE6DF] hover:text-[#D4AF37] hover:border-[#C5A059]/40 transition-all font-cinzel tracking-wider text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#C5A059] font-mono">
                      {link.index}.
                    </span>
                    <span>{link.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                </a>
              ))}

              <div className="pt-2 space-y-2.5">
                <a
                  href="https://discord.gg/A48XngUTRd"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#141E46] via-[#0E1636] to-[#141E46] border border-[#D4AF37]/50 hover:border-[#D4AF37] flex items-center justify-center gap-2.5 text-xs font-cinzel font-bold text-[#FBF8F0] shadow-md transition-all active:scale-95"
                >
                  <DiscordLogo className="w-4 h-4 fill-current text-[#D4AF37]" />
                  <span>Discord Арена (Вступ & Товарки)</span>
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 rounded-xl bg-[#0B132B] border border-[#C5A059]/40 hover:border-[#D4AF37] flex items-center justify-center gap-2 text-xs font-cinzel font-semibold text-[#FBF8F0] shadow-md transition-all active:scale-95"
                  >
                    <AppleLogo className="w-4 h-4 fill-current text-[#FBF8F0]" />
                    <span>App Store</span>
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 rounded-xl bg-[#0B132B] border border-[#C5A059]/40 hover:border-[#D4AF37] flex items-center justify-center gap-2 text-xs font-cinzel font-semibold text-[#FBF8F0] shadow-md transition-all active:scale-95"
                  >
                    <GooglePlayLogo className="w-4 h-4" variant="color" />
                    <span>Play Market</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

