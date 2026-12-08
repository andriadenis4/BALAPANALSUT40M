import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import {
  formatCompactIDR,
  formatIDR,
  formatPercent,
  TARGET_40M,
  type MtdStoreMetrics,
} from '../services/leaderboardService';

interface RightMtdPanelProps {
  mtdStore: MtdStoreMetrics;
}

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
    <div className="flex items-center gap-3 rounded-xl border border-[rgba(244,201,107,0.24)] bg-gradient-to-br from-[#0e1913] to-[#12161b] px-3 py-2.5">
      {/* Analog Wall Clock */}
      <svg
        viewBox="0 0 100 100"
        className="h-[68px] w-[68px] shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
        aria-label={`Jam dinding ${timeText}`}
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="#0b130f"
          stroke="#f4c96b"
          strokeWidth="3"
        />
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
        <span className="text-[0.78rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
          {dayName}
        </span>
        <span className="truncate text-[0.82rem] font-semibold text-slate-100">
          {dateFull}
        </span>
        <span className="font-display text-[1.28rem] font-extrabold leading-none tracking-[0.04em] text-white tabular-nums">
          {timeText}
        </span>
      </div>
    </div>
  );
}

export function RightMtdPanel({ mtdStore }: RightMtdPanelProps) {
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

  return (
    <aside
      aria-label="MTD Store Informa Alam Sutera dan Target 40M"
      className="flex h-full flex-col justify-between gap-3 rounded-[18px] border border-[rgba(244,201,107,0.22)] bg-[rgba(6,29,17,0.86)] p-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.42)]"
    >
      {/* Bagian Atas: Performa MTD Store */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,201,107,0.18)] pb-2">
          <h2 className="font-display text-[1.08rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
            MTD STORE — INFORMA ALSUT
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* STD Hari Ini */}
          <div className="flex flex-col gap-0.5 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-slate-400">
              STD Hari Ini
            </span>
            <span className="font-display text-[1.3rem] font-extrabold leading-tight text-slate-100 tabular-nums">
              {stdLabel}
            </span>
          </div>

          {/* MTD % */}
          <div className="flex flex-col gap-0.5 rounded-xl border border-[rgba(244,201,107,0.35)] bg-gradient-to-br from-[rgba(244,201,107,0.14)] to-black/30 px-3 py-2">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-amber-200/80">
              MTD %
            </span>
            <span className="font-display text-[1.3rem] font-extrabold leading-tight text-[#f4c96b] tabular-nums">
              {formatPercent(mtdPercent)}
            </span>
          </div>
        </div>

        {/* Persentase (+/-) */}
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
            isDiffPctPositive
              ? 'border-emerald-500/40 bg-emerald-950/35'
              : 'border-rose-500/40 bg-rose-950/35'
          }`}
        >
          <div className="flex flex-col">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.04em] text-slate-300">
              Persentase (+/-)
            </span>
            <span
              className={`font-display text-[1.24rem] font-extrabold leading-tight tabular-nums ${
                isDiffPctPositive ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {formatPercent(diffPercent, 2, true)}
            </span>
          </div>
          {isDiffPctPositive ? (
            <TrendingUp className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <TrendingDown className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          )}
        </div>

        {/* Value MTD (+/-) */}
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
            isDiffValPositive
              ? 'border-emerald-500/40 bg-emerald-950/35'
              : 'border-rose-500/40 bg-rose-950/35'
          }`}
        >
          <div className="flex min-w-0 flex-col">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.04em] text-slate-300">
              Value MTD (+/-)
            </span>
            <span
              className={`truncate font-display text-[1.18rem] font-extrabold leading-tight tabular-nums ${
                isDiffValPositive ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {isDiffValPositive && diffValue > 0 ? `+${formatIDR(diffValue)}` : formatIDR(diffValue)}
            </span>
          </div>
          {isDiffValPositive ? (
            <TrendingUp className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <TrendingDown className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Bagian Tengah: Jam Dinding Realtime & Tanggal */}
      <RealtimeWallClock />

      {/* Bagian Bawah: GOES TO */}
      <div className="flex flex-col gap-2 border-t border-[rgba(244,201,107,0.18)] pt-2.5">
        <h3 className="font-display text-[1.02rem] font-extrabold uppercase tracking-[0.05em] text-slate-100">
          GOES TO
        </h3>

        {/* 1. Goes to 100% */}
        <div className="flex flex-col gap-1 rounded-xl border border-[rgba(244,201,107,0.3)] bg-gradient-to-br from-[#2b0c10] to-[#111915] px-3 py-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[0.94rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
              Goes to 100%
            </span>
            <span
              className={`text-[0.68rem] font-bold uppercase ${
                isGoes100Achieved ? 'text-emerald-400' : 'text-amber-200/75'
              }`}
            >
              {isGoes100Achieved ? 'Tercapai' : 'Selisih Target'}
            </span>
          </div>
          <div
            className={`font-display text-[1.28rem] font-extrabold leading-tight tabular-nums ${
              isGoes100Achieved ? 'text-emerald-400' : 'text-white'
            }`}
          >
            {isGoes100Achieved && goesTo100Value > 0
              ? `+${formatIDR(goesTo100Value)}`
              : formatIDR(goesTo100Value)}
          </div>
        </div>

        {/* 2. Goes to 40M */}
        <div
          className={`flex flex-col gap-1.5 rounded-xl border px-3 py-2.5 ${
            is40MBroken
              ? 'border-amber-300 bg-gradient-to-br from-amber-500/25 via-[#173f28] to-[#0a2315] shadow-[0_0_24px_rgba(244,201,107,0.22)]'
              : 'border-[rgba(244,201,107,0.48)] bg-gradient-to-br from-[rgba(110,14,23,0.75)] via-[#1c1317] to-[#0b2316]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[1rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
              Goes to 40M
            </span>
            <span className="font-display text-[0.9rem] font-extrabold text-amber-200 tabular-nums">
              {formatPercent(progress40MPct)}
            </span>
          </div>

          {is40MBroken ? (
            <div className="flex items-center gap-2 rounded-lg bg-amber-400/20 px-2.5 py-1.5 text-amber-200">
              <Trophy className="h-5 w-5 shrink-0 text-[#f4c96b]" aria-hidden="true" />
              <span className="font-display text-[1.16rem] font-extrabold tracking-[0.06em] text-[#fde68a]">
                RECORD BROKEN!
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-0.5">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.04em] text-slate-300">
                Kekurangan Menuju 40M
              </span>
              <span className="font-display text-[1.3rem] font-extrabold leading-tight text-white tabular-nums">
                {formatIDR(gapTo40M)}
              </span>
            </div>
          )}

          {/* Progress Bar 40M */}
          <div className="relative h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-black/45">
            <motion.div
              initial={false}
              animate={{ width: `${Math.max(4, progress40MPct).toFixed(2)}%` }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#951622] via-[#e09153] to-[#f4c96b] shadow-[0_0_10px_rgba(244,201,107,0.45)]"
            />
          </div>

          <div className="flex items-center justify-between text-[0.68rem] text-slate-300 tabular-nums">
            <span>Aktual: {formatCompactIDR(mtdActualValue)}</span>
            <span>Target: Rp 40,00 M</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
