import { motion } from 'motion/react';
import {
  formatIDR,
  formatPercent,
  type TodayMetricItem,
  type ZoneRaceItem,
} from '../services/leaderboardService';

interface LeftSalesPanelProps {
  todayMetrics: TodayMetricItem[];
  zones: ZoneRaceItem[];
}

const ZONE_BAR_STYLES = [
  'from-amber-400 via-yellow-300 to-amber-500 shadow-[0_0_12px_rgba(244,201,107,0.45)]',
  'from-emerald-500 via-emerald-400 to-green-300 shadow-[0_0_10px_rgba(34,197,94,0.3)]',
  'from-rose-600 via-rose-500 to-amber-300',
  'from-slate-400 via-slate-300 to-slate-200',
];

const ZONE_RANK_BADGE = [
  'bg-gradient-to-br from-amber-200 to-amber-600 text-amber-950',
  'bg-gradient-to-br from-slate-100 to-slate-400 text-slate-900',
  'bg-gradient-to-br from-orange-300 to-amber-700 text-amber-950',
  'bg-slate-700 text-slate-100',
];

export function LeftSalesPanel({ todayMetrics, zones }: LeftSalesPanelProps) {
  const maxMtdPct = Math.max(...zones.map((z) => Math.max(0, z.mtdPercent)), 0.01);
  const minMtdPct = Math.min(...zones.map((z) => Math.max(0, z.mtdPercent)));
  const spread = maxMtdPct - minMtdPct;

  return (
    <aside
      aria-label="Sales Today Informa Alam Sutera"
      className="flex h-full flex-col justify-between gap-3.5 rounded-[18px] border border-[rgba(244,201,107,0.22)] bg-[rgba(6,29,17,0.86)] p-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.42)]"
    >
      {/* Bagian Atas: Ringkasan Pencapaian Hari Ini */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,201,107,0.18)] pb-2">
          <h2 className="font-display text-[1.08rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b]">
            SALES TODAY — INFORMA ALSUT
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {todayMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col gap-1 rounded-xl border px-3 py-2.5 ${
                idx === 0
                  ? 'border-[rgba(244,201,107,0.45)] bg-gradient-to-r from-[rgba(110,14,23,0.58)] to-[rgba(10,54,32,0.72)]'
                  : 'border-white/10 bg-black/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.74rem] font-semibold uppercase tracking-[0.04em] text-slate-300">
                  {metric.label}
                </span>
                <span className="rounded-md bg-black/35 px-1.5 py-0.5 font-display text-[0.88rem] font-bold text-[#f4c96b] tabular-nums">
                  {formatPercent(metric.percent)}
                </span>
              </div>
              <div className="font-display text-[1.32rem] font-extrabold leading-tight tracking-[0.02em] text-white tabular-nums">
                {formatIDR(metric.value)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bagian Bawah: Mini Race Zona (Acuan Persentase MTD) */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 border-t border-[rgba(244,201,107,0.18)] pt-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded border border-[rgba(244,201,107,0.35)] bg-gradient-to-br from-[#951622] to-[#42070d] px-2 py-0.5 font-display text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-[#f4c96b]">
              MTD
            </span>
            <h3 className="font-display text-[1.05rem] font-extrabold uppercase tracking-[0.05em] text-slate-100">
              MINI RACE ZONA
            </h3>
          </div>
          <span className="text-[0.68rem] font-medium text-slate-400">MTD · Today</span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2">
          {zones.map((zone, idx) => {
            const rank = idx + 1;
            // Skala bar mengikuti MTD % sehingga jarak antar zona terlihat jelas & proporsional
            const barPct =
              spread > 0.05
                ? 48 + ((Math.max(0, zone.mtdPercent) - minMtdPct) / spread) * 46
                : Math.max(18, Math.min(94, (Math.max(0, zone.mtdPercent) / maxMtdPct) * 94));

            return (
              <div
                key={zone.name}
                className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#14191e]/90 px-2.5 py-2"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-display text-[0.78rem] font-extrabold leading-none ${
                        ZONE_RANK_BADGE[idx] || ZONE_RANK_BADGE[3]
                      }`}
                    >
                      #{rank}
                    </span>
                    <span className="truncate text-[0.78rem] font-bold text-slate-100">
                      {zone.name}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 text-[0.75rem] tabular-nums">
                    <span className="font-display text-[0.92rem] font-extrabold text-[#f4c96b]">
                      {formatPercent(zone.mtdPercent)}
                    </span>
                    <span className="text-slate-500">/</span>
                    <span className="font-semibold text-emerald-300">
                      {formatPercent(zone.todayPercent)}
                    </span>
                  </div>
                </div>

                {/* Mini Asphalt Track Bar */}
                <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-white/10 bg-[#0d1115]">
                  <div className="lane-road-lines pointer-events-none absolute inset-y-0 right-2 left-0 top-1/2 h-[2px] -translate-y-1/2 opacity-40" />
                  <div
                    className="finish-line-checkered absolute top-0 right-0 bottom-0 z-[2] w-2 opacity-80"
                    aria-hidden="true"
                  />

                  <motion.div
                    initial={false}
                    animate={{ width: `${barPct.toFixed(1)}%` }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative z-[1] flex h-full items-center justify-end rounded-full bg-gradient-to-r pr-1 ${
                      ZONE_BAR_STYLES[idx] || ZONE_BAR_STYLES[3]
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-white shadow-sm" />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
