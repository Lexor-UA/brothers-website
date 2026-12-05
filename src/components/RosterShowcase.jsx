import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  ChevronRight,
  Shield,
  RefreshCw,
  ArrowUpRight,
  Sparkles,
  Flame,
} from 'lucide-react';
import IPhoneFrame from './IPhoneFrame';

export default function RosterShowcase({ onOpenAppModal, clubStats }) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState('lexor');
  const [phoneView, setPhoneView] = useState('card'); // 'card' | 'screen' | 'roster'
  const [statsSource, setStatsSource] = useState('ucflSeason'); // 'ucflSeason' | 'ucflAllTime' | 'vpgSeason'

  const roster = useMemo(() => clubStats?.roster || [], [clubStats]);
  const transfers = useMemo(
    () => (clubStats?.ucfl?.transfers || []).filter((t) => t.type === 'IN').slice(0, 5),
    [clubStats]
  );

  const getPosBadgeClass = (pos) => {
    switch (pos) {
      case 'ВРТ':
        return 'bg-[#422006]/90 text-[#FBBF24] border border-[#F59E0B]/50';
      case 'ЦЗ':
      case 'ЛЗ':
      case 'ПЗ':
        return 'bg-[#1E3A8A]/70 text-[#93C5FD] border border-[#3B82F6]/50';
      case 'ЦОП':
      case 'ЦП':
      case 'ЦАП':
        return 'bg-[#083344]/90 text-[#67E8F9] border border-[#06B6D4]/50';
      case 'ЛП':
      case 'ПП':
      case 'ФРВ':
        return 'bg-[#450A0A]/90 text-[#FCA5A5] border border-[#EF4444]/50';
      default:
        return 'bg-[#101C3D] text-[#C5A059] border border-[#C5A059]/30';
    }
  };

  const filteredRoster = useMemo(() => {
    return roster.filter((player) => {
      const matchesFilter =
        activeFilter === 'ALL' ||
        (activeFilter === 'STAFF' && player.posCategory === 'STAFF') ||
        (activeFilter === 'NEW' && player.isNew) ||
        (activeFilter === 'ATTACK' &&
          (player.posCategory === 'ATTACK' || ['ФРВ', 'ЛП', 'ПП'].includes(player.pos))) ||
        (activeFilter === 'MIDFIELD' &&
          (player.posCategory === 'MIDFIELD' || ['ЦОП', 'ЦП', 'ЦАП'].includes(player.pos))) ||
        (activeFilter === 'DEFENSE' &&
          (player.posCategory === 'DEFENSE' || ['ВРТ', 'ЦЗ', 'ЛЗ', 'ПЗ'].includes(player.pos)));

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        player.name.toLowerCase().includes(query) ||
        (player.realName && player.realName.toLowerCase().includes(query)) ||
        (player.ucflHandle && player.ucflHandle.toLowerCase().includes(query)) ||
        (player.vpgHandle && player.vpgHandle.toLowerCase().includes(query)) ||
        player.pos.toLowerCase().includes(query) ||
        player.number.includes(query) ||
        player.role.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [roster, activeFilter, searchQuery]);

  const selectedPlayer = useMemo(() => {
    const exact = filteredRoster.find((p) => p.id === selectedPlayerId);
    if (exact) return exact;
    return filteredRoster[0] || roster.find((p) => p.id === selectedPlayerId) || roster[0] || null;
  }, [filteredRoster, roster, selectedPlayerId]);

  const staffCount = useMemo(
    () => roster.filter((p) => p.posCategory === 'STAFF').length,
    [roster]
  );
  const newCount = useMemo(() => roster.filter((p) => p.isNew).length, [roster]);

  const updatedAt = clubStats?.updatedAt;
  const updatedDateLabel = useMemo(() => {
    if (!updatedAt) return 'Live Sync';
    try {
      return new Date(updatedAt).toLocaleDateString('uk-UA', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return 'Live Sync';
    }
  }, [updatedAt]);

  if (!selectedPlayer) return null;

  const ucflS11 = selectedPlayer.stats?.ucflSeason || {};
  const ucflAll = selectedPlayer.stats?.ucflAllTime || {};
  const vpgS20 = selectedPlayer.stats?.vpgSeason || {};
  const isGoalkeeper = selectedPlayer.pos === 'ВРТ';

  const activeStatsView =
    statsSource === 'ucflSeason'
      ? {
          sourceBadge: `ucfl.pro • Сезон ${clubStats?.ucfl?.season || 11}`,
          sourceUrl: 'https://www.ucfl.pro/teams/4',
          items: isGoalkeeper
            ? [
                { label: 'Матчі (UCFL S11)', value: ucflS11.matches || 0 },
                { label: 'Сейви', value: ucflS11.saves || 0 },
                { label: '% Сейвів', value: ucflS11.savePct ? `${ucflS11.savePct}%` : '—' },
                { label: 'Сер. Рейтинг', value: ucflS11.rating ? ucflS11.rating.toFixed(2) : '—' },
              ]
            : [
                { label: 'Матчі (UCFL S11)', value: ucflS11.matches || 0 },
                { label: 'Голи / Асисти', value: `${ucflS11.goals || 0} / ${ucflS11.assists || 0}` },
                { label: 'Відбори + Перех.', value: (ucflS11.tackles || 0) + (ucflS11.interceptions || 0) },
                { label: 'Сер. Рейтинг', value: ucflS11.rating ? ucflS11.rating.toFixed(2) : '—' },
              ],
          extraLabel: isGoalkeeper
            ? `Пропущено: ${ucflS11.goalsConceded || 0}`
            : `Точність пасів: ${ucflS11.passPct ? `${ucflS11.passPct}%` : '—'} • Повернень м'яча: ${ucflS11.posWon || 0}`,
        }
      : statsSource === 'ucflAllTime'
      ? {
          sourceBadge: 'ucfl.pro • За весь час у клубі',
          sourceUrl: 'https://www.ucfl.pro/teams/4',
          items: isGoalkeeper
            ? [
                { label: 'Матчі (Всього UCFL)', value: ucflAll.matches || 0 },
                { label: 'Сейви', value: ucflAll.saves || 0 },
                { label: '% Сейвів', value: ucflAll.savePct ? `${ucflAll.savePct}%` : '—' },
                { label: 'Сер. Рейтинг', value: ucflAll.rating ? ucflAll.rating.toFixed(2) : '—' },
              ]
            : [
                { label: 'Матчі (Всього UCFL)', value: ucflAll.matches || 0 },
                { label: 'Голи / Асисти', value: `${ucflAll.goals || 0} / ${ucflAll.assists || 0}` },
                { label: 'Відбори + Перех.', value: (ucflAll.tackles || 0) + (ucflAll.interceptions || 0) },
                { label: 'Сер. Рейтинг', value: ucflAll.rating ? ucflAll.rating.toFixed(2) : '—' },
              ],
          extraLabel: isGoalkeeper
            ? `Пропущено за кар'єру в UCFL: ${ucflAll.goalsConceded || 0}`
            : `Точність пасів: ${ucflAll.passPct ? `${ucflAll.passPct}%` : '—'} • Повернень м'яча: ${ucflAll.posWon || 0}`,
        }
      : {
          sourceBadge: `VPG Europe & Pro Series • S${clubStats?.vpg?.season || 20} (без UCFL)`,
          sourceUrl: 'https://virtualprogaming.com/team/BrothersUA',
          items: isGoalkeeper
            ? [
                { label: 'Матчі VPG', value: vpgS20.matches || 0 },
                { label: 'Сухі матчі', value: vpgS20.cleanSheets || 0 },
                { label: 'Сейви', value: vpgS20.saves || 0 },
                { label: 'Сер. Рейтинг', value: vpgS20.avgRating ? vpgS20.avgRating.toFixed(2) : '—' },
              ]
            : [
                { label: 'Матчі VPG', value: vpgS20.matches || 0 },
                { label: 'Голи / Асисти', value: `${vpgS20.goals || 0} / ${vpgS20.assists || 0}` },
                { label: 'Сухі / Відбори', value: `${vpgS20.cleanSheets || 0} / ${vpgS20.tackles || 0}` },
                { label: 'Сер. Рейтинг', value: vpgS20.avgRating ? vpgS20.avgRating.toFixed(2) : '—' },
              ],
          extraLabel: `Кубки VPG (Pro Series & Sunday League): ${vpgS20.cupMatches || 0} ігор (${vpgS20.cupGoals || 0}Г + ${vpgS20.cupAssists || 0}А)`,
        };

  return (
    <div className="w-full rounded-2xl dark-glass p-6 sm:p-8 gold-border relative overflow-hidden text-left mb-16 shadow-[0_15px_45px_rgba(0,0,0,0.7)]">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#C5A059]/20">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-cinzel mb-1">
            <Users className="w-3.5 h-3.5" />
            <span>Актуальний Склад & Жива Статистика (UCFL + VPG)</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FBF8F0]">
              BROTHERS
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#050814] text-xs font-mono font-bold">
              EA ID #{clubStats?.club?.eaClubId || 11737}
            </span>
            <span className="text-xs text-[#A6A295] font-mono inline-flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 text-emerald-400" />
              <span>Склад: {roster.length} • Оновлено: {updatedDateLabel}</span>
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'ALL', label: `👥 ВСІ (${roster.length})` },
            { id: 'NEW', label: `🔥 НОВАЧКИ (${newCount})` },
            { id: 'STAFF', label: `🛡️ ШТАБ (${staffCount})` },
            { id: 'ATTACK', label: '⚡ АТАКА' },
            { id: 'MIDFIELD', label: '↔️ ЦЕНТР' },
            { id: 'DEFENSE', label: '🧱 ЗАХИСТ & ВРТ' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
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
        {/* Left Side: Interactive iPhone 16 Pro Displaying Live Player Card / Live Roster (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          {/* Phone View Mode Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3 p-1 rounded-xl bg-[#050814]/90 border border-[#C5A059]/30 shadow-lg">
            <button
              type="button"
              onClick={() => setPhoneView('card')}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                phoneView === 'card'
                  ? 'bg-[#D4AF37] text-[#050814] shadow-md font-bold'
                  : 'text-[#A6A295] hover:text-[#FBF8F0]'
              }`}
            >
              ⚽ Live Картка
            </button>
            {selectedPlayer.appScreen && (
              <button
                type="button"
                onClick={() => setPhoneView('screen')}
                className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                  phoneView === 'screen'
                    ? 'bg-[#D4AF37] text-[#050814] shadow-md font-bold'
                    : 'text-[#A6A295] hover:text-[#FBF8F0]'
                }`}
              >
                📱 Скрін Додатку
              </button>
            )}
            <button
              type="button"
              onClick={() => setPhoneView('roster')}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                phoneView === 'roster'
                  ? 'bg-[#D4AF37] text-[#050814] shadow-md font-bold'
                  : 'text-[#A6A295] hover:text-[#FBF8F0]'
              }`}
            >
              👥 Весь Склад ({roster.length})
            </button>
          </div>

          <div className="w-full max-w-[325px]">
            <IPhoneFrame
              imgSrc={phoneView === 'screen' && selectedPlayer.appScreen ? selectedPlayer.appScreen : null}
              showDynamicIsland={phoneView !== 'screen' || !selectedPlayer.appScreen}
              imgAlt={`${selectedPlayer.name} — Brothers`}
              badge={null}
            >
              {/* Live Roster Interactive Screen inside iPhone */}
              {phoneView === 'roster' ? (
                <div className="relative w-full h-full pt-10 pb-4 px-3.5 flex flex-col bg-gradient-to-b from-[#0A0F22] via-[#050814] to-[#080C1C] text-[#FBF8F0] overflow-hidden">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#C5A059]/25">
                    <div className="flex items-center gap-2">
                      <img src="/logo.png" alt="Brothers" className="w-6 h-6 object-contain" />
                      <div>
                        <div className="font-cinzel text-xs font-bold text-[#FBF8F0] leading-none">
                          BROTHERS
                        </div>
                        <div className="text-[9px] font-mono text-[#D4AF37]">
                          Активний склад • {roster.length} гравців
                        </div>
                      </div>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-[8px] font-mono text-emerald-300">
                      LIVE
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
                    {roster.map((p) => {
                      const pUcfl = p.stats?.ucflAllTime?.matches || 0;
                      const pVpg = p.stats?.vpgSeason?.matches || 0;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSelectedPlayerId(p.id);
                            setPhoneView('card');
                          }}
                          className={`w-full p-2 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            selectedPlayer.id === p.id
                              ? 'bg-[#101C3D] border-[#D4AF37]'
                              : 'bg-[#0B132B]/70 border-[#C5A059]/20 hover:border-[#D4AF37]/50'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-[#050814] border border-[#C5A059]/40 flex items-center justify-center font-mono text-[10px] font-bold text-[#D4AF37] shrink-0">
                              {p.ovr}
                            </span>
                            <div className="min-w-0">
                              <div className="font-cinzel text-[10px] font-bold text-[#FBF8F0] truncate">
                                {p.name}
                              </div>
                              <div className="text-[8.5px] font-mono text-[#A6A295] truncate">
                                #{p.number} • {p.pos} • {pUcfl + pVpg} ігор
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Live Player Card inside iPhone */
                <div className="relative w-full h-full p-4 flex flex-col justify-between bg-gradient-to-b from-[#0A0D18] via-[#050814] to-[#0A0D18] text-[#FBF8F0] overflow-hidden">
                  <div className="pt-8 flex items-center justify-between text-xs text-[#C5A059]">
                    <span className="px-2 py-0.5 rounded-full bg-[#101C3D]/90 border border-[#C5A059]/30 text-[9px] font-mono text-[#D4AF37]">
                      BROTHERS
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#101C3D]/80 border border-[#C5A059]/30 flex items-center justify-center text-[#D4AF37]">
                      <Shield className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Player Card in App Frame */}
                  <div className="my-auto p-4 rounded-2xl bg-gradient-to-b from-[#1C1608] via-[#0F1426] to-[#050814] border-2 border-[#D4AF37] shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(212,175,55,0.3)] text-center relative overflow-hidden">
                    <div className="flex items-start justify-between">
                      <div className="text-left leading-none">
                        <span className="font-cinzel text-3xl font-extrabold text-[#FBF8F0]">
                          {selectedPlayer.ovr}
                        </span>
                        <div
                          className={`text-[10px] font-mono font-bold uppercase mt-1 px-1.5 py-0.5 rounded inline-block ${getPosBadgeClass(
                            selectedPlayer.pos
                          )}`}
                        >
                          {selectedPlayer.pos}
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1">
                        <span className="font-mono text-xs text-[#D4AF37] font-bold">
                          #{selectedPlayer.number}
                        </span>
                        {selectedPlayer.isNew && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-[8px] font-mono font-bold text-emerald-300">
                            NEW
                          </span>
                        )}
                      </div>
                    </div>

                    {selectedPlayer.image ? (
                      <div className="w-24 h-24 rounded-xl mx-auto my-3 overflow-hidden border-2 border-[#D4AF37] shadow-lg">
                        <img
                          src={selectedPlayer.image}
                          alt={selectedPlayer.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="w-22 h-22 rounded-2xl mx-auto my-3 bg-gradient-to-br from-[#D4AF37]/25 via-[#101C3D] to-[#050814] border-2 border-[#D4AF37] flex flex-col items-center justify-center shadow-lg">
                        <span className="font-cinzel text-2xl font-bold text-[#FBF8F0]">
                          {selectedPlayer.name.slice(0, 2)}
                        </span>
                        <span className="text-[8px] font-mono text-[#D4AF37] mt-0.5">BROTHERS</span>
                      </div>
                    )}

                    <h4 className="font-cinzel text-sm font-bold text-[#FBF8F0] tracking-wide truncate">
                      {selectedPlayer.name}
                    </h4>
                    <div className="text-[9px] font-mono text-[#D4AF37] mb-2">
                      BROTHERS • {selectedPlayer.platforms?.join(' & ') || 'UCFL'}
                    </div>

                    <div className="py-1 px-2.5 rounded-md bg-[#050814]/80 border border-[#C5A059]/30 text-[9.5px] font-mono text-[#D4AF37] truncate">
                      ID: {selectedPlayer.ucflHandle || selectedPlayer.vpgHandle}
                    </div>
                  </div>

                  {/* Live Combined Summary inside Phone */}
                  <div className="mb-3 p-3 rounded-xl bg-[#0B132B]/90 border border-[#C5A059]/25 text-left">
                    <div className="text-[9.5px] font-cinzel font-bold text-[#D4AF37] mb-2 uppercase flex items-center justify-between">
                      <span>ЖИВА СТАТИСТИКА</span>
                      <span className="font-mono text-[8.5px] text-emerald-400">UCFL + VPG</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] mb-1.5">
                      <div className="p-1.5 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold font-mono text-[#FBF8F0]">
                          {(ucflAll.matches || 0) + (vpgS20.matches || 0)}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">Матчі</div>
                      </div>
                      <div className="p-1.5 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold font-mono text-[#D4AF37]">
                          {isGoalkeeper
                            ? (ucflAll.saves || 0) + (vpgS20.saves || 0)
                            : (ucflAll.goals || 0) + (vpgS20.goals || 0)}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">
                          {isGoalkeeper ? 'Сейви' : 'Голи'}
                        </div>
                      </div>
                      <div className="p-1.5 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold font-mono text-[#FBF8F0]">
                          {isGoalkeeper
                            ? vpgS20.cleanSheets || 0
                            : (ucflAll.assists || 0) + (vpgS20.assists || 0)}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">
                          {isGoalkeeper ? 'Сухі (VPG)' : 'Асисти'}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37] truncate">
                          {selectedPlayer.archetype}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">Архетип</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37]">
                          {'★'.repeat(selectedPlayer.skillMoves || 3)}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">Skills</div>
                      </div>
                      <div className="p-1 rounded bg-[#050814] border border-[#C5A059]/20">
                        <div className="font-bold text-[#D4AF37]">
                          {'★'.repeat(selectedPlayer.weakFoot || 4)}
                        </div>
                        <div className="text-[8px] text-[#A6A295]">Weak Foot</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </IPhoneFrame>
          </div>
        </div>

        {/* Right Side: Roster Grid & Live Dual-Source Player Dossier (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-5">
          {/* Quick Roster Selector List */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <span className="text-xs uppercase font-mono tracking-wider text-[#A6A295]">
                Оберіть гравця для перегляду статистики:
              </span>
              <span className="text-xs font-mono text-[#D4AF37]">
                {filteredRoster.length} з {roster.length} у списку
              </span>
            </div>

            {/* Search bar */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A295]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук за нікнеймом (UCFL / VPG), позицією (ЦЗ, ВРТ, ФРВ...), номером..."
                aria-label="Пошук гравця за ім'ям або позицією"
                className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#050814]/90 border border-[#C5A059]/30 text-xs font-mono text-[#FBF8F0] placeholder-[#7E7A6E] focus:outline-none focus:border-[#D4AF37] transition-colors"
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

            {filteredRoster.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#050814]/70 border border-[#C5A059]/25 text-center">
                <p className="font-cinzel text-sm text-[#D4AF37] mb-2">
                  Гравців за цим запитом не знайдено
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('ALL');
                  }}
                  className="text-xs font-mono text-[#FBF8F0] underline cursor-pointer"
                >
                  Скинути фільтри
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[430px] overflow-y-auto pr-1.5 custom-scrollbar">
                {filteredRoster.map((player) => {
                  const isSelected = selectedPlayer.id === player.id;
                  const s11Matches = player.stats?.ucflSeason?.matches || 0;
                  const vpgMatches = player.stats?.vpgSeason?.matches || 0;

                  return (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => {
                        setSelectedPlayerId(player.id);
                        if (phoneView === 'roster') setPhoneView('card');
                        if (phoneView === 'screen' && !player.appScreen) setPhoneView('card');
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
                              loading="lazy"
                              decoding="async"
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
                            <span className="text-[8px] font-mono opacity-80 mt-0.5">
                              {player.pos}
                            </span>
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-cinzel text-xs font-bold text-[#FBF8F0] tracking-wide truncate">
                              {player.name}
                            </span>
                            {player.isNew && (
                              <span className="px-1 py-0.2 rounded bg-emerald-500/20 border border-emerald-400/40 text-[8px] font-mono text-emerald-300 font-bold shrink-0">
                                NEW
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-mono text-[#C5A059] truncate flex items-center gap-1.5 mt-0.5">
                            <span className="text-[#FBF8F0] font-bold">#{player.number}</span>
                            <span
                              className={`px-1 py-0.2 rounded text-[9px] font-bold ${getPosBadgeClass(
                                player.pos
                              )}`}
                            >
                              {player.pos}
                            </span>
                            <span className="truncate text-[#A6A295]">
                              UCFL: {s11Matches} • VPG: {vpgMatches}
                            </span>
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
            )}
          </div>

          {/* Detailed Player Bio + Live UCFL / VPG Stats Switcher */}
          <div className="p-5 rounded-2xl bg-[#050814]/85 border border-[#C5A059]/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                  {selectedPlayer.role}
                </span>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h4 className="font-cinzel text-xl font-bold text-[#FBF8F0]">
                    {selectedPlayer.name}
                  </h4>
                  {selectedPlayer.ucflHandle && (
                    <span className="text-[11px] font-mono text-[#A6A295]">
                      (UCFL: {selectedPlayer.ucflHandle}
                      {selectedPlayer.vpgHandle && selectedPlayer.vpgHandle !== selectedPlayer.ucflHandle
                        ? ` • VPG: ${selectedPlayer.vpgHandle}`
                        : ''}
                      )
                    </span>
                  )}
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#101C3D] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-mono font-bold">
                {selectedPlayer.badge}
              </span>
            </div>

            <p className="font-cormorant text-base text-[#F5EEDB] italic leading-relaxed">
              {selectedPlayer.quote}
            </p>

            {/* Dual-Source Statistics Switcher (ucfl.pro vs VPG) */}
            <div className="pt-3 border-t border-[#C5A059]/20 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'ucflSeason', label: `🇺🇦 UCFL S${clubStats?.ucfl?.season || 11}` },
                    { id: 'ucflAllTime', label: '🇺🇦 UCFL Всього' },
                    { id: 'vpgSeason', label: `🌍 VPG S${clubStats?.vpg?.season || 20}` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatsSource(tab.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                        statsSource === tab.id
                          ? 'bg-[#D4AF37] text-[#050814] font-bold shadow'
                          : 'bg-[#101C3D]/80 text-[#C5A059] border border-[#C5A059]/30 hover:border-[#D4AF37]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <a
                  href={activeStatsView.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono text-[#D4AF37] hover:underline inline-flex items-center gap-1"
                >
                  <span>{activeStatsView.sourceBadge}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                {activeStatsView.items.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/20"
                  >
                    <div className="text-[9px] uppercase font-mono text-[#8E8A7D] truncate">
                      {stat.label}
                    </div>
                    <div className="font-mono font-bold text-[#FBF8F0] text-sm mt-0.5">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] font-mono text-[#C5A059] flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{activeStatsView.extraLabel}</span>
                </span>

                <button
                  type="button"
                  onClick={onOpenAppModal}
                  className="text-[#D4AF37] hover:underline font-cinzel font-semibold inline-flex items-center gap-1 cursor-pointer text-xs"
                >
                  <span>Додаток Brothers</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Recent Club Transfers Ribbon (from ucfl.pro) */}
          {transfers.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#050814]/75 border border-[#C5A059]/25">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-cinzel font-bold uppercase tracking-widest text-[#D4AF37] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Останні поповнення складу Brothers (ucfl.pro)</span>
                </span>
                <span className="text-[10px] font-mono text-[#A6A295]">Трансферний хаб</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {transfers.map((tr, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#101C3D]/70 border border-emerald-500/30 text-[10px] font-mono text-[#FBF8F0] flex items-center gap-1.5"
                  >
                    <span className="text-emerald-400 font-bold">+ {tr.player}</span>
                    <span className="text-[#8E8A7D]">← {tr.from}</span>
                    <span className="text-[9px] text-[#C5A059]">({tr.date.split(' ')[0]})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
