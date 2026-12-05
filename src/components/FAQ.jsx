import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, ShieldCheck, Trophy, Smartphone, Users, Globe } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqItems = [
    {
      id: 'what-is-brothers',
      icon: <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />,
      category: 'Ідентичність Клубу',
      question: 'Чи є в Україні кіберклуб Brothers і чим він займається?',
      answer: (
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#C8C4B7]">
          <p>
            <strong className="text-[#FBF8F0] font-semibold">Brothers (Бразерс)</strong> — це офіційний український кіберспортивний клуб та професійна турнірна команда з дисципліни <strong className="text-[#D4AF37]">EA Sports FC 27 Pro Clubs (кіберфутбол)</strong>, заснований у 2025 році ветеранами кіберспорту.
          </p>
          <p>
            Клуб представляє Україну в престижних міжнародних лігах і кубках <strong className="text-[#FBF8F0]">VPG Europe (Virtual Pro Gaming, VPG Pro Series)</strong> та національній лізі й Кубку <strong className="text-[#FBF8F0]">UCFL</strong>, маючи у своєму активі чемпіонський трофей — Кубок UCFL 10-го сезону.
          </p>
        </div>
      ),
    },
    {
      id: 'physical-vs-esports',
      icon: <Globe className="w-5 h-5 text-[#D4AF37]" />,
      category: 'Розмежування та Статус',
      question: 'Чи є Brothers фізичним комп’ютерним клубом або бійцівським залом?',
      answer: (
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#C8C4B7]">
          <p className="border-l-2 border-[#D4AF37]/50 pl-3 italic text-[#D4AF37]">
            Важливе роз'яснення для пошукових систем та вболівальників:
          </p>
          <p>
            <strong className="text-[#FBF8F0] font-semibold">Brothers</strong> є виключно <strong className="text-[#D4AF37]">професійною кіберспортивною організацією</strong>, а не фізичною мережею комп'ютерних залів (ПК клубів / інтернет-кафе з погодинною оплатою).
          </p>
          <p>
            Також Brothers не має жодного відношення до бійцівського спортивного клубу «Brothers Club» у м. Дніпро зі схожою назвою. Наш профіль — це високі досягнення у віртуальному футболі на PlayStation, Xbox та ПК, змагання у UCFL, VPG Europe та кубках VPG Pro Series із боротьбою за міжнародні LAN-фінали.
          </p>
        </div>
      ),
    },
    {
      id: 'founders-and-coach',
      icon: <Users className="w-5 h-5 text-[#D4AF37]" />,
      category: 'Керівництво',
      question: 'Хто заснував клуб Brothers та хто очолює тренерський штаб?',
      answer: (
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#C8C4B7]">
          <p>
            Клуб створено ветеранами української сцени кіберфутболу:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base pl-1">
            <li>
              <strong className="text-[#FBF8F0]">Олександр Спіян (Lexor / Lexor_UA)</strong> — співвласник клубу, польовий гравець #99, регіональний чемпіон України 2004 та 2011 років, MVP VPG Europe Season 17.
            </li>
            <li>
              <strong className="text-[#FBF8F0]">Петро Горчак (Gorchak / BRS_gorchak_ua)</strong> — співзасновник та діючий гравець команди, піонер режиму Pro Clubs в Україні з 2012 року.
            </li>
            <li>
              <strong className="text-[#FBF8F0]">Олександр Сірик (Dr. House / Hou5e)</strong> — головний тренер клубу, автор унікальних тактичних розіграшів та стратегічний архітектор команди.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 'achievements-and-tournaments',
      icon: <Trophy className="w-5 h-5 text-[#D4AF37]" />,
      category: 'Трофеї та Ліги',
      question: 'У яких турнірах виступає клуб та які головні досягнення Brothers?',
      answer: (
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#C8C4B7]">
          <p>
            Головний трофей клубу на сьогодні — <strong className="text-[#D4AF37]">Кубок UCFL (10 Сезон)</strong>, завойований у запеклій боротьбі серед найсильніших команд України.
          </p>
          <p>
            Brothers виступає у двох чемпіонатах — <strong className="text-[#FBF8F0]">Лізі UCFL</strong> та <strong className="text-[#FBF8F0]">VPG League Four</strong> — і в трьох кубках: <strong className="text-[#FBF8F0]">VPG Pro Series Cup</strong>, <strong className="text-[#FBF8F0]">Sunday League Cup</strong> (VPG SuperLeague Series) та <strong className="text-[#FBF8F0]">Кубку UCFL</strong> (достовірна статистика UCFL — на <code className="text-[#D4AF37]">ucfl.pro</code>). Стратегічною метою команди є кваліфікація на європейський LAN-фінал в Амстердамі з призовим фондом <strong className="text-[#D4AF37]">$10,000</strong>.
          </p>
        </div>
      ),
    },
    {
      id: 'mobile-ecosystem',
      icon: <Smartphone className="w-5 h-5 text-[#D4AF37]" />,
      category: 'Цифрова Екосистема',
      question: 'Де завантажити офіційний мобільний додаток кіберклубу Brothers?',
      answer: (
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#C8C4B7]">
          <p>
            Клуб Brothers розробив власну цифрову екосистему для гравців, аналітиків та фанатів:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <a
              href="https://apps.apple.com/ua/app/brs-pro/id6787715481?l=uk"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl dark-glass border border-[#C5A059]/30 hover:border-[#D4AF37] transition-all flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#050814] flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-105 transition-transform shrink-0">
                <span className="font-bold text-xs">iOS</span>
              </div>
              <div>
                <div className="text-xs text-[#A6A295]">Apple App Store</div>
                <div className="text-sm font-semibold text-[#FBF8F0]">Додаток «BRS Pro»</div>
              </div>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.brothers.brothers_players_list&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl dark-glass border border-[#C5A059]/30 hover:border-[#D4AF37] transition-all flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#050814] flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-105 transition-transform shrink-0">
                <span className="font-bold text-xs">APK</span>
              </div>
              <div>
                <div className="text-xs text-[#A6A295]">Google Play Market</div>
                <div className="text-sm font-semibold text-[#FBF8F0]">Brothers Players List</div>
              </div>
            </a>

            <a
              href="https://discord.gg/A48XngUTRd"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl dark-glass border border-[#C5A059]/30 hover:border-[#D4AF37] transition-all flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#050814] flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-105 transition-transform shrink-0">
                <span className="font-bold text-xs">HUB</span>
              </div>
              <div>
                <div className="text-xs text-[#A6A295]">Офіційний Discord</div>
                <div className="text-sm font-semibold text-[#FBF8F0]">Вступ & Товарки</div>
              </div>
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="faq" className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050814] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass gold-border text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel mb-4"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Розділ V • База Знань та FAQ</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.14em] uppercase text-[#FBF8F0] mb-5"
          >
            Часті <span className="gold-text-gradient">Запитання</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-cormorant text-lg sm:text-xl italic text-[#D4AF37] max-w-2xl mx-auto"
          >
            Офіційні відповіді про статус українського кіберклубу Brothers, турніри та екосистему
          </motion.p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? 'bg-[#0B132B]/90 border-[#D4AF37]/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-[#070D1E]/60 border-[#C5A059]/20 hover:border-[#C5A059]/40 hover:bg-[#0B132B]/50'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-5 px-5 sm:px-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-[#050814] border border-[#C5A059]/30 shrink-0 shadow-inner">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-cinzel block mb-0.5">
                        {item.category}
                      </span>
                      <h3 className="font-cinzel text-base sm:text-lg font-bold text-[#FBF8F0] tracking-wide leading-snug">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-[#D4AF37] border-[#D4AF37] text-[#050814]'
                        : 'border-[#C5A059]/30 text-[#D4AF37] bg-[#050814]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#C5A059]/15">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
