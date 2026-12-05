# Brothers Esports | Офіційний веб-сайт кіберклубу

Офіційний веб-портал українського кіберспортивного клубу **Brothers Esports (Brothers Syndicate)** в дисципліні EA Sports FC 27 Pro Clubs (VPG International, VPG Europe, VPG Ukraine та UCFL).

## 🏆 Про клуб
- **Засновники клубу:** Lexor (Олександр Спіян) та Gorchak (Петро Горчак)
- **Головний тренер:** Dr. House (Олександр Сірик)
- **Титули:** Володарі Кубка UCFL (10 Сезон)
- **Арена змагань:** VPG Europe League Four, Super League Sundays, UCFL

---

## 🛠️ Технологічний стек
- **Frontend Core:** React 19, React DOM 19
- **Build Tool:** Vite 8, @vitejs/plugin-react
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Vanilla CSS tokens & dark glassmorphism
- **Animations:** Framer Motion 14
- **Icons:** Lucide React
- **Linter:** Oxlint
- **Audio & Visuals:** Web Audio API (генератор клубної атмосфери та Canvas частотний аудіо-візуалізатор)
- **Deployment:** Netlify

---

## 📂 Структура проєкту

```
src/
├── components/
│   ├── Amsterdam.jsx         # Золотий VIP-квиток на річний офлайн-турнір в Амстердамі
│   ├── AppModal.jsx          # Модальне вікно завантаження мобільного додатку BRS Pro
│   ├── Arena.jsx             # Зала Слави, Кубок UCFL, таблиці ліг та модалка призових
│   ├── BrandLogos.jsx        # Офіційні векторні логотипи App Store та Google Play
│   ├── CountdownTimer.jsx    # Зворотний відлік до старту сезону VPG
│   ├── Empire.jsx            # Медіа-відділ, музичний лейбл Spiian Production, плеєр гімну
│   ├── ErrorBoundary.jsx     # Захисний шар від неочікуваних помилок рендерингу
│   ├── Footer.jsx            # Соцмережі (YouTube, TikTok, Telegram), копірайт
│   ├── Hero.jsx              # Головний екран, герб клубу, слогани, лічильники
│   ├── IPhoneFrame.jsx       # Реалістичний титановий макет iPhone 16 Pro
│   ├── Navbar.jsx            # Верхня панель навігації, мобільне меню
│   ├── ParticleBackground.jsx# Canvas генератор золотих іскор
│   ├── RosterShowcase.jsx    # Інтерактивний ростер (18 карток, фільтри, пошук)
│   ├── Syndicate.jsx         # Рада директорів клубу, маніфест, тактична дошка
│   ├── TacticalBoard.jsx     # Інтерактивне тактичне поле 4-2-3-1 та 3-5-2
│   └── TiltCard.jsx          # 3D гіроскопічний нахил карток
├── App.jsx                   # Головний лейаут, синтезатор атмосфери
├── index.css                 # Дизайн-система Tailwind v4, золоті градієнти
└── main.jsx                  # Точка входу з ErrorBoundary
```

---

## 🚀 Запуск та розробка

### 1. Встановлення залежностей
```bash
npm install
```

### 2. Запуск локального сервера розробки
```bash
npm run dev
```

### 3. Перевірка коду (Lint)
```bash
npm run lint
```

### 4. Збірка для продакшну
```bash
npm run build
```

Готовий оптимізований проєкт зберігається в папці `dist/`.

---

## 🌐 Деплой на Netlify
Проєкт налаштований для миттєвого розгортання на Netlify:
- Файли конфігурації: `netlify.toml` та `public/_headers` (безпечні заголовки, відкрита індексація для AI та пошуковиків, SPA fallback).
- Для оновлення перетягніть вміст зібраної папки `dist/` у Netlify Drop.
