import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const FORMATIONS = {
  '4-2-3-1': {
    name: '4-2-3-1 (Базова Схема Dr. House)',
    description: 'Максимальний тактичний баланс між контролем центру поля та стрімкими фланговими проривами.',
    players: [
      { id: 'gk', number: '13', pos: 'GK', x: 50, y: 88, name: 'psihi1986 / tr1p1k_1', role: 'Останній рубіж Brothers', ovr: '96 OVR', gamertag: 'tr1p1k_1 • psihi1986', instruction: 'Гра на виходах, сухі матчі на лінії та миттєве введення м’яча на фланги.', houseQuote: '«Холоднокровність у воротах дає впевненість усій десятці на полі.» — Dr. House' },
      { id: 'lb', number: '5', pos: 'LB', x: 18, y: 72, name: 'grizzy_ua', role: 'Лівий стопер / Фулбек', ovr: '91 OVR', gamertag: 'grizzy_ua', instruction: 'Персональна опіка флангу, перехоплення передач та домінування на стандартах.', houseQuote: '«Дисципліна на бровці — запорука відсутності контрвипадів.» — Dr. House' },
      { id: 'lcb', number: '4', pos: 'CB', x: 38, y: 74, name: 'BRS_Hasfer23 (TikTok • #4)', role: 'Скеля оборони • TikTok', ovr: '92 OVR', gamertag: 'BRS_Hasfer23', instruction: 'Зонна опіка, блокування дальніх ударів, лідер за кількістю перехоплень.', houseQuote: '«Надійність та спокій Hasfer тримають лінію оборони на замку.» — Dr. House' },
      { id: 'rcb', number: '99', pos: 'CB', x: 62, y: 74, name: 'Lexor_UA (Співвласник)', role: 'Повітряний панувач • Засновник', ovr: '90 OVR', gamertag: 'Lexor_UA', instruction: 'Виграш верхових єдиноборств після навісів, початок першої фази білд-апу.', houseQuote: '«Lexor на полі грає так само непохитно, як керує клубом Brothers.» — Dr. House' },
      { id: 'rb', number: '2', pos: 'RB', x: 82, y: 72, name: 'BRS_gorchak_ua (Співзасновник)', role: 'Фланговий перехоплювач', ovr: '90 OVR', gamertag: 'BRS_gorchak_ua', instruction: 'Нейтралізація швидкісних вінгерів суперника, жорсткий відбір м’яча.', houseQuote: '«Gorchak перекриває будь-які спроби прориву по бровці.» — Dr. House' },
      { id: 'lcdm', number: '8', pos: 'CDM', x: 36, y: 52, name: 'elaizer7', role: 'Box-to-Box Мотор', ovr: '91 OVR', gamertag: 'elaizer7', instruction: 'Високий пресинг у центрі поля, повернення володіння та розрізні асисти.', houseQuote: '«Опорна зона — це фортеця, де вирішується темп усього матчу.» — Dr. House' },
      { id: 'rcdm', number: '22', pos: 'CDM', x: 64, y: 52, name: 'BRS_B2B_Drew / Alex_Legeida', role: 'Deep-lying Playmaker', ovr: '89 OVR', gamertag: 'BRS_B2B_Drew', instruction: 'Зміна вектору атак, контроль м’яча під тиском та точний перший пас.', houseQuote: '«Вихід з-під пресингу починається з холоднокровного пасу опорника.» — Dr. House' },
      { id: 'lam', number: '17', pos: 'LAM', x: 22, y: 32, name: 'BRS_luneek1 (Streamer • #17)', role: 'Фланговий штурмовик • Streamer', ovr: '91 OVR', gamertag: 'BRS_luneek1', instruction: 'Зміщення в центр під удар, розіграш стінок, рекордні гольові передачі у штрафний.', houseQuote: '«Lunnek створює хаос на фланзі суперника за рахунок вибухової швидкості.» — Dr. House' },
      { id: 'cam', number: '11', pos: 'CAM', x: 50, y: 34, name: 'BRS_ETHE / BRS_PELTIK88', role: 'Серце атак Brothers', ovr: '90 OVR', gamertag: 'BRS_ETHE', instruction: 'Пошук простору між лініями захисту суперника, тонкі розрізні передачі на форварда.', houseQuote: '«CAM повинен думати на два кроки швидше за опорників суперника. Це мозок наших комбінацій.» — Dr. House' },
      { id: 'ram', number: '18', pos: 'RAM', x: 78, y: 32, name: 'BRS_YoungChamp18 / BRS_SiRiOuS38', role: 'Праве крило атаки', ovr: '95 OVR', gamertag: 'BRS_YoungChamp18', instruction: 'Простріли на дальню штангу, швидкісні забігання за спину захисникам.', houseQuote: '«Атакуй порожню зону за спиною фулбека суперника.» — Dr. House' },
      { id: 'st', number: '10', pos: 'ST', x: 50, y: 15, name: 'bogdanych10 / BRS_Nederfox', role: 'Ударне Вістря • Finisher', ovr: '92 OVR', gamertag: 'bogdanych10', instruction: 'Відкривання на лінії офсайду, миттєве завершення атак з обох ніг.', houseQuote: '«Наші страйкери здатні реалізувати навіть один напівмомент у топ-матчі.» — Dr. House' },
    ],
  },
  '3-5-2': {
    name: '3-5-2 (Атакувальне Домінування)',
    description: 'Агресивний високий пресинг із насиченим центром поля та дуетом чистих страйкерів.',
    players: [
      { id: 'gk', number: '13', pos: 'GK', x: 50, y: 88, name: 'psihi1986 / tr1p1k_1', role: 'Ліберо-кіпер', ovr: '96 OVR', gamertag: 'psihi1986', instruction: 'Висока лінія страховки трійки захисників при пресингу.', houseQuote: '«Сміливий вихід вперед рятує від довгих закидань.» — Dr. House' },
      { id: 'lcb', number: '5', pos: 'LCB', x: 28, y: 75, name: 'grizzy_ua', role: 'Лівий центральний захисник', ovr: '91 OVR', gamertag: 'grizzy_ua', instruction: 'Страховка лівого флангу при високому підключенні латераля.', houseQuote: '«Миттєве переміщення в ширину та виграний верх.» — Dr. House' },
      { id: 'cb', number: '4', pos: 'CB', x: 50, y: 77, name: 'BRS_Hasfer23 (ЦЗ #4)', role: 'Центральний стопер', ovr: '92 OVR', gamertag: 'BRS_Hasfer23', instruction: 'Керування висотою лінії оборони та штучного офсайду.', houseQuote: '«Лінія повинна рухатися як один організм.» — Dr. House' },
      { id: 'rcb', number: '2', pos: 'RCB', x: 72, y: 75, name: 'BRS_gorchak_ua / Hou5e', role: 'Правий центральний захисник', ovr: '90 OVR', gamertag: 'BRS_gorchak_ua', instruction: 'Читання передач у напівфланзі та перший пас у середню лінію.', houseQuote: '«Жодного вільного метра в карному майданчику.» — Dr. House' },
      { id: 'lm', number: '17', pos: 'LM', x: 14, y: 44, name: 'BRS_luneek1 (Streamer)', role: 'Латераль лівої бровки', ovr: '91 OVR', gamertag: 'BRS_luneek1', instruction: 'Покриття всієї бровки від прапорця до прапорця, кроси та простріли.', houseQuote: '«Витривалість та техніка 5★/5★ роблять фланг невпинним.» — Dr. House' },
      { id: 'cdm1', number: '8', pos: 'CDM', x: 38, y: 55, name: 'elaizer7', role: 'Захисний щит & Пресинг', ovr: '91 OVR', gamertag: 'elaizer7', instruction: 'Перехоплення передач на дузі штрафного та миттєвий перехід в атаку.', houseQuote: '«Контроль підбирань у центрі — ключ до домінування.» — Dr. House' },
      { id: 'cdm2', number: '6', pos: 'CDM', x: 62, y: 55, name: 'Alex_Legeida / SirGusya', role: 'Диспетчер центру поля', ovr: '89 OVR', gamertag: 'Alex_Legeida', instruction: 'Швидкі діагоналі на вільні фланги для розтягнення оборони.', houseQuote: '«Ширина атак ламає будь-який компактний блок.» — Dr. House' },
      { id: 'rm', number: '18', pos: 'RM', x: 86, y: 44, name: 'BRS_YoungChamp18', role: 'Фланговий мотор', ovr: '95 OVR', gamertag: 'BRS_YoungChamp18', instruction: 'Швидкісні проходи по флангу та низькі передачі під удар форвардам.', houseQuote: '«Простріл має бути максимально різким і своєчасним.» — Dr. House' },
      { id: 'cam', number: '11', pos: 'CAM', x: 50, y: 35, name: 'BRS_ETHE / BRS_Hallowed', role: 'Архітектор атак', ovr: '90 OVR', gamertag: 'BRS_ETHE', instruction: 'Підключення другим темпом під скидку дуету страйкерів.', houseQuote: '«Завжди контролюй зону перед півколом штрафного.» — Dr. House' },
      { id: 'lst', number: '44', pos: 'ST', x: 38, y: 16, name: 'BRS_Nederfox', role: 'Finisher (5★/5★)', ovr: '91 OVR', gamertag: 'BRS_Nederfox', instruction: 'Стягування захисника, обіграш один в один за рахунок 5★ фінтів.', houseQuote: '«Nederfox у штрафному розхитає будь-яку оборону Європи.» — Dr. House' },
      { id: 'rst', number: '10', pos: 'ST', x: 62, y: 16, name: 'bogdanych10', role: 'Головний Бомбардир #10', ovr: '92 OVR', gamertag: 'bogdanych10', instruction: 'Завершення комбінацій у дотик та відкривання між центральними захисниками.', houseQuote: '«Реалізація моментів без зайвих рухів — почерк бомбардира.» — Dr. House' },
    ],
  },
};

