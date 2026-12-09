import { motion } from 'motion/react';
import {
  detectGender,
  formatIDR,
  formatPercent,
  type RaceMode,
  type RacerItem,
} from '../services/leaderboardService';
import { BikeIllustration } from './BikeIllustration';
import { PrizeIcon, type PrizeIconType } from './PrizeIcons';

export interface PrizeSpec {
  rankLabel: string;
  name: string;
  subtitle: string;
  icon: PrizeIconType;
}

interface RaceTrackSectionProps {
  badge: string;
  title: string;
  hint: string;
  mode: RaceMode;
  racers: RacerItem[];
  prizes: PrizeSpec[];
  ariaLabel: string;
}

const RANK_BADGE_CLASSES = [
  'bg-gradient-to-br from-amber-200 to-amber-600 text-amber-950',
  'bg-gradient-to-br from-slate-100 to-slate-400 text-slate-900',
  'bg-gradient-to-br from-orange-300 to-amber-700 text-amber-950',
  'bg-slate-700 text-slate-50',
];

const SURGE_DELAY_CLASSES = [
  '',
  'racer-surge-delay-1',
  'racer-surge-delay-2',
  'racer-surge-delay-3',
];

export function RaceTrackSection({
  badge,
  title,
  hint,
  mode,
  racers,
  prizes,
  ariaLabel,
}: RaceTrackSectionProps) {
  const maxCount = mode === 'smt' ? 4 : 3;
  const topItems = racers.slice(0, maxCount);
  const leaderVal = topItems.length > 0 ? Math.max(...topItems.map((item) => item.value), 1) : 1;

  return (
    <section
      className="flex flex-col gap-2 rounded-[18px] border border-[rgba(244,201,107,0.22)] bg-[rgba(6,29,17,0.84)] p-3 shadow-[0_14px_36px_rgba(0,0,0,0.42)]"
      aria-label={ariaLabel}
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[7px] border border-[rgba(244,201,107,0.4)] bg-gradient-to-br from-[#951622] to-[#42070d] px-2.5 py-0.5 font-display text-[0.88rem] font-extrabold uppercase tracking-[0.06em] text-[#f4c96b]">
            {badge}
          </span>
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-slate-100">
            {title}
          </h2>
        </div>
        <span className="text-[0.72rem] font-medium text-slate-400">{hint}</span>
      </div>

      {/* Circuit + Prize Grid */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[14px] border border-white/10 bg-[#191d22] md:grid-cols-[minmax(0,1fr)_215px] 2xl:grid-cols-[minmax(0,1fr)_250px]">
        {/* Circuit Track Board */}
        <div className="circuit-board-bg relative flex flex-col overflow-hidden">
          <div className="racing-kerb h-[6px] w-full shrink-0 opacity-85" />

          <div className="relative flex flex-1 flex-col">
            {/* Checkered Finish Line */}
            <div
              className="finish-line-checkered absolute top-0 right-0 bottom-0 z-[4] w-[16px] border-l-2 border-[rgba(244,201,107,0.65)]"
              aria-hidden="true"
            />

            {topItems.length === 0
              ? Array.from({ length: maxCount }).map((_, idx) => (
                  <div
                    key={idx}
                    className="relative flex h-[76px] sm:h-[80px] items-center overflow-hidden border-b border-dashed border-white/15 last:border-b-0 odd:bg-white/[0.015]"
                  >
                    <div className="lane-road-lines pointer-events-none absolute top-[56%] right-[16px] left-0 h-[3px]" />
                    <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 select-none font-display text-[1.45rem] font-extrabold italic text-white/[0.07]">
                      {idx + 1}
                    </span>
                  </div>
                ))
              : topItems.map((item, idx) => {
                  const rank = idx + 1;
                  const gapRatio = Math.max(0, (leaderVal - item.value) / leaderVal);
                  const innerPct = Math.max(0, Math.min(100, 100 - gapRatio * 155));

                  const gender = mode === 'smt' ? detectGender(item.name) : 'team';
                  const formattedValue =
                    mode === 'smt' ? formatIDR(item.value) : formatPercent(item.value);

                  return (
                    <div
                      key={`${item.name}-${rank}`}
                      className="relative flex h-[76px] sm:h-[80px] items-center overflow-hidden border-b border-dashed border-white/15 last:border-b-0 odd:bg-white/[0.015]"
                    >
                      <div className="lane-road-lines pointer-events-none absolute top-[56%] right-[16px] left-0 h-[3px]" />
                      <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 select-none font-display text-[1.45rem] font-extrabold italic text-white/[0.07]">
                        {rank}
                      </span>

                      {/* Positioning Track Bounds */}
                      <div className="pointer-events-none absolute inset-y-0 right-[20px] left-[195px] sm:left-[225px]">
                        <motion.div
                          initial={false}
                          animate={{ left: `${innerPct.toFixed(2)}%` }}
                          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                          className="pointer-events-auto absolute top-1 bottom-0.5 z-[6] flex -translate-x-full flex-col items-end justify-end"
                        >
                          <div
                            className={`racer-surge flex flex-col items-end ${
                              SURGE_DELAY_CLASSES[idx] || ''
                            }`}
                          >
                            {/* Compact HUD Pill above bike */}
                            <div
                              title={`${item.name} — ${formattedValue}`}
                              className={`mb-0.5 flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border px-2 py-0.5 pl-1.5 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.5)] ${
                                rank === 1
                                  ? 'border-[rgba(244,201,107,0.7)] bg-gradient-to-r from-[rgba(66,7,13,0.92)] to-[rgba(11,32,20,0.94)] shadow-[0_4px_16px_rgba(244,201,107,0.2)]'
                                  : 'border-white/15 bg-[rgba(11,22,16,0.9)]'
                              }`}
                            >
                              <span
                                className={`rounded-[4px] px-1.5 py-0.5 font-display text-[0.84rem] font-extrabold leading-none ${
                                  RANK_BADGE_CLASSES[rank - 1] || RANK_BADGE_CLASSES[3]
                                }`}
                              >
                                #{rank}
                              </span>
                              <span className="max-w-[92px] sm:max-w-[128px] 2xl:max-w-[155px] truncate text-[0.74rem] font-bold text-slate-50">
                                {item.name}
                              </span>
                              <span className="border-l border-white/15 pl-1.5 font-display text-[0.86rem] font-bold tracking-[0.02em] text-[#f4c96b] tabular-nums">
                                {formattedValue}
                              </span>
                            </div>

                            {/* Motorcycle + Speed Wind Streaks */}
                            <div className="relative flex items-center">
                              <div
                                className="pointer-events-none absolute top-1/2 right-[88%] h-[22px] w-[42px] -translate-y-1/2 overflow-hidden"
                                aria-hidden="true"
                              >
                                <span className="speed-line-1 absolute top-[3px] right-0 h-[2px] w-[28px] rounded-[2px]" />
                                <span className="speed-line-2 absolute top-[10px] right-0 h-[2px] w-[38px] rounded-[2px]" />
                                <span className="speed-line-3 absolute top-[17px] right-0 h-[2px] w-[22px] rounded-[2px]" />
                              </div>
                              <BikeIllustration mode={mode} gender={gender} rank={rank} />
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
          </div>

          <div className="racing-kerb h-[6px] w-full shrink-0 opacity-85" />
        </div>

        {/* Prizes Column */}
        <aside
          className="prizes-col-bg flex flex-col border-t-2 border-[rgba(244,201,107,0.35)] md:border-t-0 md:border-l-2"
          aria-label={`Hadiah ${mode.toUpperCase()}`}
        >
          <div className="h-[6px] bg-gradient-to-r from-[#c59536] to-[#f4c96b]" />

          <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 md:flex md:flex-col">
            {prizes.map((prize, idx) => (
              <div
                key={prize.rankLabel}
                className={`relative flex items-center gap-2.5 border-b border-[rgba(244,201,107,0.16)] px-2.5 py-1.5 last:border-b-0 sm:border-r md:h-[80px] md:border-r-0 ${
                  idx === 0
                    ? 'bg-gradient-to-r from-[rgba(244,201,107,0.12)] to-transparent'
                    : ''
                }`}
              >
                <div
                  className="grid h-[50px] w-[50px] 2xl:h-[56px] 2xl:w-[56px] shrink-0 place-items-center rounded-xl border border-white/12 bg-[rgba(10,14,18,0.36)] p-1"
                  aria-hidden="true"
                >
                  <div className="scale-[0.86] 2xl:scale-95">
                    <PrizeIcon type={prize.icon} />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-[0.78rem] 2xl:text-[0.86rem] font-extrabold uppercase tracking-[0.05em] text-[#f4c96b] truncate">
                    {prize.rankLabel}
                  </span>
                  <span className="text-[0.8rem] 2xl:text-[0.86rem] font-bold leading-tight text-white truncate">
                    {prize.name}
                  </span>
                  <span className="text-[0.66rem] text-white/65 truncate">{prize.subtitle}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="h-[6px] bg-gradient-to-r from-[#c59536] to-[#f4c96b]" />
        </aside>
      </div>
    </section>
  );
}
