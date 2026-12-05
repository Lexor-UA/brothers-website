import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function TacticalBoard() {
  const [selectedFormation, setSelectedFormation] = useState('4-2-3-1');
  const [activePlayer, setActivePlayer] = useState({
    id: 'cam',
    number: '10',
    pos: 'CAM',
    name: 'Центральний Атакувальний Півзахисник',
    role: 'Серце атак синдикату',
    instruction: 'Вільний художник. Пошук простору між лініями захисту суперника, розрізні передачі на форварда.',
    houseQuote: '«CAM повинен думати на два кроки швидше за опорників суперника. Це мозок наших комбінацій.» — House',
  });

  const formations = {
    '4-2-3-1': {
      name: '4-2-3-1 (Базова Схема House)',
      description: 'Максимальний тактичний баланс між контролем центру поля та стрімкими фланговими проривами.',
      players: [
        { id: 'gk', number: '1', pos: 'GK', x: 50, y: 88, name: 'Воротар Синдикату', role: 'Останній рубіж', ovr: '88 OVR', gamertag: 'Brothers_GK', instruction: 'Гра на виходах, швидкий ввід м’яча рукою на фланги.', houseQuote: '«Холоднокровність у воротах дає впевненість усій десятці на полі.» — House' },
        { id: 'lb', number: '3', pos: 'LB', x: 18, y: 72, name: 'Лівий захисник', role: 'Фланговий локомотив', ovr: '89 OVR', gamertag: 'Brothers_LB', instruction: 'Залишатися позаду під час атак, підключення за сигналом.', houseQuote: '«Дисципліна на бровці — запорука відсутності контрвипадів.» — House' },
        { id: 'lcb', number: '4', pos: 'CB', x: 38, y: 74, name: 'BRS_Hasfer (TikTok • #4)', role: 'Скеля оборони • TikTok', ovr: '92 OVR', gamertag: 'BRS_HASFER', instruction: 'Зонна опіка, блокування дальніх ударів, надійність у захисті.', houseQuote: '«Надійність та спокій Hasfer тримають лінію оборони на замку.» — House' },
        { id: 'rcb', number: '99', pos: 'CB', x: 62, y: 74, name: 'Lexor_UA (Власник Клубу)', role: 'Повітряний панувач • Президент', ovr: '90 OVR', gamertag: 'LEXOR_UA', instruction: 'Виграш верхових єдиноборств після навісів, початок першої фази білд-апу.', houseQuote: '«Lexor на полі грає так само непохитно, як керує синдикатом.» — House' },
        { id: 'rb', number: '2', pos: 'RB', x: 82, y: 72, name: 'BRS_Gorchak_UA (Співзасновник)', role: 'Фланговий перехоплювач', ovr: '89 OVR', gamertag: 'BRS_Gorchak_UA', instruction: 'Нейтралізація швидкісних вінгерів суперника, жорсткий пресинг.', houseQuote: '«Gorchak перекриває будь-які спроби прориву по бровці.» — House' },
        { id: 'lcdm', number: '6', pos: 'CDM', x: 36, y: 52, name: 'Опорний півзахисник', role: 'Руйнівник атак', ovr: '89 OVR', gamertag: 'Brothers_CDM', instruction: 'Перекривати центр, залишатися ззаду при атаці.', houseQuote: '«Опорна зона — це фортеця, яку ворог не має перетнути.» — House' },
        { id: 'rcdm', number: '8', pos: 'CDM', x: 64, y: 52, name: 'Опорний диригент', role: 'Deep-lying Playmaker', ovr: '90 OVR', gamertag: 'Brothers_Playmaker', instruction: 'Зміна вектору атак, перша передача вперед.', houseQuote: '«Вихід з-під пресингу починається з точного першого пасу опорника.» — House' },
        { id: 'lam', number: '17', pos: 'LAM', x: 22, y: 32, name: 'BRS_Lunnek (Streamer • #17)', role: 'Фланговий штурмовик • Streamer', ovr: '90 OVR', gamertag: 'BRS_LUNNEK', instruction: 'Зміщення в центр під удар, розіграш стінок, гострі передачі в штрафний.', houseQuote: '«Lunnek створює хаос на фланзі суперника за рахунок вибухової швидкості.» — House' },
        { id: 'cam', number: '10', pos: 'CAM', x: 50, y: 34, name: 'Центральний плеймейкер', role: 'Серце атак синдикату', ovr: '91 OVR', gamertag: 'Brothers_CAM', instruction: 'Пошук простору між лініями, тонкі розрізні асисти.', houseQuote: '«CAM повинен думати на два кроки швидше за захисників. Це мозок наших комбінацій.» — House' },
        { id: 'ram', number: '7', pos: 'RAM', x: 78, y: 32, name: 'Правий атакуючий хав', role: 'Крило синдикату', ovr: '89 OVR', gamertag: 'Brothers_RW', instruction: 'Простріли на дальню штангу, швидкісні забігання.', houseQuote: '«Атакуй порожню зону за спиною фулбека суперника.» — House' },
        { id: 'st', number: '44', pos: 'ST', x: 50, y: 15, name: 'Nederfox_Twitch', role: 'Головний Бомбардир • Finisher', ovr: '89 OVR', gamertag: 'Nederfox_Twitch', instruction: 'Архетип Finisher. 5★ Skill Moves, 5★ Weak Foot. Реалізація моментів з обох ніг.', houseQuote: '«Nederfox має фірмовий білд 5★/5★, здатний розхитати будь-який захист Європи.» — House' },
      ],
    },
    '3-5-2': {
      name: '3-5-2 (Атакувальне Домінування)',
      description: 'Агресивний високий пресинг із насиченим центром поля та двома чистими страйкерами.',
      players: [
        { id: 'gk', number: '1', pos: 'GK', x: 50, y: 88, name: 'Воротар', role: 'Ліберо-кіпер', ovr: '88 OVR', gamertag: 'Brothers_GK', instruction: 'Підстраховка трійки захисників.', houseQuote: '«Сміливий вихід вперед рятує від закидань.» — House' },
        { id: 'lcb', number: '2', pos: 'LCB', x: 28, y: 75, name: 'BRS_Gorchak_UA (Співзасновник)', role: 'Швидкісний страж', ovr: '89 OVR', gamertag: 'BRS_Gorchak_UA', instruction: 'Страховка флангу при підключенні латераля.', houseQuote: '«Миттєве переміщення в ширину.» — House' },
        { id: 'cb', number: '4', pos: 'CB', x: 50, y: 77, name: 'BRS_Hasfer (ЦЗ #4)', role: 'Центральний захисник', ovr: '92 OVR', gamertag: 'BRS_HASFER', instruction: 'Керування лінією штучного офсайду.', houseQuote: '«Лінія повинна рухатися як один організм.» — House' },
        { id: 'rcb', number: '99', pos: 'RCB', x: 72, y: 75, name: 'Lexor_UA (Власник)', role: 'Жорсткий опікун', ovr: '90 OVR', gamertag: 'LEXOR_UA', instruction: 'Нейтралізація форвардів суперника.', houseQuote: '«Жодного вільного метра в карному майданчику.» — House' },
        { id: 'lm', number: '17', pos: 'LM', x: 14, y: 44, name: 'BRS_Lunnek (Streamer)', role: 'Бокс-ту-бокс бровки', ovr: '90 OVR', gamertag: 'BRS_LUNNEK', instruction: 'Покриття всієї бровки від прапорця до прапорця.', houseQuote: '«Витривалість та атлетизм на максимумі.» — House' },
        { id: 'cdm1', number: '6', pos: 'CDM', x: 38, y: 55, name: 'Опорник руйнівник', role: 'Захисний щит', ovr: '89 OVR', gamertag: 'Brothers_CDM1', instruction: 'Перехоплення передач на дузі карного.', houseQuote: '«Контроль підбирань біля штрафного.» — House' },
        { id: 'cdm2', number: '8', pos: 'CDM', x: 62, y: 55, name: 'Опорник конструктор', role: 'Диспетчер', ovr: '90 OVR', gamertag: 'Brothers_CDM2', instruction: 'Швидкі діагоналі на протилежний фланг.', houseQuote: '«Ширина атак ламає компактний автобус.» — House' },
        { id: 'rm', number: '7', pos: 'RM', x: 86, y: 44, name: 'Правий латераль', role: 'Фланговий мотор', ovr: '89 OVR', gamertag: 'Brothers_RM', instruction: 'Низькі гострі передачі на лінію воротарського.', houseQuote: '«Простріл має бути максимально сильним та точним.» — House' },
        { id: 'cam', number: '10', pos: 'CAM', x: 50, y: 35, name: 'Плеймейкер', role: 'Архітектор', ovr: '91 OVR', gamertag: 'Brothers_CAM', instruction: 'Підключення другим темпом під скидку форвардів.', houseQuote: '«Завжди чекай на відскок біля півкола.» — House' },
        { id: 'lst', number: '44', pos: 'ST', x: 38, y: 16, name: 'Nederfox_Twitch', role: 'Finisher (5★/5★)', ovr: '89 OVR', gamertag: 'Nederfox_Twitch', instruction: 'Стягування центрального захисника, дриблінг 5 зірок.', houseQuote: '«Nederfox один в один переграє будь-якого кіпера.» — House' },
        { id: 'rst', number: '9', pos: 'ST', x: 62, y: 16, name: 'Другий страйкер', role: 'Таргетмен', ovr: '90 OVR', gamertag: 'Brothers_ST2', instruction: 'Боротьба за скидки та удари головою.', houseQuote: '«Реалізація моментів без зайвих рухів.» — House' },
      ],
    },
  };

  const currentFormation = formations[selectedFormation] || formations['4-2-3-1'];

  return (
    <div className="w-full rounded-2xl dark-glass p-6 sm:p-8 gold-border relative overflow-hidden text-left">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#C5A059]/20">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-cinzel">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Тактичний План Головного Тренера House</span>
          </div>
          <h4 className="font-cinzel text-xl sm:text-2xl font-bold text-[#FBF8F0] mt-1">
            {currentFormation.name}
          </h4>
        </div>

        {/* Formation Switcher */}
        <div className="flex items-center gap-2">
          {Object.keys(formations).map((fmtKey) => (
            <button
              key={fmtKey}
              onClick={() => {
                setSelectedFormation(fmtKey);
                setActivePlayer(formations[fmtKey].players.find(p => p.pos === 'CAM') || formations[fmtKey].players[0]);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all cursor-pointer ${
                selectedFormation === fmtKey
                  ? 'bg-[#D4AF37] text-[#050814] shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  : 'bg-[#101C3D] text-[#C5A059] border border-[#C5A059]/30 hover:border-[#D4AF37]'
              }`}
            >
              {fmtKey}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Pitch Display (7 cols) */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-[3/4] rounded-2xl bg-gradient-to-b from-[#0B1A3A] to-[#050A1A] border-2 border-[#C5A059]/40 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Pitch Markings */}
            <div className="absolute inset-3 border border-[#C5A059]/30 rounded-lg pointer-events-none" />
            {/* Center Circle & Halfway Line */}
            <div className="absolute top-1/2 left-3 right-3 h-[1px] bg-[#C5A059]/25 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-[#C5A059]/25 pointer-events-none" />
            {/* Penalty Boxes */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-44 h-24 border-b border-x border-[#C5A059]/25 pointer-events-none" />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-44 h-24 border-t border-x border-[#C5A059]/25 pointer-events-none" />

            {/* Players on Pitch */}
            {currentFormation.players.map((player) => {
              const isSelected = activePlayer?.id === player.id;
              return (
                <button
                  key={player.id}
                  onClick={() => setActivePlayer(player)}
                  style={{
                    left: `${player.x}%`,
                    top: `${player.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform duration-200 z-10 ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-115'
                  }`}
                  aria-label={player.name}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-cinzel text-xs font-bold transition-all shadow-lg ${
                      isSelected
                        ? 'bg-[#D4AF37] text-[#050814] ring-4 ring-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.7)]'
                        : 'bg-[#050814] text-[#FBF8F0] border border-[#C5A059] group-hover:border-[#D4AF37]'
                    }`}
                  >
                    {player.pos}
                  </div>
                  <span
                    className={`absolute -bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-wider whitespace-nowrap transition-colors ${
                      isSelected ? 'text-[#D4AF37] font-bold' : 'text-[#A6A295] group-hover:text-[#FBF8F0]'
                    }`}
                  >
                    #{player.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Position Dossier (5 cols) */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {activePlayer && (
              <motion.div
                key={activePlayer.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="p-5 sm:p-6 rounded-xl bg-[#050814]/90 border border-[#C5A059]/40 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center font-cinzel text-base font-bold text-[#D4AF37]">
                      {activePlayer.pos}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A059]">
                          #{activePlayer.number} • {activePlayer.gamertag || 'Pro Clubs'}
                        </span>
                        {activePlayer.ovr && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#D4AF37] text-[#050814]">
                            {activePlayer.ovr}
                          </span>
                        )}
                      </div>
                      <h5 className="font-cinzel text-lg font-bold text-[#FBF8F0]">
                        {activePlayer.name}
                      </h5>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#A6A295] mb-1">
                    Тактична Роль
                  </div>
                  <div className="text-sm font-semibold text-[#D4AF37] font-cinzel">
                    {activePlayer.role}
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-[#A6A295] mb-1">
                    Ігрова Інструкція (EA FC 27 Pro Clubs)
                  </div>
                  <p className="text-xs sm:text-sm text-[#D5D0C6] leading-relaxed font-light">
                    {activePlayer.instruction}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#101C3D]/60 border border-[#C5A059]/30">
                  <p className="font-cormorant text-xs sm:text-sm text-[#F5EEDB] italic leading-relaxed">
                    {activePlayer.houseQuote}
                  </p>
                </div>

                <div className="text-[11px] text-[#A6A295] flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Відпрацьовано на тренувальних сесіях клубу</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