export default function TacticalBoard() {
  const [selectedFormation, setSelectedFormation] = useState('4-2-3-1');
  const [activePlayer, setActivePlayer] = useState(
    () => FORMATIONS['4-2-3-1'].players.find((p) => p.id === 'cam') || FORMATIONS['4-2-3-1'].players[0]
  );

  const currentFormation = FORMATIONS[selectedFormation] || FORMATIONS['4-2-3-1'];

  return (
    <div className="w-full rounded-2xl dark-glass p-6 sm:p-8 gold-border relative overflow-hidden text-left">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#C5A059]/20">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-cinzel">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Тактичний План Головного Тренера Dr. House</span>
          </div>
          <h4 className="font-cinzel text-xl sm:text-2xl font-bold text-[#FBF8F0] mt-1">
            {currentFormation.name}
          </h4>
        </div>

        {/* Formation Switcher */}
        <div className="flex items-center gap-2">
          {Object.keys(FORMATIONS).map((fmtKey) => (
            <button
              key={fmtKey}
              type="button"
              onClick={() => {
                setSelectedFormation(fmtKey);
                setActivePlayer(
                  FORMATIONS[fmtKey].players.find((p) => p.pos === 'CAM') || FORMATIONS[fmtKey].players[0]
                );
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
                  type="button"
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
                key={`${selectedFormation}-${activePlayer.id}`}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-6 rounded-xl bg-[#050814]/90 border border-[#C5A059]/40 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center font-cinzel text-base font-bold text-[#D4AF37]">
                      {activePlayer.pos}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A059]">
                          #{activePlayer.number} • {activePlayer.gamertag}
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
                  <span>Відпрацьовано на тренувальних сесіях клубу Brothers</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
