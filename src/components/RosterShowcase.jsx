import React, { useState } from 'react';
import {
  Users,
  Search,
  CheckCircle2,
  ChevronRight,
  Shield,
} from 'lucide-react';
import IPhoneFrame from './IPhoneFrame';

export default function RosterShowcase({ onOpenAppModal }) {
  const [activeFilter, setActiveFilter] = useState('ALL'); // ALL, STAFF, ATTACK, MIDFIELD, DEFENSE
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState('tripik');
  const [phoneView, setPhoneView] = useState('card'); // 'card' or 'roster'
  const [rosterPage, setRosterPage] = useState(1); // 1..5 for roster screenshots

  const getPosBadgeClass = (pos) => {
    switch (pos) {
      case 'ВРТ':
        return 'bg-[#422006]/90 text-[#FBBF24] border border-[#F59E0B]/50';
      case 'ЦЗ':
        return 'bg-[#1E3A8A]/70 text-[#93C5FD] border border-[#3B82F6]/50';
      case 'ЦП':
      case 'ЛП':
      case 'ПП':
        return 'bg-[#083344]/90 text-[#67E8F9] border border-[#06B6D4]/50';
      case 'ЦАП':
      case 'ФРВ':
        return 'bg-[#450A0A]/90 text-[#FCA5A5] border border-[#EF4444]/50';
      default:
        return 'bg-[#101C3D] text-[#C5A059] border border-[#C5A059]/30';
    }
  };

  const roster = [
    {
      id: 'tripik',
      name: 'TRIPIK',
      gamertag: 'tr1p1k_1',
      number: '69',
      ovr: 96,
      pos: 'ВРТ',
      posCategory: 'DEFENSE',
      archetype: 'Stopper',
      height: '192',
      weight: '80',
      preferredFoot: 'Права',
      skillMoves: 2,
      weakFoot: 2,
      role: 'Головний Голкіпер Клубу',
      badge: '🧤 Stopper #69 ★ 96 OVR',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«96 OVR на воротах — абсолютна надійність на останньому рубежі та непробивний захист у вирішальних матчах.»',
      appScreen: '/images/app_player_tripik.jpg',
      image: '/images/player_card_tripik.jpg',
    },
    {
      id: 'youngchampion',
      name: 'YOUNGCHAMPION_18',
      gamertag: 'YoungChampion_18',
      number: '18',
      ovr: 95,
      pos: 'ПП',
      posCategory: 'ATTACK',
      archetype: 'Finisher',
      height: '179',
      weight: '71',
      preferredFoot: 'Права',
      skillMoves: 5,
      weakFoot: 5,
      role: 'Правий Фланговий Мотор',
      badge: '⚡ Finisher #18 ★ 95 OVR',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Фантастична швидкість 95 OVR, архетип Finisher та 5★ Skills і 5★ Weak Foot на вістрі атаки.»',
      appScreen: '/images/app_player_youngchampion.jpg',
      image: '/images/player_card_youngchampion.jpg',
    },
    {
      id: 'hasfer',
      name: 'BRS_HASFER',
      gamertag: 'BRS_Hasfer (Hasfer23)',
      number: '4',
      ovr: 92,
      pos: 'ЦЗ',
      posCategory: 'STAFF',
      archetype: 'Boss',
      height: '187',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 2,
      weakFoot: 5,
      role: 'Керівник TikTok • Центральний Захисник #4',
      badge: '📢 МЕДІА #4',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Курує офіційний TikTok клубу та вірусні хайлайти матчів. Залізна стіна в центрі оборони, зріст 187 см та надійність у захисті.»',
      appScreen: '/images/app_player_hasfer.jpg',
      image: '/images/player_card_hasfer.jpg',
    },
    {
      id: 'bogdanych',
      name: 'BOGDANYCH10',
      gamertag: 'bogdanych10',
      number: '10',
      ovr: 92,
      pos: 'ФРВ',
      posCategory: 'ATTACK',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Центральний Нападник #10',
      badge: '🎯 Playmaker #10 ★ 92 OVR',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Класична "десятка" на вістрі атаки: створення моментів, точний пас та реалізація в карному майданчику.»',
      appScreen: '/images/app_player_bogdanych.jpg',
      image: '/images/player_card_bogdanych.jpg',
    },
    {
      id: 'hallowed_bread',
      name: 'HALLOWED_BREAD3',
      gamertag: 'BRS_Hallowed',
      number: '4',
      ovr: 91,
      pos: 'ЦАП',
      posCategory: 'MIDFIELD',
      archetype: 'Boss',
      height: '187',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 2,
      weakFoot: 4,
      role: 'Атакувальний Півзахисник',
      badge: '✨ Boss #4 ★ 91 OVR',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Створення гольових моментів із глибини, розрізні паси та небезпечні удари з-за меж штрафного майданчика.»',
      appScreen: '/images/app_player_hallowed_bread.jpg',
      image: '/images/player_card_hallowed_bread.jpg',
    },
    {
      id: 'lexor',
      name: 'LEXOR_UA',
      gamertag: 'Lexor_UA',
      number: '99',
      ovr: 90,
      pos: 'ЦЗ',
      posCategory: 'STAFF',
      archetype: 'Boss',
      height: '187',
      weight: '74',
      preferredFoot: 'Ліва',
      skillMoves: 5,
      weakFoot: 5,
      role: 'Власник Клубу • Олександр Спіян',
      badge: '🏅 ВЛАСНИК КЛУБУ #99',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Brothers будується як закритий клуб джентльменів — на полі та поза ним.»',
      appScreen: '/images/app_player_lexor.jpg',
      image: '/images/lexor.jpg',
    },
    {
      id: 'lunnek',
      name: 'BRS_LUNNEK',
      gamertag: 'BRS_Lunnek (Lunnek1)',
      number: '17',
      ovr: 90,
      pos: 'ЛП',
      posCategory: 'STAFF',
      archetype: 'Finisher',
      height: '182',
      weight: '70',
      preferredFoot: 'Права',
      skillMoves: 5,
      weakFoot: 5,
      role: 'Офіційний Стрімер клубу • YouTube Live #17',
      badge: '📢 STREAMER #17',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Офіційний стрімер клубу Brothers: прямі трансляції матчів у VPG. Вибухова швидкість на бровці та найвища техніка: 5★ Skills та 5★ Weak Foot.»',
      appScreen: '/images/app_player_lunnek.jpg',
      image: '/images/player_card_lunnek.jpg',
    },
    {
      id: 'tka4uk',
      name: 'TKA4UKDANIIL',
      gamertag: 'Tka4ukDaniil',
      number: '5',
      ovr: 88,
      pos: 'ЦЗ',
      posCategory: 'DEFENSE',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Центральний Захисник #5',
      badge: '🛡️ Playmaker #5 ★ 88 OVR',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Фізична міць у верхових єдиноборствах та безкомпромісні перехоплення в штрафному майданчику.»',
      appScreen: '/images/app_player_tka4uk.jpg',
      image: '/images/player_card_tka4uk.jpg',
    },
    {
      id: 'karteron',
      name: 'KARTERON',
      gamertag: 'Karteron',
      number: '99',
      ovr: 88,
      pos: 'ЦЗ',
      posCategory: 'DEFENSE',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Центральний Захисник #99',
      badge: '🛡️ Playmaker #99 ★ 88 OVR',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Страховка партнерів по оборонній ланці та бездоганний вибір позиції при контратаках суперника.»',
      appScreen: '/images/app_player_karteron.jpg',
      image: '/images/player_card_karteron.jpg',
    },
    {
      id: 'winner91',
      name: '91PLUS_WINNER',
      gamertag: '91Plus_Winner',
      number: '99',
      ovr: 88,
      pos: 'ЦЗ',
      posCategory: 'DEFENSE',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Центральний Захисник #99',
      badge: '🛡️ Playmaker #99 ★ 88 OVR',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Максимальна концентрація на кожному сантиметрі оборони та жорсткий відбір м’яча без порушень.»',
      appScreen: '/images/app_player_winner91.jpg',
      image: '/images/player_card_winner91.jpg',
    },
    {
      id: 'nederfox',
      name: 'NEDERFOX_TWITCH',
      gamertag: 'Nederfox_Twitch',
      number: '44',
      ovr: 89,
      pos: 'ФРВ',
      posCategory: 'ATTACK',
      archetype: 'Finisher',
      height: '164',
      weight: '64',
      preferredFoot: 'Права',
      skillMoves: 5,
      weakFoot: 5,
      role: 'Головний Бомбардир',
      badge: '🎯 Finisher #44',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«5 зірок на обох ногах дозволяють завершувати атаки з будь-якого кута штрафного майданчика.»',
      appScreen: '/images/app_screen_player.jpg',
      image: '/images/player_card_nederfox.jpg',
    },
    {
      id: 'vestern',
      name: 'VESTERN',
      gamertag: 'Vestern',
      number: '99',
      ovr: 88,
      pos: 'ЦАП',
      posCategory: 'MIDFIELD',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Атакувальний Півзахисник #99',
      badge: '✨ Playmaker #99 ★ 88 OVR',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Миттєве підключення до атак другим темпом, тонкі розрізні паси та влучні удари з середньої дистанції.»',
      appScreen: '/images/app_player_vestern.jpg',
      image: '/images/player_card_vestern.jpg',
    },
    {
      id: 'drhouse',
      name: 'DRHOUSE',
      gamertag: 'Dr_House',
      number: '1',
      ovr: 89,
      pos: 'ЦЗ',
      posCategory: 'STAFF',
      archetype: 'Tactician / Leader',
      height: '185',
      weight: '80',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 4,
      role: 'Головний Тренер • Олександр Сірик',
      badge: '🛡️ ГОЛОВНИЙ ТРЕНЕР',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Тактичний мозок команди, розробка унікальних схем розіграшів у Pro Clubs EA FC 27.»',
      appScreen: null,
      image: '/images/house.jpg',
    },
    {
      id: 'gorchak',
      name: 'GORCHAK_UA',
      gamertag: 'BRS_Gorchak_UA',
      number: '99',
      ovr: 88,
      pos: 'ЦЗ',
      posCategory: 'STAFF',
      archetype: 'Playmaker',
      height: '187',
      weight: '91',
      preferredFoot: 'Права',
      skillMoves: 2,
      weakFoot: 5,
      role: 'Співзасновник Клубу • Петро Горчак',
      badge: '★ КАПІТАН #99',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Володар Кубка UCFL Season 10. Досвід у VPG Europe (Elite B & Championship A). У Pro Clubs з 2012 року.»',
      appScreen: '/images/app_player_gorchak.jpg',
      image: '/images/player_card_gorchak.jpg',
    },
    {
      id: 'sirious',
      name: 'SIRIOUS38',
      gamertag: 'BRS_SiRiOuS38',
      number: '99',
      ovr: 88,
      pos: 'ПП',
      posCategory: 'ATTACK',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Правий Півзахисник • Креативний Мотор',
      badge: 'Playmaker #99',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Висока точність загострюючих передач, швидкісні забігання та фірмові зміщення з правого флангу.»',
      appScreen: '/images/app_player_sirious.jpg',
      image: '/images/player_card_sirious.jpg',
    },
    {
      id: 'kirillpeltik',
      name: 'KIRILLPELTIK',
      gamertag: 'KirillPeltik',
      number: '88',
      ovr: 88,
      pos: 'ЦАП',
      posCategory: 'MIDFIELD',
      archetype: 'Маестро',
      height: '182',
      weight: '82',
      preferredFoot: 'Права',
      skillMoves: 5,
      weakFoot: 5,
      role: 'Центральний Атакувальний Півзахисник #88',
      badge: '🎩 Маестро #88 ★ 88 OVR',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Архетип Маестро: 5★ Skill Moves та 5★ Weak Foot. Креативність та контроль гри на фінальній третині поля.»',
      appScreen: '/images/app_player_kirillpeltik.jpg',
      image: '/images/player_card_kirillpeltik.jpg',
    },
    {
      id: 'ethe',
      name: 'ETHE',
      gamertag: 'Ethe',
      number: '99',
      ovr: 88,
      pos: 'ЦАП',
      posCategory: 'STAFF',
      archetype: 'Playmaker',
      height: '185',
      weight: '78',
      preferredFoot: 'Права',
      skillMoves: 3,
      weakFoot: 5,
      role: 'Тренерський Штаб • Плеймейкер',
      badge: '🛡️ ТРЕНЕР #99',
      verified: true,
      cardTheme: 'gold-fire',
      quote: '«Тренерський штаб клубу. Архетип Playmaker: високе бачення поля та тактична побудова передач.»',
      appScreen: '/images/app_player_ethe.jpg',
      image: '/images/player_card_ethe.jpg',
    },
    {
      id: 'andrew',
      name: 'ANDREW_3707',
      gamertag: 'BRS_B2B_Drew',
      number: '22',
      ovr: 82,
      pos: 'ЦП',
      posCategory: 'STAFF',
      archetype: 'Maestro',
      height: '182',
      weight: '65',
      preferredFoot: 'Права',
      skillMoves: 2,
      weakFoot: 5,
      role: 'Тренерський Штаб • Центр Поля',
      badge: '🛡️ ТРЕНЕР #22',
      verified: true,
      cardTheme: 'gold-regal',
      quote: '«Диригент темпу матчу та контроль м’яча в центрі поля. Архетип Maestro з 5★ Weak Foot.»',
      appScreen: '/images/app_player_andrew.jpg',
      image: '/images/player_card_andrew.jpg',
    },
  ];

  const filteredRoster = roster.filter((player) => {
    const matchesFilter =
      activeFilter === 'ALL' ||
      (activeFilter === 'STAFF' && player.posCategory === 'STAFF') ||
      (activeFilter === 'ATTACK' && (player.posCategory === 'ATTACK' || player.pos === 'ФРВ' || player.pos === 'ЛП' || player.pos === 'ПП')) ||
      (activeFilter === 'MIDFIELD' && (player.posCategory === 'MIDFIELD' || player.pos === 'ЦАП' || player.pos === 'ЦП' || player.pos === 'ПП' || player.pos === 'ЛП')) ||
      (activeFilter === 'DEFENSE' && (player.posCategory === 'DEFENSE' || player.pos === 'ЦЗ' || player.pos === 'ВРТ'));

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      player.name.toLowerCase().includes(query) ||
      player.gamertag.toLowerCase().includes(query) ||
      player.pos.toLowerCase().includes(query) ||
      player.number.includes(query) ||
      player.role.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  const selectedPlayer =
    roster.find((p) => p.id === selectedPlayerId) || roster[0];

  return (
    <div className="w-full rounded-2xl dark-glass p-6 sm:p-8 gold-border relative overflow-hidden text-left mb-16 shadow-[0_15px_45px_rgba(0,0,0,0.7)]">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#C5A059]/20">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-cinzel mb-1">
            <Users className="w-3.5 h-3.5" />
            <span>Інтерактивний Ростер Клубу • VPG Squad Hub</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0]">
              BROTHERS VPG
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#050814] text-xs font-mono font-bold">
              91 OVR
            </span>
            <span className="text-xs text-[#A6A295] font-mono">
              Гравці: 11 • Staff: 7 • Всього: 18
            </span>
          </div>
        </div>

        {/* Filter Pills mirroring real app */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'ALL', label: '👥 ВСІ (18)' },
            { id: 'STAFF', label: '💬 STAFF (7)' },
            { id: 'ATTACK', label: '🔥 АТАКА' },
            { id: 'MIDFIELD', label: '↔️ ЦЕНТР' },
            { id: 'DEFENSE', label: '🛡️ ЗАХИСТ & ВРТ' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-[#D4AF37] text-[#050814] shadow-md scale-105'
                  : 'bg-[#101C3D] text-[#C5A059] border border-[#C5A059]/30 hover:border-[#D4AF37]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Photorealistic iPhone Displaying Brothers App (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          {/* Phone View Mode Switcher */}
          <div className="flex items-center gap-1.5 mb-3 p-1 rounded-xl bg-[#050814]/90 border border-[#C5A059]/30 shadow-lg">
            <button
              onClick={() => setPhoneView('card')}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                phoneView === 'card'
                  ? 'bg-[#D4AF37] text-[#050814] shadow-md font-bold'
                  : 'text-[#A6A295] hover:text-[#FBF8F0]'
              }`}
            >
              ⚽ Профайл Гравця
            </button>
            <button
              onClick={() => setPhoneView('roster')}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                phoneView === 'roster'
                  ? 'bg-[#D4AF37] text-[#050814] shadow-md font-bold'
                  : 'text-[#A6A295] hover:text-[#FBF8F0]'
              }`}
            >
              👥 Склад Клубу (18)
            </button>
          </div>

          {/* Roster Screenshot Pager (when roster view is active) */}
          {phoneView === 'roster' && (
            <div className="flex items-center gap-1.5 mb-3 px-3 py-1 rounded-lg bg-[#050814]/80 border border-[#C5A059]/30">
              <span className="text-[10px] font-mono text-[#A6A295] mr-1">Сторінка:</span>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  onClick={() => setRosterPage(page)}
                  className={`w-5 h-5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    rosterPage === page
                      ? 'bg-[#D4AF37] text-[#050814] shadow'
                      : 'bg-[#101C3D] text-[#C5A059] hover:text-[#FBF8F0]'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}

          <div className="w-full max-w-[325px]">
            <IPhoneFrame
              imgSrc={
                phoneView === 'roster'
                  ? `/images/app_roster_part${rosterPage}.jpg`
                  : selectedPlayer.appScreen || null
              }
              showDynamicIsland={phoneView === 'card' && !selectedPlayer.appScreen}
              badge={null}
            >
              {/* Authentic in-app screen for players without dedicated screenshot */}
              {phoneView === 'card' && !selectedPlayer.appScreen && (
                <div className="relative w-full h-full p-4 flex flex-col justify-between bg-gradient-to-b from-[#0A0D18] via-[#050814] to-[#0A0D18] text-[#FBF8F0] overflow-hidden">
                  {/* Top Bar matching app (back button + club points icon) */}
                  <div className="pt-8 flex items-center justify-between text-xs text-[#C5A059]">
                    <div className="w-8 h-8 rounded-full bg-[#101C3D]/80 border border-[#C5A059]/30 flex items-center justify-center font-bold text-sm">
                      ‹
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#101C3D]/80 border border-[#C5A059]/30 flex items-center justify-center text-[#D4AF37]">
                      <Shield className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Player Card in App Frame */}
                  <div className="my-auto p-4 rounded-2xl bg-gradient-to-b from-[#1C1608] via-[#0F1426] to-[#050814] border-2 border-[#D4AF37] shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(212,175,55,0.3)] text-center relative overflow-hidden">
                    <div className="flex items-start justify-between">
                      <div className="text-left leading-none">
                        <span className="font-cinzel text-3xl font-extrabold text-[#FBF8F0]">
                          {selectedPlayer.ovr}
                        </span>
                        <div className={`text-[10px] font-mono font-bold uppercase mt-1 px-1.5 py-0.5 rounded inline-block ${getPosBadgeClass(selectedPlayer.pos)}`}>
                          {selectedPlayer.pos}
                        </div>
                        <div className="text-xs mt-1">🇺🇦</div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs text-[#D4AF37] font-bold">
                          #{selectedPlayer.number}
                        </span>
                      </div>
                    </div>

                    {/* Monogram / Real Image */}
                    {selectedPlayer.image ? (
                      <div className="w-24 h-24 rounded-xl mx-auto my-3 overflow-hidden border-2 border-[#D4AF37] shadow-lg">
                        <img
                          src={selectedPlayer.image}
                          alt={selectedPlayer.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-full mx-auto my-3 bg-gradient-to-br from-[#D4AF37]/30 to-[#050814] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg">
                        <span className="font-cinzel text-2xl font-bold text-[#FBF8F0]">
                          {selectedPlayer.name.slice(0, 2)}
                        </span>
                      </div>
                    )}

                    <h4 className="font-cinzel text-sm font-bold text-[#FBF8F0] tracking-wide truncate">
                      {selectedPlayer.name}
                    </h4>
                    <div className="text-[9px] font-mono text-[#D4AF37] mb-2">
                      BROTHERS VPG
                    </div>

                    <div className="py-1 px-3 rounded-md bg-[#050814]/80 border border-[#C5A059]/30 text-[10px] font-mono text-[#D4AF37]">
                      PSN / EA ID: {selectedPlayer.gamertag}
                    </div>
                  </div>

                  {/* Physical Build and Bio Box in App */}
                  <div className="mb-4 p-3 rounded-xl bg-[#0B132B]/90 border border-[#C5A059]/25 text-left">
                    <div className="text-[10px] font-cinzel font-bold text-[#D4AF37] mb-2 uppercase">
                      ФІЗИЧНИЙ БІЛД ТА БІО
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] mb-2">
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#FBF8F0]">{selectedPlayer.height}</div>
                        <div className="text-[8px] text-[#A6A295]">Зріст (см)</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#FBF8F0]">{selectedPlayer.weight}</div>
                        <div className="text-[8px] text-[#A6A295]">Вага (кг)</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37] truncate">{selectedPlayer.archetype}</div>
                        <div className="text-[8px] text-[#A6A295]">Архетип</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37]">{selectedPlayer.preferredFoot}</div>
                        <div className="text-[8px] text-[#A6A295]">Роб. нога</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37]">{'★'.repeat(selectedPlayer.skillMoves)}</div>
                        <div className="text-[8px] text-[#A6A295]">Skills</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37]">{'★'.repeat(selectedPlayer.weakFoot)}</div>
                        <div className="text-[8px] text-[#A6A295]">Weak Foot</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </IPhoneFrame>
          </div>
        </div>

        {/* Right Side: Roster Grid & Player Dossier (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
          {/* Quick Roster Selector List */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <span className="text-xs uppercase font-mono tracking-wider text-[#A6A295]">
                Оберіть картку гравця для огляду:
              </span>
              <span className="text-xs font-mono text-[#D4AF37]">
                {filteredRoster.length} з 18 гравців знайдено
              </span>
            </div>

            {/* In-app search bar */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A295]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук гравця, позиції (ЦЗ, ВРТ, ФРВ...), номеру..."
                aria-label="Пошук гравця за ім'ям або позицією"
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#050814]/90 border border-[#C5A059]/30 text-xs font-mono text-[#FBF8F0] placeholder-[#7E7A6E] focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистити поле пошуку"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#A6A295] hover:text-[#FBF8F0] cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[500px] overflow-y-auto pr-1.5 custom-scrollbar">
              {filteredRoster.map((player) => {
                const isSelected = selectedPlayer.id === player.id;
                return (
                  <button
                    key={player.id}
                    onClick={() => {
                      setSelectedPlayerId(player.id);
                      if (phoneView === 'roster') setPhoneView('card');
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#101C3D] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-[1.01]'
                        : 'bg-[#050814]/70 border-[#C5A059]/30 hover:border-[#D4AF37]/60 hover:bg-[#101C3D]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {player.image ? (
                        <div className="relative shrink-0">
                          <img
                            src={player.image}
                            alt={player.name}
                            className="w-12 h-12 rounded-lg object-cover object-top border border-[#C5A059]/40 shadow-sm"
                          />
                          <div
                            className={`absolute -bottom-1 -right-1 px-1 rounded text-[9px] font-mono font-bold leading-tight ${
                              isSelected
                                ? 'bg-[#D4AF37] text-[#050814]'
                                : 'bg-[#050814] text-[#D4AF37] border border-[#C5A059]/40'
                            }`}
                          >
                            {player.ovr}
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center font-cinzel font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#D4AF37] text-[#050814]'
                              : 'bg-[#101C3D] text-[#D4AF37] border border-[#C5A059]/40'
                          }`}
                        >
                          <span className="text-xs leading-none">{player.ovr}</span>
                          <span className="text-[8px] font-mono opacity-80 mt-0.5">{player.pos}</span>
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="font-cinzel text-xs font-bold text-[#FBF8F0] tracking-wide truncate">
                          {player.name}
                        </div>
                        <div className="text-[10px] font-mono text-[#C5A059] truncate flex items-center gap-1.5 mt-0.5">
                          <span className="text-[#FBF8F0] font-bold">#{player.number}</span>
                          <span className={`px-1 py-0.2 rounded text-[9px] font-bold ${getPosBadgeClass(player.pos)}`}>
                            {player.pos}
                          </span>
                          <span className="truncate text-[#A6A295]">{player.archetype}</span>
                        </div>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-[#D4AF37] translate-x-1' : 'text-[#7E7A6E]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Player Bio Card */}
          <div className="p-5 rounded-2xl bg-[#050814]/85 border border-[#C5A059]/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                  {selectedPlayer.role}
                </span>
                <h4 className="font-cinzel text-xl font-bold text-[#FBF8F0]">
                  {selectedPlayer.name}
                </h4>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#101C3D] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-mono font-bold">
                {selectedPlayer.badge}
              </span>
            </div>

            <p className="font-cormorant text-base text-[#F5EEDB] italic leading-relaxed">
              {selectedPlayer.quote}
            </p>

            {/* In-app detailed stats ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#C5A059]/15 text-center text-xs">
              <div className="p-2 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/20">
                <div className="text-[9px] uppercase font-mono text-[#8E8A7D]">Позиція</div>
                <div className={`font-cinzel font-bold px-2 py-0.5 rounded text-xs inline-block mt-0.5 ${getPosBadgeClass(selectedPlayer.pos)}`}>
                  {selectedPlayer.pos}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/20">
                <div className="text-[9px] uppercase font-mono text-[#8E8A7D]">Рейтинг OVR</div>
                <div className="font-mono font-bold text-[#D4AF37] text-sm mt-0.5">{selectedPlayer.ovr}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/20">
                <div className="text-[9px] uppercase font-mono text-[#8E8A7D]">Skill Moves</div>
                <div className="font-mono text-[#D4AF37] text-sm mt-0.5">{'★'.repeat(selectedPlayer.skillMoves)}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/20">
                <div className="text-[9px] uppercase font-mono text-[#8E8A7D]">Weak Foot</div>
                <div className="font-mono text-[#D4AF37] text-sm mt-0.5">{'★'.repeat(selectedPlayer.weakFoot)}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#C5A059]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A6A295]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>Офіційний верифікований профіль VPG Pro Clubs</span>
              </div>

              <button
                onClick={onOpenAppModal}
                className="text-[#D4AF37] hover:underline font-cinzel font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Переглянути в додатку</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


