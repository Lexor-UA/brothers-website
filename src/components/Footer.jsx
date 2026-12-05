import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AppleLogo, GooglePlayLogo, DiscordLogo } from './BrandLogos';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    {
      name: 'YouTube',
      label: '@Brothers_UA1',
      href: 'https://www.youtube.com/@Brothers_UA1',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      hoverColor: 'hover:text-red-500 hover:border-red-500/50',
    },
    {
      name: 'TikTok',
      label: '@brothers_ua1',
      href: 'https://www.tiktok.com/@brothers_ua1',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.54c-.01 2.37-.8 4.75-2.45 6.44-1.92 2.01-4.79 2.94-7.54 2.45-3.08-.52-5.74-2.87-6.52-5.89-.92-3.48.51-7.29 3.5-9.15 1.57-.99 3.48-1.39 5.32-1.12v4.13c-.94-.28-1.99-.21-2.88.23-1.07.51-1.84 1.57-1.98 2.75-.24 1.54.67 3.12 2.12 3.65 1.48.56 3.23.11 4.25-1.07.52-.59.81-1.37.81-2.16V.02h-.13z"/>
        </svg>
      ),
      hoverColor: 'hover:text-cyan-400 hover:border-cyan-400/50',
    },
    {
      name: 'Telegram',
      label: '@Brothers_UA',
      href: 'https://t.me/Brothers_UA',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.536-.196 1.006.128.832.941z"/>
        </svg>
      ),
      hoverColor: 'hover:text-[#229ED9] hover:border-[#229ED9]/50',
    },
    {
      name: 'Discord',
      label: 'Discord Арена Клубу',
      href: 'https://discord.gg/A48XngUTRd',
      icon: <DiscordLogo className="w-5 h-5 fill-current" />,
      hoverColor: 'hover:text-[#5865F2] hover:border-[#5865F2]/60',
    },
    {
      name: 'App Store',
      label: 'App Store (iOS)',
      href: 'https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk',
      icon: <AppleLogo className="w-5 h-5 fill-current" />,
      hoverColor: 'hover:text-[#D4AF37] hover:border-[#D4AF37]/50',
    },
    {
      name: 'Play Market',
      label: 'Play Market (Android)',
      href: 'https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share',
      icon: <GooglePlayLogo className="w-5 h-5" variant="color" />,
      hoverColor: 'hover:border-[#00e676]/50',
    },
  ];

  return (
    <footer className="relative bg-[#03060F] border-t border-[#C5A059]/25 pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#C5A059]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Centered Crest Logo */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Прокрутити на початок сторінки"
          className="relative mb-6 group cursor-pointer focus:outline-none"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-[#D4AF37] via-[#C5A059] to-[#4A3418] shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-transform duration-500 group-hover:scale-105">
            <div className="w-full h-full rounded-full bg-[#050814] flex items-center justify-center p-2">
              <img
                src="/logo.png"
                alt="Brothers Official Crest"
                width="104"
                height="104"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </button>

        {/* Club Name & Motto */}
        <h3 className="font-cinzel text-3xl sm:text-4xl font-bold tracking-[0.2em] text-[#FBF8F0] mb-2 uppercase">
          BROTHERS
        </h3>
        <p className="font-cormorant text-lg italic text-[#D4AF37] tracking-wider mb-8">
          «Virtus et Fraternitas — Клуб, що створює власну спадщину»
        </p>

        {/* Social Links Icons */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 mb-8 flex-wrap">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3.5 rounded-full bg-[#0B132B]/80 border border-[#C5A059]/30 text-[#D5D0C6] ${social.hoverColor} transition-all duration-300 shadow-lg hover:scale-110 flex items-center justify-center group`}
              aria-label={social.name}
              title={`${social.name}: ${social.label || ''}`}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Direct App Store & Google Play Quick Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
          <a
            href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-4 py-2.5 rounded-xl bg-[#0B132B]/90 hover:bg-[#121E42] border border-[#C5A059]/30 hover:border-[#D4AF37] text-left flex items-center gap-3 transition-all duration-300 shadow-md hover:scale-105"
            title="Завантажити у App Store"
          >
            <AppleLogo className="w-5 h-5 text-[#FBF8F0] group-hover:text-[#D4AF37] transition-colors" />
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                Завантажити в
              </span>
              <span className="text-xs font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                App Store
              </span>
            </div>
          </a>

          <a
            href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-4 py-2.5 rounded-xl bg-[#0B132B]/90 hover:bg-[#121E42] border border-[#C5A059]/30 hover:border-[#D4AF37] text-left flex items-center gap-3 transition-all duration-300 shadow-md hover:scale-105"
            title="Завантажити у Play Market"
          >
            <GooglePlayLogo className="w-4 h-4" variant="color" />
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-wider text-[#A6A295] font-mono leading-none mb-1">
                Завантажити в
              </span>
              <span className="text-xs font-bold text-[#FBF8F0] font-cinzel tracking-wide leading-none group-hover:text-[#D4AF37] transition-colors">
                Play Market
              </span>
            </div>
          </a>
        </div>

        {/* Internal Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-cinzel tracking-[0.16em] uppercase text-[#A6A295] mb-12">
          <a href="#syndicate" className="hover:text-[#D4AF37] transition-colors">
            Клуб
          </a>
          <a href="#empire" className="hover:text-[#D4AF37] transition-colors">
            Екосистема
          </a>
          <a href="#arena" className="hover:text-[#D4AF37] transition-colors">
            Арена
          </a>
          <a href="#amsterdam" className="hover:text-[#D4AF37] transition-colors">
            Амстердам
          </a>
          <a href="#faq" className="hover:text-[#D4AF37] transition-colors">
            FAQ
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent mb-8" />

        {/* Exact Copyright String with safe padding from floating audio button */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full text-xs text-[#8A8679] gap-4 sm:pl-36 pb-6 sm:pb-0">
          <div className="font-mono text-center sm:text-left">
            © 2025–2026 Brothers. EST. 2025 | UCFL & VPG
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-cinzel tracking-widest text-[#C5A059] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <span>ВГОРУ</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
