import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const META_PATH = path.join(ROOT_DIR, 'src', 'data', 'playersMeta.json');
const SRC_OUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'clubStats.json');
const PUB_OUT_PATH = path.join(ROOT_DIR, 'public', 'data', 'club-stats.json');

const VPG_API = 'https://api.virtualprogaming.com/public';
const VPG_CDN = 'https://virtualprogaming.com/cdn-cgi/imagedelivery/cl8ocWLdmZDs72LEaQYaYw/';

function vpgLogo(logoId) {
  return logoId ? `${VPG_CDN}${logoId}/public` : null;
}
const VPG_UCFL_LEAGUE_ID = 2027; // Excluded from VPG stats because ucfl.pro is authoritative for UCFL

const POS_EN_TO_UK = {
  GK: { posUk: 'ВРТ', posCategory: 'DEFENSE' },
  CB: { posUk: 'ЦЗ', posCategory: 'DEFENSE' },
  LB: { posUk: 'ЛЗ', posCategory: 'DEFENSE' },
  RB: { posUk: 'ПЗ', posCategory: 'DEFENSE' },
  LWB: { posUk: 'ЛЗ', posCategory: 'DEFENSE' },
  RWB: { posUk: 'ПЗ', posCategory: 'DEFENSE' },
  CDM: { posUk: 'ЦОП', posCategory: 'MIDFIELD' },
  CM: { posUk: 'ЦП', posCategory: 'MIDFIELD' },
  CAM: { posUk: 'ЦАП', posCategory: 'MIDFIELD' },
  LM: { posUk: 'ЛП', posCategory: 'ATTACK' },
  RM: { posUk: 'ПП', posCategory: 'ATTACK' },
  LW: { posUk: 'ЛП', posCategory: 'ATTACK' },
  RW: { posUk: 'ПП', posCategory: 'ATTACK' },
  WM: { posUk: 'ЛП', posCategory: 'ATTACK' },
  ST: { posUk: 'ФРВ', posCategory: 'ATTACK' },
  CF: { posUk: 'ФРВ', posCategory: 'ATTACK' },
};

function parseFirstNum(cell) {
  if (!cell) return 0;
  const first = String(cell).trim().split(/\s+/)[0].replace(',', '.');
  const n = Number(first);
  return Number.isFinite(n) ? n : 0;
}

async function findBrowserExecutable() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ];
  for (const p of candidates) {
    try {
      await fs.access(p);
      return p;
    } catch {
      // try next
    }
  }
  return undefined;
}

