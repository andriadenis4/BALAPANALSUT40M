import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import {
  formatCompactIDR,
  formatIDR,
  formatPercent,
  TARGET_40M,
  type MtdStoreMetrics,
  type PolisZoneItem,
} from '../services/leaderboardService';

interface RightMtdPanelProps {
  mtdStore: MtdStoreMetrics;
  polisZones: PolisZoneItem[];
}

const POLIS_BAR_COLORS = [
  'from-amber-400 via-yellow-300 to-amber-500 shadow-[0_0_10px_rgba(244,201,107,0.4)]',
  'from-emerald-500 via-emerald-400 to-green-300',
  'from-sky-500 via-cyan-400 to-sky-300',
  'from-rose-500 via-rose-400 to-amber-300',
];

const POLIS_RANK_BADGE = [
  'bg-gradient-to-br from-amber-200 to-amber-600 text-amber-950',
  'bg-gradient-to-br from-slate-100 to-slate-400 text-slate-900',
  'bg-gradient-to-br from-orange-300 to-amber-700 text-amber-950',
  'bg-slate-700 text-slate-100',
];

function RealtimeWallClock() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hourDeg = hours * 30;

  const dayName = now.toLocaleDateString('id-ID', { weekday: 'long' });
  const dateFull = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const timeText = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const hourMarks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-[rgba(244,201,107,0.28)] bg-gradient-to-br from-[#0e1913] to-[#12161b] px-3 py-2">
      {/* Analog Wall Clock */}
      <svg
        viewBox="0 0 100 100"
        className="h-[56px] w-[56px] shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
        aria-label={`Jam dinding ${timeText}`}
      >
        <circle cx="50" cy="50" r="46" fill="#0b130f" stroke="#f4c96b" strokeWidth="3" />
        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke="rgba(244,201,107,0.22)"
          strokeWidth="1"
        />

        {hourMarks.map((deg, idx) => {
          const isQuarter = idx % 3 === 0;
          return (
            <line
              key={deg}
              x1="50"
              y1={isQuarter ? 9 : 11}
              x2="50"
              y2={isQuarter ? 16 : 14.5}
              stroke={isQuarter ? '#f4c96b' : '#94a3b8'}
              strokeWidth={isQuarter ? '2.2' : '1.2'}
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          );
        })}

        {/* Hour Hand */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="26"
          stroke="#f8fafc"
          strokeWidth="3.2"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 50 50)`}
        />

        {/* Minute Hand */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="18"
          stroke="#e2e8f0"
          strokeWidth="2.2"
          strokeLinecap="round"
          transform={`rotate(${minDeg} 50 50)`}
        />

        {/* Second Hand */}
        <line
          x1="50"
          y1="57"
          x2="50"
          y2="14"
          stroke="#ef4444"
          strokeWidth="1.3"
          strokeLinecap="round"
          transform={`rotate(${secDeg} 50 50)`}
        />

        <circle cx="50" cy="50" r="3" fill="#f4c96b" />
        <circle cx="50" cy="50" r="1.2" fill="#1f080a" />
      </svg>

      {/* Hari, Tanggal, Bulan, Tahun & Jam */}
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[0.74rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
          {dayName}
        </span>
        <span className="truncate text-[0.78rem] font-semibold text-slate-100">
          {dateFull}
        </span>
        <span className="font-display text-[1.2rem] font-extrabold leading-none tracking-[0.04em] text-white tabular-nums">
          {timeText}
        </span>
      </div>
    </div>
  );
}

export function RightMtdPanel({ mtdStore, polisZones }: RightMtdPanelProps) {
  const {
    stdTodayPercent,
    mtdPercent,
    diffPercent,
    diffValue,
    goesTo100Value,
    mtdActualValue,
  } = mtdStore;

  const isDiffPctPositive = diffPercent >= 0;
  const isDiffValPositive = diffValue >= 0;
  const isGoes100Achieved = goesTo100Value >= 0;

  const gapTo40M = TARGET_40M - mtdActualValue;
  const is40MBroken = gapTo40M <= 0;
  const progress40MPct = Math.max(0, Math.min(100, (mtdActualValue / TARGET_40M) * 100));

  const stdLabel = Number.isInteger(stdTodayPercent)
    ? `${stdTodayPercent}%`
    : formatPercent(stdTodayPercent);

  const maxPolisPct = Math.max(...polisZones.map((z) => Math.max(0, z.percent)), 1);

  return (
    <aside
      aria-label="Jam, MTD Store, Battle Zona Polis, dan Goes To 40M"
      className="flex h-full flex-col justify-between gap-2.5 rounded-[18px] border border-[rgba(244,201,107,0.22)] bg-[rgba(6,29,17,0.86)] p-3 shadow-[0_14px_36px_rgba(0,0,0,0.42)]"
    >
      {/* 1. Bagian Paling Atas: Jam Dinding Realtime & Tanggal */}
      <RealtimeWallClock />

      {/* 2. Performa MTD Store */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,201,107,0.18)] pb-1">
          <h2 className="font-display text-[0.98rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
            MTD STORE — INFORMA ALSUT
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {/* STD Hari Ini */}
          <div className="flex flex-col rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.04em] text-slate-400">
              STD Hari Ini
            </span>
            <span className="font-display text-[1.18rem] font-extrabold leading-tight text-slate-100 tabular-nums">
              {stdLabel}
            </span>
          </div>

          {/* MTD % */}
          <div className="flex flex-col rounded-lg border border-[rgba(244,201,107,0.35)] bg-gradient-to-br from-[rgba(244,201,107,0.14)] to-black/30 px-2.5 py-1.5">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.04em] text-amber-200/80">
              MTD %
            </span>
            <span className="font-display text-[1.18rem] font-extrabold leading-tight text-[#f4c96b] tabular-nums">
              {formatPercent(mtdPercent)}
            </span>
          </div>

          {/* Persentase (+/-) */}
          <div
            className={`flex items-center justify-between gap-1 rounded-lg border px-2.5 py-1.5 ${
              isDiffPctPositive
                ? 'border-emerald-500/40 bg-emerald-950/35'
                : 'border-rose-500/40 bg-rose-950/35'
            }`}
          >
            <div className="flex min-w-0 flex-col">
              <span className="text-[0.63rem] font-semibold uppercase tracking-[0.03em] text-slate-300">
                Persentase (+/-)
              </span>
              <span
                className={`font-display text-[1.1rem] font-extrabold leading-tight tabular-nums ${
                  isDiffPctPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {formatPercent(diffPercent, 2, true)}
              </span>
            </div>
            {isDiffPctPositive ? (
              <TrendingUp className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            ) : (
              <TrendingDown className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            )}
          </div>

          {/* Value MTD (+/-) */}
          <div
            className={`flex items-center justify-between gap-1 rounded-lg border px-2.5 py-1.5 ${
              isDiffValPositive
                ? 'border-emerald-500/40 bg-emerald-950/35'
                : 'border-rose-500/40 bg-rose-950/35'
            }`}
          >
            <div className="flex min-w-0 flex-col">
              <span className="text-[0.63rem] font-semibold uppercase tracking-[0.03em] text-slate-300">
                Value (+/-)
              </span>
              <span
                title={formatIDR(diffValue)}
                className={`truncate font-display text-[1rem] font-extrabold leading-tight tabular-nums ${
                  isDiffValPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isDiffValPositive && diffValue > 0
                  ? `+${formatCompactIDR(diffValue)}`
                  : formatCompactIDR(diffValue)}
              </span>
            </div>
            {isDiffValPositive ? (
              <TrendingUp className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            ) : (
              <TrendingDown className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>

      {/* 3. BATTLE ZONA POLIS */}
      <div className="flex flex-1 flex-col justify-center gap-1.5 border-t border-[rgba(244,201,107,0.18)] pt-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-[0.96rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
            BATTLE ZONA POLIS
          </h3>
        </div>

        <div className="flex flex-col gap-1.5">
          {polisZones.map((zone, idx) => {
            const rank = idx + 1;
            const barWidth = Math.max(10, Math.min(100, (Math.max(0, zone.percent) / maxPolisPct) * 100));

            return (
              <div
                key={zone.name}
                className="flex flex-col gap-1 rounded-lg border border-white/10 bg-[#12171c]/90 px-2.5 py-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-display text-[0.72rem] font-extrabold leading-none ${
                        POLIS_RANK_BADGE[idx] || POLIS_RANK_BADGE[3]
                      }`}
                    >
                      #{rank}
                    </span>
                    <span className="truncate text-[0.74rem] font-bold text-slate-100">
                      {zone.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-display text-[0.92rem] font-extrabold text-[#f4c96b] tabular-nums">
                    {zone.percent.toFixed(1)}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-black/50">
                  <motion.div
                    initial={false}
                    animate={{ width: `${barWidth.toFixed(1)}%` }}
                    transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${
                      POLIS_BAR_COLORS[idx] || POLIS_BAR_COLORS[3]
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. GOES TO */}
      <div className="flex flex-col gap-1.5 border-t border-[rgba(244,201,107,0.18)] pt-2">
        <h3 className="font-display text-[0.95rem] font-extrabold uppercase tracking-[0.05em] text-slate-100">
          GOES TO
        </h3>

        {/* 1. Goes to 100% */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[rgba(244,201,107,0.3)] bg-gradient-to-br from-[#2b0c10] to-[#111915] px-3 py-1.5">
          <span className="font-display text-[0.9rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
            Goes to 100%
          </span>
          <span
            className={`font-display text-[1.15rem] font-extrabold leading-tight tabular-nums ${
              isGoes100Achieved ? 'text-emerald-400' : 'text-white'
            }`}
          >
            {isGoes100Achieved && goesTo100Value > 0
              ? `+${formatIDR(goesTo100Value)}`
              : formatIDR(goesTo100Value)}
          </span>
        </div>

        {/* 2. Goes to 40M */}
        <div
          className={`flex flex-col gap-1 rounded-xl border px-3 py-2 ${
            is40MBroken
              ? 'border-amber-300 bg-gradient-to-br from-amber-500/25 via-[#173f28] to-[#0a2315] shadow-[0_0_20px_rgba(244,201,107,0.22)]'
              : 'border-[rgba(244,201,107,0.48)] bg-gradient-to-br from-[rgba(110,14,23,0.75)] via-[#1c1317] to-[#0b2316]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[0.94rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
              Goes to 40M
            </span>
            <span className="font-display text-[0.86rem] font-extrabold text-amber-200 tabular-nums">
              {formatPercent(progress40MPct)}
            </span>
          </div>

          {is40MBroken ? (
            <div className="flex items-center gap-2 rounded-lg bg-amber-400/20 px-2 py-1 text-amber-200">
              <Trophy className="h-4 w-4 shrink-0 text-[#f4c96b]" aria-hidden="true" />
              <span className="font-display text-[1.1rem] font-extrabold tracking-[0.06em] text-[#fde68a]">
                RECORD BROKEN!
              </span>
            </div>
          ) : (
            <span className="font-display text-[1.22rem] font-extrabold leading-tight text-white tabular-nums">
              {formatIDR(gapTo40M)}
            </span>
          )}

          {/* Progress Bar 40M */}
          <div className="relative h-2 w-full overflow-hidden rounded-full border border-white/15 bg-black/45">
            <motion.div
              initial={false}
              animate={{ width: `${Math.max(4, progress40MPct).toFixed(2)}%` }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#951622] via-[#e09153] to-[#f4c96b] shadow-[0_0_10px_rgba(244,201,107,0.45)]"
            />
          </div>

          <div className="flex items-center justify-between text-[0.66rem] text-slate-300 tabular-nums">
            <span>Aktual: {formatCompactIDR(mtdActualValue)}</span>
            <span>Target: Rp 40,00 M</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
