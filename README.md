# Brothers | Офіційний веб-сайт кіберклубу

Офіційний веб-портал українського кіберспортивного клубу **Brothers** у дисципліні EA Sports FC 27 Pro Clubs (UCFL, VPG Europe, VPG International та VPG Pro Series).

## 🏆 Про клуб
- **Офіційна назва:** Brothers (`EA ID: 11737`)
- **Засновники клубу:** Lexor (Олександр Спіян) та Gorchak (Петро Горчак)
- **Головний тренер:** Dr. House (Олександр Сірик)
- **Титули:** Володарі Кубка UCFL (10 Сезон)
- **Турніри:** Ліга та Кубок UCFL (`ucfl.pro`), VPG Europe League Four, VPG SuperLeague Series, VPG European Pro Series (`virtualprogaming.com`)

---

## 🔄 Двоканальна синхронізація статистики (`ucfl.pro` + `VPG`)

Проєкт містить автоматичний сканер `scripts/sync-stats.mjs`, який розділяє джерела правди:
1. **`ucfl.pro` (`https://www.ucfl.pro/teams/4`)** — виключне джерело даних для **ліги UCFL**, **Кубка UCFL**, актуального складу та детальної статистики гравців у UCFL (за сезон та за весь час).
2. **`virtualprogaming.com` (`https://api.virtualprogaming.com/public`)** — джерело даних для всіх **інших ліг VPG** (`League Four`, `SuperLeague Series`), кубкових турнірів **VPG Pro Series** (сітка плей-оф та набрані `Cup Points`) і статистики гравців у VPG (без дублювання дзеркала UCFL).

Оновлення даних вручну:
```bash
npm run sync
```

Автоматичне оновлення за розкладом налаштовано у GitHub Actions (`.github/workflows/sync-club-stats.yml`).

---

## 🚀 Запуск та розробка

```bash
npm install
npm run dev      # локальний сервер розробки
npm run sync     # сканування свіжої статистики з ucfl.pro та VPG
npm run lint     # перевірка коду (oxlint)
npm run build    # продакшн-збірка в dist/
```
