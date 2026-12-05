import { useEffect, useState } from 'react';

export const STAGE_SHORT = {
  GROUP: 'Група',
  R128: '1/64',
  R064: '1/32',
  R032: '1/16',
  R016: '1/8',
  QF: '1/4',
  SF: '1/2',
  FINAL: 'Фінал',
};

export const STAGE_LONG = {
  GROUP: 'Груповий етап',
  R128: '1/64 фіналу',
  R064: '1/32 фіналу',
  R032: '1/16 фіналу',
  R016: '1/8 фіналу',
  QF: 'Чвертьфінал',
  SF: 'Півфінал',
  FINAL: 'Фінал',
};

export const OUTCOME_STYLES = {
  W: { label: 'В', chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40', dot: 'bg-emerald-400' },
  D: { label: 'Н', chip: 'bg-amber-500/15 text-amber-200 border-amber-400/40', dot: 'bg-amber-300' },
  L: { label: 'П', chip: 'bg-rose-500/15 text-rose-300 border-rose-400/40', dot: 'bg-rose-400' },
  BYE: { label: 'АП', chip: 'bg-sky-500/15 text-sky-200 border-sky-400/40', dot: 'bg-sky-300' },
};

/** UCFL dates are shown in Kyiv local time: "2026-12-07 22:00" */
export function ucflDateToIso(str) {
  if (!str) return null;
  const m = String(str).match(/(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
  if (m) {
    const month = Number(m[2]);
    const offset = month >= 4 && month <= 10 ? '+03:00' : '+02:00';
    return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00${offset}`;
  }
  // "18.11.26 22:30"
  const d = String(str).match(/(\d{2})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})/);
  if (d) {
    const month = Number(d[2]);
    const offset = month >= 4 && month <= 10 ? '+03:00' : '+02:00';
    return `20${d[3]}-${d[2]}-${d[1]}T${d[4]}:${d[5]}:00${offset}`;
  }
  return null;
}

export function formatKyiv(iso, withTime = true) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('uk-UA', {
      day: '2-digit',
      month: 'short',
      ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
      timeZone: 'Europe/Kyiv',
    });
  } catch {
    return iso;
  }
}

export function formatWeekday(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('uk-UA', { weekday: 'short', timeZone: 'Europe/Kyiv' });
  } catch {
    return '';
  }
}

export function initials(name = '') {
  const parts = name.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/** Re-renders periodically and returns the current timestamp (pure for render). */
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function timeUntil(iso, now) {
  if (!iso) return null;
  const diff = new Date(iso).getTime() - now;
  if (diff <= 0) return { live: true, days: 0, hours: 0, minutes: 0 };
  return {
    live: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
  };
}

/** Build stage track for a VPG cup (group + knockout rounds). */
export function buildVpgStages(cup) {
  if (!cup) return [];
  const stages = [];
  const matches = cup.knockoutMatches || [];
  const hasKnockout = matches.length > 0;

  if (cup.groupStanding) {
    stages.push({
      code: 'GROUP',
      label: STAGE_SHORT.GROUP,
      state: hasKnockout ? 'done' : 'current',
      detail: `${cup.groupStanding.wins}В ${cup.groupStanding.draws}Н ${cup.groupStanding.losses}П`,
    });
  }

  const rounds =
    cup.rounds && cup.rounds.length
      ? cup.rounds
      : [...new Set(matches.map((m) => m.stageCode))].map((code) => ({ code }));

  let reachedCurrent = false;
  for (const r of rounds) {
    const match = matches.find((m) => m.stageCode === r.code);
    let state = 'future';
    if (match) {
      if (match.outcome === 'W') state = 'done';
      else if (match.outcome === 'L') state = 'lost';
      else state = 'current';
    }
    if (state === 'current') reachedCurrent = true;
    stages.push({
      code: r.code,
      label: STAGE_SHORT[r.code] || r.label || r.code,
      state,
      detail: match && match.outcome !== 'SCHEDULED' ? match.score : null,
    });
  }

  if (!reachedCurrent && !cup.eliminated) {
    const firstFuture = stages.find((s) => s.state === 'future');
    if (firstFuture) firstFuture.state = 'current';
  }
  return stages;
}

/** Build stage track for the UCFL cup bracket. */
export function buildUcflStages(cup) {
  if (!cup?.rounds?.length) {
    return [
      { code: 'R016', label: '1/8', state: 'done', detail: 'АП' },
      { code: 'QF', label: '1/4', state: 'current' },
      { code: 'SF', label: '1/2', state: 'future' },
      { code: 'FINAL', label: 'Фінал', state: 'future' },
    ];
  }
  const path = cup.brothersPath || [];
  return cup.rounds.map((r) => {
    const step = path.find((p) => p.stageCode === r.code);
    let state = 'future';
    let detail = null;
    if (step) {
      if (step.outcome === 'W') {
        state = 'done';
        detail = step.score;
      } else if (step.outcome === 'BYE') {
        state = 'done';
        detail = 'АП';
      } else if (step.outcome === 'L') {
        state = 'lost';
        detail = step.score;
      } else {
        state = 'current';
      }
    } else if (r.code === cup.currentStageCode) {
      state = 'current';
    }
    return { code: r.code, label: STAGE_SHORT[r.code] || r.label, state, detail };
  });
}