async function fetchJsonSafe(url) {
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function roundStageLabel(totalMatchesInRound) {
  switch (totalMatchesInRound) {
    case 32:
      return { code: 'R064', label: '1/32 Фіналу (R064)', pointsLT: 30 };
    case 16:
      return { code: 'R032', label: '1/16 Фіналу (R032)', pointsLT: 40 };
    case 8:
      return { code: 'R016', label: '1/8 Фіналу (R016)', pointsLT: 60 };
    case 4:
      return { code: 'QF', label: 'Чвертьфінал (1/4)', pointsLT: 80 };
    case 2:
      return { code: 'SF', label: 'Півфінал (1/2)', pointsLT: 110 };
    case 1:
      return { code: 'FINAL', label: 'Гранд-Фінал', pointsLT: 140 };
    default:
      return { code: `R-${totalMatchesInRound}`, label: 'Плей-оф', pointsLT: 30 };
  }
}

async function scrapeUcfl(ucflTeamUrl) {
  console.log('📡 [UCFL] Scanning ucfl.pro via headless browser...');
  const executablePath = await findBrowserExecutable();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage();
    await page.goto(ucflTeamUrl, { waitUntil: 'networkidle', timeout: 35000 });
    await page.waitForTimeout(1500);

    // 1. Club overview & Recent Results (default tab)
    const teamHeaderAndResults = await page.evaluate(() => {
      const chips = {};
      document.querySelectorAll('.quick-stats__chip').forEach((el) => {
        const txt = el.innerText.replace(/\s+/g, ' ').trim();
        if (txt.includes('Matches:')) chips.matches = parseInt(txt.split(':')[1], 10) || 0;
        if (txt.includes('Win Rate:')) chips.winRate = parseFloat(txt.split(':')[1]) || 0;
        if (txt.includes('Elo:')) chips.elo = parseInt(txt.split(':')[1], 10) || 0;
      });
      const wTxt = document.querySelector('.badge--win')?.innerText || '0';
      const dTxt = document.querySelector('.badge--draw')?.innerText || '0';
      const lTxt = document.querySelector('.badge--loss')?.innerText || '0';
      chips.wins = parseInt(wTxt, 10) || 0;
      chips.draws = parseInt(dTxt, 10) || 0;
      chips.losses = parseInt(lTxt, 10) || 0;

      const recentMatches = [...document.querySelectorAll('.claimed-board .list-group-item')].slice(0, 10).map((item) => {
        const lines = item.innerText.split('\n').map((s) => s.trim()).filter(Boolean);
        const badgeEl = item.querySelector('.badge');
        const outcome = badgeEl?.className.includes('success')
          ? 'W'
          : badgeEl?.className.includes('danger')
          ? 'L'
          : 'D';
        return {
          opponent: lines[0] || '',
          opponentLogo: item.querySelector('img')?.src || null,
          competition: lines[1] || 'UCFL Season 11',
          score: badgeEl?.innerText.trim() || '',
          outcome,
          date: lines[lines.length - 1] || '',
        };
      });

      return { summary: chips, recentMatches };
    });

    // 2. Upcoming UCFL Matches
    const upBtn = page.locator('button.nav-link:has-text("Upcoming Matches")').first();
    let upcomingMatches = [];
    if (await upBtn.count()) {
      await upBtn.click();
      await page.waitForTimeout(1000);
      upcomingMatches = await page.evaluate(() => {
        return [...document.querySelectorAll('.claimed-board .list-group-item, .tabs-container ~ div .list-group-item')]
          .slice(0, 6)
          .map((item) => {
            const lines = item.innerText.split('\n').map((s) => s.trim()).filter(Boolean);
            return {
              opponent: lines[0] || '',
              opponentLogo: item.querySelector('img')?.src || null,
              competition: lines[1] || 'UCFL Season 11',
              date: lines[lines.length - 1] || '',
            };
          })
          .filter((m) => m.opponent && /\d{4}-\d{2}-\d{2}/.test(m.date));
      });
    }

    // 3. Live UCFL Roster
    await page.locator('button.nav-link:has-text("Roster")').first().click();
    await page.waitForTimeout(1200);
    const liveRoster = await page.evaluate(() => {
      const container = document.querySelector('.tabs-container')?.nextElementSibling;
      if (!container) return [];
      const text = container.innerText;
      const lines = text.split('\n').map((s) => s.trim()).filter(Boolean);
      const players = [];
      const validPos = new Set(['GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'WM', 'LM', 'RM', 'LW', 'RW', 'ST', 'CF']);
      for (let i = 0; i < lines.length; i++) {
        if (validPos.has(lines[i]) && i >= 1) {
          let candidate = lines[i - 1].replace(/🇺🇦/g, '').trim();
          if (candidate.length <= 2 && i >= 2) {
            candidate = lines[i - 2].replace(/🇺🇦/g, '').trim();
          }
          if (candidate && !/^\d+$/.test(candidate) && !candidate.includes('(')) {
            players.push({ handle: candidate, position: lines[i] });
          }
        }
      }
      return players;
    });

    // 4. Transfers
    await page.locator('button.nav-link:has-text("Transfers")').first().click();
    await page.waitForTimeout(1000);
    const transfers = await page.evaluate(() => {
      const rows = [...document.querySelectorAll('table tbody tr')].slice(0, 12);
      return rows.map((tr) => {
        const tds = [...tr.querySelectorAll('td')].map((td) => td.innerText.trim());
        return {
          date: tds[0] || '',
          player: tds[1] || '',
          from: tds[2] || '',
          to: tds[4] || '',
          type: tds[4] === 'Brothers' ? 'IN' : 'OUT',
          note: tds[5] || '',
        };
      });
    });

    // 5. Team Stats
    await page.locator('button.nav-link:has-text("Team Stats")').first().click();
    await page.waitForTimeout(1000);
    const teamDetailed = await page.evaluate(() => {
      const txt = document.querySelector('.tabs-container')?.nextElementSibling?.innerText.replace(/\s+/g, ' ') || '';
      const pick = (re) => {
        const m = txt.match(re);
        return m ? m[1] : null;
      };
      return {
        cleanSheets: Number(pick(/Clean Sheets\s+(\d+)/i) || 0),
        goalsScored: Number(pick(/(\d+)\s+Scored/i) || 0),
        goalsConceded: Number(pick(/(\d+)\s+Conceded/i) || 0),
        avgPossession: pick(/Avg Possession\s+([\d.]+%)/i) || '51.1%',
        passSuccess: pick(/Pass Success Rate\s+([\d.]+%)/i) || '80.4%',
        avgXg: Number(pick(/Avg xG\s+([\d.]+)/i) || 0),
      };
    });

    // 6. Player Stats (All-time UCFL + Season 11 UCFL)
    await page.locator('button.nav-link:has-text("Player Stats")').first().click();
    await page.waitForTimeout(1300);
    const absBtn = page.locator('button:has-text("Show absolute stats")').first();
    if (await absBtn.count()) {
      await absBtn.click();
      await page.waitForTimeout(900);
    }

    async function extractPlayerStatsForCurrentSeasonSelection() {
      const byPlayer = {};
      const ensure = (name) => {
        if (!byPlayer[name]) {
          byPlayer[name] = {
            matches: 0,
            goals: 0,
            assists: 0,
            rating: 0,
            posWon: 0,
            passPct: 0,
            tackles: 0,
            interceptions: 0,
            blocks: 0,
            clearances: 0,
            saves: 0,
            savePct: 0,
            goalsConceded: 0,
          };
        }
        return byPlayer[name];
      };

      // Summary subtab
      await page.locator('.tabs-container ~ div button.nav-link:has-text("Summary")').first().click();
      await page.waitForTimeout(800);
      const summaryRows = await page.evaluate(() =>
        [...document.querySelectorAll('table tbody tr')].map((tr) =>
          [...tr.querySelectorAll('td')].map((td) => td.innerText.trim().replace(/\s+/g, ' '))
        )
      );
      for (const r of summaryRows) {
        if (!r[1]) continue;
        const p = ensure(r[1]);
        p.rating = parseFirstNum(r[3]);
        p.goals = parseFirstNum(r[4]);
        p.assists = parseFirstNum(r[5]);
        p.posWon = parseFirstNum(r[11]);
        p.passPct = parseFirstNum(r[15]);
        p.matches = parseFirstNum(r[17]);
      }

      // Defending subtab
      const defBtn = page.locator('.tabs-container ~ div button.nav-link:has-text("Defending")').first();
      if (await defBtn.count()) {
        await defBtn.click();
        await page.waitForTimeout(800);
        const defRows = await page.evaluate(() =>
          [...document.querySelectorAll('table tbody tr')].map((tr) =>
            [...tr.querySelectorAll('td')].map((td) => td.innerText.trim().replace(/\s+/g, ' '))
          )
        );
        for (const r of defRows) {
          if (!r[1]) continue;
          const p = ensure(r[1]);
          p.tackles = parseFirstNum(r[4]); // tackles won
          p.interceptions = parseFirstNum(r[7]);
          p.blocks = parseFirstNum(r[8]);
          p.clearances = parseFirstNum(r[9]);
        }
      }

      // Goalkeeping subtab
      const gkBtn = page.locator('.tabs-container ~ div button.nav-link:has-text("Goalkeeping")').first();
      if (await gkBtn.count()) {
        await gkBtn.click();
        await page.waitForTimeout(800);
        const gkRows = await page.evaluate(() =>
          [...document.querySelectorAll('table tbody tr')].map((tr) =>
            [...tr.querySelectorAll('td')].map((td) => td.innerText.trim().replace(/\s+/g, ' '))
          )
        );
        for (const r of gkRows) {
          if (!r[1]) continue;
          const saves = parseFirstNum(r[4]);
          const shotsAgainst = parseFirstNum(r[3]);
          if (saves > 0 || shotsAgainst > 0) {
            const p = ensure(r[1]);
            p.saves = saves;
            p.goalsConceded = parseFirstNum(r[5]);
            p.savePct = parseFirstNum(r[6]);
          }
        }
      }

      return byPlayer;
    }

    const playerStatsAllTime = await extractPlayerStatsForCurrentSeasonSelection();

    // Select Season 11
    const seasonSelect = page.locator('.tabs-container ~ div select.form-select').first();
    let currentSeasonNumber = 11;
    let playerStatsSeason = {};
    if (await seasonSelect.count()) {
      const options = await seasonSelect.locator('option').evaluateAll((opts) =>
        opts.map((o) => ({ val: o.value, label: o.textContent?.trim() || '' }))
      );
      const latestOpt = options.find((o) => o.val && /^\d+$/.test(o.val));
      if (latestOpt) {
        currentSeasonNumber = Number(latestOpt.val);
        await seasonSelect.selectOption(latestOpt.val);
        await page.waitForTimeout(1000);
        playerStatsSeason = await extractPlayerStatsForCurrentSeasonSelection();
      }
    }

    // 7. Homepage Standings (League) + UCFL Cup Bracket (Cup)
    await page.goto('https://www.ucfl.pro/', { waitUntil: 'networkidle', timeout: 35000 });
    await page.waitForTimeout(1200);

    const leagueStandings = await page.evaluate(() => {
      const rows = [...document.querySelectorAll('table tbody tr')];
      return rows
        .map((tr) => {
          const tds = [...tr.querySelectorAll('td')].map((td) => td.innerText.trim().replace(/\s+/g, ' '));
          if (tds.length < 8) return null;
          const [gf, ga] = (tds[6] || '0:0').split(':').map((x) => parseInt(x, 10) || 0);
          return {
            rank: parseInt(tds[0], 10) || 0,
            team: tds[1] || '',
            logo: tr.querySelector('img')?.src || null,
            played: parseInt(tds[2], 10) || 0,
            wins: parseInt(tds[3], 10) || 0,
            draws: parseInt(tds[4], 10) || 0,
            losses: parseInt(tds[5], 10) || 0,
            gf,
            ga,
            gd: parseInt(tds[7], 10) || 0,
            points: parseInt(tds[8], 10) || 0,
            form: tds[9] ? tds[9].replace(/\s+/g, '').split('') : [],
          };
        })
        .filter(Boolean);
    });

    const brothersStanding = leagueStandings.find((r) => r.team.toLowerCase() === 'brothers') || null;

    // UCFL Cup bracket (homepage → "Cup" switch)
    let ucflCup = {
      season: currentSeasonNumber,
      defendingChampions: true,
      previousTitle: 'Володарі Кубка UCFL (Сезон 10)',
      rounds: [],
      brothersPath: [],
      currentStage: 'Чвертьфінал',
      currentStageCode: 'QF',
      projectedOpponent: null,
      eliminated: false,
    };

    const cupSwitch = page.locator('button:has-text("Cup")').first();
    if (await cupSwitch.count()) {
      await cupSwitch.click();
      await page.waitForTimeout(1500);
      const rounds = await page.evaluate(() => {
        return [...document.querySelectorAll('.cup-bracket .cup-bracket-round')].map((roundEl) => {
          const title = roundEl.querySelector('.cup-bracket-round-title')?.innerText.trim() || '';
          const matches = [...roundEl.querySelectorAll('.cup-bracket-match')].map((mEl) => {
            const teams = [...mEl.querySelectorAll('.cup-bracket-team')].map((tEl) => {
              const scoreEl = tEl.querySelector('.cup-bracket-team-score');
              const penEl = tEl.querySelector('.cup-bracket-team-penalties');
              const penText = penEl?.innerText.replace(/[()]/g, '').trim() || '';
              const rawScore = scoreEl ? scoreEl.innerText.replace(penEl?.innerText || '', '').trim() : '';
              return {
                name: tEl.querySelector('.cup-bracket-team-name')?.innerText.trim() || tEl.innerText.trim(),
                logo: tEl.querySelector('img')?.src || null,
                score: rawScore === '' ? null : Number(rawScore),
                penalties: penText === '' ? null : Number(penText),
                winner: tEl.className.includes('cup-bracket-winner'),
                loser: tEl.className.includes('cup-bracket-loser'),
              };
            });
            return {
              date: mEl.querySelector('.cup-bracket-match-date')?.innerText.trim() || null,
              teams,
            };
          });
          return { title, matches };
        });
      });

      const codeFor = (title, count) => {
        const t = title.toUpperCase();
        if (t.includes('SEMI')) return { code: 'SF', label: '1/2' };
        if (t.includes('QUARTER')) return { code: 'QF', label: '1/4' };
        if (t === 'FINAL' || t.endsWith(' FINAL') || t === 'ФІНАЛ') return { code: 'FINAL', label: 'Фінал' };
        if (t.includes('1/8') || count === 8) return { code: 'R016', label: '1/8' };
        if (t.includes('1/16') || count === 16) return { code: 'R032', label: '1/16' };
        return { code: t, label: title };
      };

      const normalizedRounds = rounds.map((r) => {
        const meta = codeFor(r.title, r.matches.length);
        return { ...meta, title: r.title, matches: r.matches };
      });

      if (normalizedRounds.length) {
        ucflCup.rounds = normalizedRounds.map((r) => ({
          code: r.code,
          label: r.label,
          matches: r.matches.map((m) => ({
            date: m.date,
            teams: m.teams.map((t) => ({ name: t.name, logo: t.logo, score: t.score, penalties: t.penalties, winner: t.winner })),
          })),
        }));

        // Walk the bracket to build Brothers' path
        const isBro = (t) => t?.name?.toLowerCase() === 'brothers';
        let alive = true;
        let lastStage = null;
        for (let ri = 0; ri < normalizedRounds.length; ri++) {
          const r = normalizedRounds[ri];
          const mIdx = r.matches.findIndex((m) => m.teams.some(isBro));
          if (mIdx === -1) continue;
          const m = r.matches[mIdx];
          const me = m.teams.find(isBro);
          const opp = m.teams.find((t) => !isBro(t)) || null;
          const isBye = !opp || /default|bye/i.test(opp.name) || m.teams.length < 2 || opp.name === '';
          const played = me.score !== null && opp?.score !== null && opp?.score !== undefined;
          let outcome = 'SCHEDULED';
          if (isBye) outcome = 'BYE';
          else if (me.winner) outcome = 'W';
          else if (opp?.winner) outcome = 'L';
          else if (played) outcome = me.score > opp.score ? 'W' : me.score < opp.score ? 'L' : 'D';

          ucflCup.brothersPath.push({
            stageCode: r.code,
            stageLabel: r.label,
            matchIndex: mIdx,
            opponent: isBye ? null : opp.name,
            opponentLogo: isBye ? null : opp.logo,
            score: played && !isBye ? `${me.score}:${opp.score}` : null,
            penalties: me.penalties !== null && opp?.penalties !== null && opp?.penalties !== undefined ? `${me.penalties}:${opp.penalties}` : null,
            date: m.date,
            outcome,
          });
          lastStage = { roundIndex: ri, matchIndex: mIdx, outcome };
          if (outcome === 'L') alive = false;
        }

        ucflCup.eliminated = !alive;

        if (lastStage && alive) {
          const advanced = ['W', 'BYE'].includes(lastStage.outcome);
          const nextRoundIdx = advanced ? lastStage.roundIndex + 1 : lastStage.roundIndex;
          const nextRound = normalizedRounds[nextRoundIdx];
          if (nextRound) {
            ucflCup.currentStageCode = nextRound.code;
            ucflCup.currentStage = nextRound.code === 'FINAL' ? 'Фінал' : nextRound.code === 'SF' ? 'Півфінал' : nextRound.code === 'QF' ? 'Чвертьфінал' : nextRound.label;

            // Projected opponent: winner of the sibling match in the previous round
            if (advanced) {
              const prevRound = normalizedRounds[lastStage.roundIndex];
              const siblingIdx = lastStage.matchIndex % 2 === 0 ? lastStage.matchIndex + 1 : lastStage.matchIndex - 1;
              const sibling = prevRound.matches[siblingIdx];
              const siblingWinner = sibling?.teams.find((t) => t.winner);
              if (siblingWinner) {
                const loser = sibling.teams.find((t) => !t.winner);
                const fmt = (t) => `${t.score ?? ''}${t.penalties !== null ? ` (${t.penalties})` : ''}`;
                ucflCup.projectedOpponent = {
                  name: siblingWinner.name,
                  logo: siblingWinner.logo,
                  via: loser ? `${siblingWinner.name} ${fmt(siblingWinner)}:${fmt(loser)} ${loser.name}`.replace(/\s+:/, ':') : null,
                };
              }
            }
          } else if (lastStage.outcome === 'W') {
            ucflCup.currentStage = 'Чемпіони 🏆';
            ucflCup.currentStageCode = 'CHAMPION';
          }
        } else if (!alive) {
          ucflCup.currentStage = 'Вибули';
          ucflCup.currentStageCode = 'OUT';
        }
      }
    }

    return {
      season: currentSeasonNumber,
      clubOverview: {
        ...teamHeaderAndResults.summary,
        ...teamDetailed,
      },
      standing: brothersStanding,
      tableTop: leagueStandings.slice(0, 6),
      recentMatches: teamHeaderAndResults.recentMatches,
      upcomingMatches,
      roster: liveRoster,
      transfers,
      playerStatsSeason,
      playerStatsAllTime,
      cup: ucflCup,
    };
  } finally {
    await browser.close();
  }
}

async function scrapeVpg(meta) {
  console.log('🌍 [VPG] Fetching non-UCFL leagues, Pro Series Cups, and player stats from VPG API...');
  const slug = meta.club.vpgTeamSlug;
  const teamId = meta.club.vpgTeamId;

  const [teamInfo, teamRecord, trophies, contracts, l4TableRaw, l4Seasons] = await Promise.all([
    fetchJsonSafe(`${VPG_API}/teams/${slug}/`),
    fetchJsonSafe(`${VPG_API}/teams/${slug}/record/`),
    fetchJsonSafe(`${VPG_API}/teams/${slug}/trophies/`),
    fetchJsonSafe(`${VPG_API}/teams/${slug}/contracts/`),
    fetchJsonSafe(`${VPG_API}/leagues/League-4-PS5/table/`),
    fetchJsonSafe(`${VPG_API}/leagues/League-4-PS5/seasons/`),
  ]);

  const currentVpgSeason = Array.isArray(l4Seasons) && l4Seasons.length ? l4Seasons[0] : 20;

  // 1. VPG Europe League Four standing
  const l4Table = Array.isArray(l4TableRaw)
    ? l4TableRaw.map((row, idx) => ({
        rank: idx + 1,
        team: row.team_name,
        slug: row.team_slug,
        logo: vpgLogo(row.team_logo),
        played: row.played,
        wins: row.wins,
        draws: row.draws,
        losses: row.losses,
        gf: row.score_for,
        ga: row.score_against,
        gd: row.score_for - row.score_against,
        points: row.points,
      }))
    : [];
  const l4Standing = l4Table.find((r) => r.slug === slug || r.team === 'Brothers') || null;

  // 2. Helper to scan a VPG Cup / Tournament (European Pro Series LT, SuperLeague Series, etc.)
  async function scanTournament(tSlug, displayName, tierLabel) {
    const [info, groupsRaw, totalRoundsObj] = await Promise.all([
      fetchJsonSafe(`${VPG_API}/tournaments/${encodeURIComponent(tSlug)}/`),
      fetchJsonSafe(`${VPG_API}/tournaments/${encodeURIComponent(tSlug)}/groups/`),
      fetchJsonSafe(`${VPG_API}/tournaments/${encodeURIComponent(tSlug)}/knockout/total_rounds/`),
    ]);

    let groupStanding = null;
    let groupSize = 0;
    if (Array.isArray(groupsRaw)) {
      for (let gIdx = 0; gIdx < groupsRaw.length; gIdx++) {
        const grp = groupsRaw[gIdx];
        const idx = grp.findIndex((t) => t.team_slug === slug || t.team_name === 'Brothers');
        if (idx !== -1) {
          const row = grp[idx];
          groupSize = grp.length;
          groupStanding = {
            groupNumber: gIdx + 1,
            rank: idx + 1,
            totalTeams: grp.length,
            played: row.played,
            wins: row.wins,
            draws: row.draws,
            losses: row.losses,
            gf: row.score_for,
            ga: row.score_against,
            gd: row.score_for - row.score_against,
            points: row.points,
          };
          break;
        }
      }
    }

    const totalRounds = typeof totalRoundsObj === 'number'
      ? totalRoundsObj
      : totalRoundsObj?.total_rounds || 0;

    const knockoutMatches = [];
    const rounds = [];
    for (let r = 0; r < totalRounds; r++) {
      const roundArr = await fetchJsonSafe(
        `${VPG_API}/tournaments/${encodeURIComponent(tSlug)}/knockout/matches/?round_num=${r}`
      );
      if (!Array.isArray(roundArr) || roundArr.length === 0) continue;
      const stageMeta = roundStageLabel(roundArr.length);
      rounds.push({ index: r, code: stageMeta.code, label: stageMeta.label, matches: roundArr.length, pointsLT: stageMeta.pointsLT });
      const broMatches = roundArr.filter(
        (m) => m.home_slug === slug || m.away_slug === slug || m.home_name === 'Brothers' || m.away_name === 'Brothers'
      );
      for (const m of broMatches) {
        const isHome = m.home_name === 'Brothers' || m.home_slug === slug;
        const myScore = isHome ? m.home_score : m.away_score;
        const oppScore = isHome ? m.away_score : m.home_score;
        const opponent = isHome ? m.away_name : m.home_name;
        const outcome =
          m.status !== 'complete'
            ? 'SCHEDULED'
            : myScore > oppScore
            ? 'W'
            : myScore < oppScore
            ? 'L'
            : 'D';
        knockoutMatches.push({
          id: m.id,
          roundIndex: r,
          stageCode: stageMeta.code,
          stageLabel: stageMeta.label,
          guaranteedPointsLT: stageMeta.pointsLT,
          datetime: m.datetime,
          status: m.status,
          isHome,
          opponent,
          opponentLogo: vpgLogo(isHome ? m.away_logo : m.home_logo),
          score: m.status === 'complete' ? `${myScore}:${oppScore}` : 'VS',
          homeName: m.home_name,
          awayName: m.away_name,
          outcome,
        });
      }
    }

    let currentStage = groupStanding ? 'Груповий етап' : 'Очікується';
    let guaranteedCupPoints = groupStanding ? 10 : 0;
    if (knockoutMatches.length > 0) {
      const latest = knockoutMatches[knockoutMatches.length - 1];
      currentStage = latest.stageLabel;
      guaranteedCupPoints = Math.max(guaranteedCupPoints, latest.guaranteedPointsLT);
      if (latest.stageCode === 'FINAL' && latest.outcome === 'W') {
        currentStage = 'Чемпіони Кубка 🏆';
        guaranteedCupPoints = 200;
      }
    }

    return {
      slug: tSlug,
      name: displayName || info?.name || tSlug,
      tier: tierLabel,
      season: info?.season || currentVpgSeason,
      groupStanding,
      groupSize,
      totalRounds,
      rounds,
      currentStage,
      guaranteedCupPoints,
      eliminated: knockoutMatches.some((m) => m.outcome === 'L'),
      knockoutMatches,
    };
  }

  const [proSeriesLT, sundayCup] = await Promise.all([
    scanTournament('European-Pro-Series-LT', 'VPG Pro Series Cup', 'European Pro Series • Lower Tier'),
    scanTournament('SuperLeague-Series', 'Sunday League Cup', 'VPG SuperLeague Series • Неділя'),
  ]);

  // 3. Per-player VPG Season 20 match_data (STRICTLY excluding UCFL league_id=2027!)
  const matchLeagueCache = new Map();
  async function getMatchMeta(matchId) {
    if (matchLeagueCache.has(matchId)) return matchLeagueCache.get(matchId);
    const m = await fetchJsonSafe(`${VPG_API}/matches/${matchId}/`);
    const metaInfo = m
      ? {
          id: m.id,
          leagueId: m.league_id,
          leagueName: m.league_name,
          tournamentId: m.tournament_id,
          tournamentName: m.tournament_name,
          datetime: m.datetime,
          homeName: m.home_name,
          awayName: m.away_name,
          homeLogo: m.home_logo,
          awayLogo: m.away_logo,
          homeScore: m.home_score,
          awayScore: m.away_score,
          status: m.status,
        }
      : { id: matchId, leagueId: null, tournamentId: null };
    matchLeagueCache.set(matchId, metaInfo);
    return metaInfo;
  }

  const activeContracts = Array.isArray(contracts) ? contracts : [];
  const vpgPlayerStats = {};

  // Fetch all player match_data in parallel batches of 8
  const rawByUser = new Map();
  const uniqueMatchIds = new Set();

  for (let i = 0; i < activeContracts.length; i += 8) {
    const batch = activeContracts.slice(i, i + 8);
    await Promise.all(
      batch.map(async (c) => {
        if (!c.username) return;
        const rawEntries = await fetchJsonSafe(
          `${VPG_API}/users/${encodeURIComponent(c.username)}/match_data/?season=${currentVpgSeason}`
        );
        if (!Array.isArray(rawEntries)) return;
        const clubEntries = rawEntries.filter((e) => e.team_id === teamId);
        rawByUser.set(c.username, { contract: c, entries: clubEntries });
        for (const e of clubEntries) {
          if (e.match_id) uniqueMatchIds.add(e.match_id);
        }
      })
    );
  }

  // Prefetch all unique match metadata in parallel batches of 12
  const matchIdsArr = [...uniqueMatchIds];
  for (let i = 0; i < matchIdsArr.length; i += 12) {
    await Promise.all(matchIdsArr.slice(i, i + 12).map((mId) => getMatchMeta(mId)));
  }

  for (const [username, { contract: c, entries: clubEntries }] of rawByUser.entries()) {
    let matches = 0;
    let goals = 0;
    let assists = 0;
    let cleanSheets = 0;
    let saves = 0;
    let tackles = 0;
    let passes = 0;
    let ratingSum = 0;
    let ratedCount = 0;
    let cupMatches = 0;
    let cupGoals = 0;
    let cupAssists = 0;

    for (const entry of clubEntries) {
      const mMeta = matchLeagueCache.get(entry.match_id) || {};
      // Crucial rule: UCFL stats come ONLY from ucfl.pro, exclude VPG's UCFL mirror!
      if (mMeta.leagueId === VPG_UCFL_LEAGUE_ID) continue;

      matches += 1;
      goals += entry.goals || 0;
      assists += entry.assists || 0;
      cleanSheets += entry.clean_sheet || 0;
      saves += entry.saves || 0;
      tackles += entry.tackles_made || 0;
      passes += entry.passes_made || 0;
      if (entry.match_rating && entry.match_rating > 0) {
        ratingSum += entry.match_rating;
        ratedCount += 1;
      }
      if (mMeta.tournamentId) {
        cupMatches += 1;
        cupGoals += entry.goals || 0;
        cupAssists += entry.assists || 0;
      }
    }

    vpgPlayerStats[username.toLowerCase()] = {
      username,
      position: c.position,
      nationality: c.nationality,
      isAssistant: Boolean(c.is_assistant),
      season: currentVpgSeason,
      matches,
      goals,
      assists,
      cleanSheets,
      saves,
      tackles,
      passes,
      avgRating: ratedCount > 0 ? Number((ratingSum / ratedCount).toFixed(2)) : 0,
      cupMatches,
      cupGoals,
      cupAssists,
    };
  }

  // Collect non-UCFL VPG matches discovered via matchLeagueCache
  const discoveredVpgMatches = [...matchLeagueCache.values()]
    .filter((m) => m.leagueId !== VPG_UCFL_LEAGUE_ID && m.datetime)
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .slice(0, 12)
    .map((m) => {
      const isHome = m.homeName === 'Brothers';
      const myScore = isHome ? m.homeScore : m.awayScore;
      const oppScore = isHome ? m.awayScore : m.homeScore;
      return {
        id: m.id,
        datetime: m.datetime,
        competition: m.tournamentName || m.leagueName || 'VPG Europe',
        opponent: isHome ? m.awayName : m.homeName,
        opponentLogo: vpgLogo(isHome ? m.awayLogo : m.homeLogo),
        score: `${myScore}:${oppScore}`,
        outcome: myScore > oppScore ? 'W' : myScore < oppScore ? 'L' : 'D',
      };
    });

  const leagueFourForm = discoveredVpgMatches
    .filter((m) => m.competition === 'League Four')
    .slice(0, 5)
    .map((m) => m.outcome);

  return {
    season: currentVpgSeason,
    teamInfo: {
      id: teamInfo?.id || teamId,
      name: 'Brothers',
      slug,
      eaClubId: teamInfo?.ea_club_id || 11737,
      record: teamRecord || { wins: 149, draws: 30, losses: 95, trophies: 6 },
    },
    leagues: {
      leagueFour: {
        name: 'VPG Europe: League Four',
        slug: 'League-4-PS5',
        season: currentVpgSeason,
        standing: l4Standing,
        tableTop: l4Table.slice(0, 6),
        form: leagueFourForm,
      },
    },
    cups: {
      proSeriesLT,
      sundayCup,
    },
    trophies: Array.isArray(trophies) ? trophies : [],
    contracts: activeContracts,
    playerStats: vpgPlayerStats,
    recentMatches: discoveredVpgMatches,
  };
}

function buildUnifiedRoster(meta, ucflData, vpgData) {
  const departed = new Set((meta.departedHandles || []).map((h) => h.toLowerCase()));
  const metaByUcfl = new Map();
  const metaByVpg = new Map();

  for (const m of meta.players) {
    if (m.ucflHandle) metaByUcfl.set(m.ucflHandle.toLowerCase(), m);
    if (m.vpgHandle) metaByVpg.set(m.vpgHandle.toLowerCase(), m);
  }

  const unifiedMap = new Map();

  // 1. Seed from live UCFL Roster (primary active roster)
  for (const r of ucflData?.roster || []) {
    const uKey = r.handle.toLowerCase();
    if (departed.has(uKey)) continue;

    const m = metaByUcfl.get(uKey);
    const id = m?.id || uKey.replace(/[^a-z0-9_]/g, '');
    const posMap = POS_EN_TO_UK[r.position] || { posUk: 'ЦП', posCategory: 'MIDFIELD' };

    const s11 = ucflData?.playerStatsSeason?.[r.handle] || null;
    const allTime = ucflData?.playerStatsAllTime?.[r.handle] || null;
    const vpgKey = m?.vpgHandle?.toLowerCase() || uKey;
    const vpgStat = vpgData?.playerStats?.[vpgKey] || null;

    unifiedMap.set(id, {
      id,
      name: m?.displayName || r.handle.toUpperCase(),
      realName: m?.realName || null,
      ucflHandle: r.handle,
      vpgHandle: m?.vpgHandle || vpgStat?.username || null,
      number: m?.number || '99',
      ovr: m?.ovr || 88,
      pos: m?.posUk || posMap.posUk,
      posEn: m?.posEn || r.position,
      posCategory: m?.posCategory || posMap.posCategory,
      archetype: m?.archetype || 'Playmaker',
      height: m?.height || '183',
      weight: m?.weight || '76',
      preferredFoot: m?.preferredFoot || 'Права',
      skillMoves: m?.skillMoves || 4,
      weakFoot: m?.weakFoot || 5,
      role: m?.role || `Гравець Основного Складу • ${posMap.posUk}`,
      badge: m?.badge || `⚡ ${posMap.posUk} • Brothers`,
      quote: m?.quote || '«Гравець основного складу українського кіберклубу Brothers.»',
      image: m?.image || null,
      appScreen: m?.appScreen || null,
      isNew: Boolean(m?.isNew),
      priority: m?.priority ?? 50,
      platforms: vpgStat && vpgStat.matches > 0 ? ['UCFL', 'VPG'] : ['UCFL'],
      stats: {
        ucflSeason: s11 || { matches: 0, goals: 0, assists: 0, rating: 0, posWon: 0, passPct: 0, tackles: 0, interceptions: 0, saves: 0, savePct: 0 },
        ucflAllTime: allTime || { matches: 0, goals: 0, assists: 0, rating: 0, posWon: 0, passPct: 0, tackles: 0, interceptions: 0, saves: 0, savePct: 0 },
        vpgSeason: vpgStat || { matches: 0, goals: 0, assists: 0, cleanSheets: 0, saves: 0, tackles: 0, passes: 0, avgRating: 0, cupMatches: 0, cupGoals: 0, cupAssists: 0 },
      },
    });
  }

  // 2. Add active VPG Europe specialists who played >= 3 non-UCFL matches in Season 20 and aren't departed
  for (const [vKey, vStat] of Object.entries(vpgData?.playerStats || {})) {
    if (departed.has(vKey)) continue;
    const m = metaByVpg.get(vKey);
    const existing = [...unifiedMap.values()].find(
      (p) => p.vpgHandle?.toLowerCase() === vKey || p.ucflHandle?.toLowerCase() === vKey
    );
    if (existing) continue;

    if (m || vStat.matches >= 5) {
      const id = m?.id || `vpg_${vKey.replace(/[^a-z0-9_]/g, '')}`;
      const posMap = POS_EN_TO_UK[vStat.position] || { posUk: 'ЦП', posCategory: 'MIDFIELD' };
      unifiedMap.set(id, {
        id,
        name: m?.displayName || vStat.username.toUpperCase(),
        realName: m?.realName || null,
        ucflHandle: null,
        vpgHandle: vStat.username,
        number: m?.number || '25',
        ovr: m?.ovr || 88,
        pos: m?.posUk || posMap.posUk,
        posEn: m?.posEn || vStat.position || 'CM',
        posCategory: m?.posCategory || posMap.posCategory,
        archetype: m?.archetype || 'Engine',
        height: m?.height || '184',
        weight: m?.weight || '77',
        preferredFoot: m?.preferredFoot || 'Права',
        skillMoves: m?.skillMoves || 4,
        weakFoot: m?.weakFoot || 4,
        role: m?.role || `Легіонер VPG Europe • ${posMap.posUk}`,
        badge: m?.badge || `🌍 VPG Europe • ${posMap.posUk}`,
        quote: m?.quote || '«Виступає за клуб Brothers у міжнародних дивізіонах VPG Europe та кубку Pro Series.»',
        image: m?.image || null,
        appScreen: m?.appScreen || null,
        isNew: Boolean(m?.isNew),
        priority: m?.priority ?? 60,
        platforms: ['VPG'],
        stats: {
          ucflSeason: { matches: 0, goals: 0, assists: 0, rating: 0, posWon: 0, passPct: 0, tackles: 0, interceptions: 0, saves: 0, savePct: 0 },
          ucflAllTime: { matches: 0, goals: 0, assists: 0, rating: 0, posWon: 0, passPct: 0, tackles: 0, interceptions: 0, saves: 0, savePct: 0 },
          vpgSeason: vStat,
        },
      });
    }
  }

  return [...unifiedMap.values()].sort((a, b) => a.priority - b.priority || b.ovr - a.ovr);
}

async function main() {
  const meta = JSON.parse(await fs.readFile(META_PATH, 'utf8'));
  let previousSnapshot = null;
  try {
    previousSnapshot = JSON.parse(await fs.readFile(SRC_OUT_PATH, 'utf8'));
  } catch {
    // first run
  }

  let ucflData = null;
  try {
    ucflData = await scrapeUcfl(meta.club.ucflUrl);
    console.log(`✅ [UCFL] Loaded ${ucflData.roster.length} roster players, Season ${ucflData.season} rank #${ucflData.standing?.rank || '?'}`);
  } catch (err) {
    console.warn('⚠️ [UCFL] Scrape failed, falling back to previous UCFL snapshot:', err.message);
    ucflData = previousSnapshot?.ucfl || null;
  }

  let vpgData = null;
  try {
    vpgData = await scrapeVpg(meta);
    console.log(
      `✅ [VPG] Loaded League Four (#${vpgData.leagues.leagueFour.standing?.rank || '?'}), Pro Series (${vpgData.cups.proSeriesLT.currentStage}, ${vpgData.cups.proSeriesLT.guaranteedCupPoints} pts)`
    );
  } catch (err) {
    console.warn('⚠️ [VPG] Fetch failed, falling back to previous VPG snapshot:', err.message);
    vpgData = previousSnapshot?.vpg || null;
  }

  if (!ucflData && !vpgData) {
    throw new Error('Both UCFL and VPG sources failed and no previous snapshot exists.');
  }

  const roster = buildUnifiedRoster(meta, ucflData, vpgData);

  const payload = {
    updatedAt: new Date().toISOString(),
    club: meta.club,
    ucfl: ucflData,
    vpg: {
      season: vpgData.season,
      teamInfo: vpgData.teamInfo,
      leagues: vpgData.leagues,
      cups: vpgData.cups,
      trophies: vpgData.trophies,
      recentMatches: vpgData.recentMatches,
    },
    roster,
  };

  await fs.mkdir(path.dirname(SRC_OUT_PATH), { recursive: true });
  await fs.mkdir(path.dirname(PUB_OUT_PATH), { recursive: true });
  const serialized = JSON.stringify(payload, null, 2) + '\n';
  await fs.writeFile(SRC_OUT_PATH, serialized, 'utf8');
  await fs.writeFile(PUB_OUT_PATH, serialized, 'utf8');

  console.log(`\n🏆 Sync complete! Total unified roster: ${roster.length} players.`);
  console.log(`   Saved to ${path.relative(ROOT_DIR, SRC_OUT_PATH)} & ${path.relative(ROOT_DIR, PUB_OUT_PATH)}`);
}

main().catch((err) => {
  console.error('❌ Sync failed:', err);
  process.exit(1);
});
