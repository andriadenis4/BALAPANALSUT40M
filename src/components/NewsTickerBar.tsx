import { motion, useReducedMotion } from 'motion/react';
import {
  formatTickerNumber,
  type SmtTickerItem,
} from '../services/leaderboardService';

interface NewsTickerBarProps {
  items: SmtTickerItem[];
}

function TickerSequence({
  items,
  prefix,
}: {
  items: SmtTickerItem[];
  prefix: string;
}) {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item, idx) => {
        const isFulfill = item.fulfillStatus === 'FULFILL';
        return (
          <div
            key={`${prefix}-${item.name}-${idx}`}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[0.84rem]"
          >
            <span className="font-bold tracking-[0.02em] text-white">
              {item.name}
            </span>
            <span className="font-display text-[0.98rem] font-extrabold text-[#f4c96b] tabular-nums">
              {formatTickerNumber(item.sales)}
            </span>
            <span className="font-semibold text-slate-200 tabular-nums">
              ({item.percent.toFixed(1)}%)
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-display text-[0.76rem] font-extrabold tracking-[0.04em] border ${
                isFulfill
                  ? 'border-emerald-400/55 bg-emerald-500/25 text-emerald-300'
                  : 'border-rose-400/45 bg-rose-500/20 text-amber-200'
              }`}
            >
              {item.fulfillStatus}
            </span>
            <span
              className="mx-3 font-bold text-[#f4c96b]/60 select-none"
              aria-hidden="true"
            >
              --
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function NewsTickerBar({ items }: NewsTickerBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeItems = items.length > 0 ? items : [];
  const durationSec = Math.max(45, safeItems.length * 2.5);

  return (
    <div
      role="region"
      aria-label="Running Text Sales Alsuters"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[40px] items-center overflow-hidden border-t border-[rgba(244,201,107,0.45)] bg-[#06150d]/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(0,0,0,0.55)]"
    >
      {/* Fixed Left Label */}
      <div className="relative z-10 flex h-full shrink-0 items-center gap-2 border-r border-[#f4c96b]/60 bg-gradient-to-r from-[#b91c1c] via-[#951622] to-[#6e0e17] px-3.5 shadow-[4px_0_14px_rgba(0,0,0,0.45)]">
        <span className="live-dot-pulse h-2 w-2 rounded-full bg-[#fde68a] shadow-[0_0_8px_#fde68a]" />
        <span className="font-display text-[0.95rem] font-extrabold uppercase tracking-[0.08em] text-[#fff8e7]">
          SALES ALSUTERS
        </span>
      </div>

      {/* Seamless Marquee Viewport */}
      <div className="relative flex flex-1 items-center overflow-hidden">
        {prefersReducedMotion ? (
          <div className="flex items-center overflow-x-auto px-4">
            <TickerSequence items={safeItems} prefix="static" />
          </div>
        ) : (
          <motion.div
            key={safeItems.length}
            className="flex w-max items-center pl-4 will-change-transform"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: durationSec,
            }}
          >
            <TickerSequence items={safeItems} prefix="a" />
            <TickerSequence items={safeItems} prefix="b" />
          </motion.div>
        )}
      </div>
    </div>
  );
}
