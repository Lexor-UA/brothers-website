import React, { useState, useEffect, useCallback } from 'react';
import { Clock } from 'lucide-react';

export default function CountdownTimer({
  targetDate = '2026-12-08T21:35:00Z',
  liveLabel = 'МАТЧ У ГРІ • ПРЯМИЙ ЕФІР',
  caption = 'НАСТУПНИЙ КУБКОВИЙ МАТЧ PRO SERIES',
}) {
  const calculateTimeLeft = useCallback(() => {
    const difference = +new Date(targetDate) - Date.now();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isLive: false,
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());

  useEffect(() => {
    if (timeLeft.isLive) return undefined;
    const timer = setInterval(() => {
      const next = calculateTimeLeft();
      setTimeLeft(next);
      if (next.isLive) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft, timeLeft.isLive]);

  const units = [
    { label: 'Днів', value: timeLeft.days },
    { label: 'Годин', value: timeLeft.hours },
    { label: 'Хвилин', value: timeLeft.minutes },
    { label: 'Секунд', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full">
        {units.map((unit, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#050814]/90 border border-[#C5A059]/40 shadow-inner group hover:border-[#D4AF37] transition-colors"
          >
            <span className="font-cinzel text-xl sm:text-3xl font-extrabold text-[#FBF8F0] tracking-wider group-hover:text-[#D4AF37] transition-colors">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-[11px] text-[#A6A295] font-mono text-center">
        <Clock
          className={`w-3.5 h-3.5 shrink-0 ${
            timeLeft.isLive ? 'text-emerald-400' : 'text-[#D4AF37] animate-spin'
          }`}
          style={timeLeft.isLive ? {} : { animationDuration: '10s' }}
        />
        <span>{timeLeft.isLive ? liveLabel : caption}</span>
      </div>
    </div>
  );
}
