import { useCallback, useEffect, useRef, useState } from 'react';
import { Flag, RefreshCw } from 'lucide-react';
import {
  AUTO_REFRESH_SEC,
  MOCK_PS,
  MOCK_SMT,
  loadPSData,
  loadSMTData,
  type RacerItem,
} from './services/leaderboardService';
import { RaceTrackSection, type PrizeSpec } from './components/RaceTrackSection';

const SMT_PRIZES: PrizeSpec[] = [
  {
    rankLabel: 'HADIAH SMT • JUARA 1',
    name: 'TV Android Xiaomi',
    subtitle: 'Smart LED TV Layar Lebar',
    icon: 'tv',
  },
  {
    rankLabel: 'HADIAH SMT • JUARA 2',
    name: 'HP Realme',
    subtitle: 'Smartphone Android',
    icon: 'phone-dark',
  },
  {
    rankLabel: 'HADIAH SMT • JUARA 3',
    name: 'HP Realme',
    subtitle: 'Smartphone Android',
    icon: 'phone-bright',
  },
  {
    rankLabel: 'HADIAH SMT • JUARA 4',
    name: 'Philips Rice Cooker 1.8L',
    subtitle: 'Magic Com Kapasitas 1.8L',
    icon: 'rice-cooker',
  },
];

const PS_PRIZES: PrizeSpec[] = [
  {
    rankLabel: 'HADIAH PS • JUARA 1',
    name: 'Philips Air Fryer 3.2L',
    subtitle: 'Digital Rapid Air Technology',
    icon: 'air-fryer',
  },
  {
    rankLabel: 'HADIAH PS • JUARA 2',
    name: 'Sharp Blender 1.5L',
    subtitle: 'Glass Pitcher 1.5 Liter',
    icon: 'blender',
  },
  {
    rankLabel: 'HADIAH PS • JUARA 3',
    name: 'Sharp Blender 1.5L',
    subtitle: 'Glass Pitcher 1.5 Liter',
    icon: 'blender',
  },
];

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const [smtRacers, setSmtRacers] = useState<RacerItem[]>(MOCK_SMT);
  const [psRacers, setPsRacers] = useState<RacerItem[]>(MOCK_PS);
  const [isFetching, setIsFetching] = useState(false);
  const [isFallback, setIsFallback] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('Memuat...');
  const [secondsLeft, setSecondsLeft] = useState<number>(AUTO_REFRESH_SEC);

  const isFetchingRef = useRef(false);

  const refreshAllData = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    setIsFetching(true);

    const errors: string[] = [];

    const [smtResult, psResult] = await Promise.allSettled([loadSMTData(), loadPSData()]);

    if (smtResult.status === 'fulfilled') {
      setSmtRacers(smtResult.value);
    } else {
      const msg = smtResult.reason instanceof Error ? smtResult.reason.message : 'Gagal fetch';
      errors.push(`SMT: ${msg}`);
      setSmtRacers(MOCK_SMT);
    }

    if (psResult.status === 'fulfilled') {
      setPsRacers(psResult.value);
    } else {
      const msg = psResult.reason instanceof Error ? psResult.reason.message : 'Gagal fetch';
      errors.push(`PS: ${msg}`);
      setPsRacers(MOCK_PS);
    }

    const timeLabel = formatTimeNow();
    if (errors.length > 0) {
      setIsFallback(true);
      setErrorMessage(
        `Koneksi live sheet terkendala (${errors.join(' | ')}). Menampilkan data cadangan sementara.`
      );
      setLastUpdated(`Fallback Mode • ${timeLabel}`);
    } else {
      setIsFallback(false);
      setErrorMessage(null);
      setLastUpdated(`Last Updated: ${timeLabel}`);
    }

    setSecondsLeft(AUTO_REFRESH_SEC);
    setIsFetching(false);
    isFetchingRef.current = false;
  }, []);

  useEffect(() => {
    void refreshAllData();
  }, [refreshAllData]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (isFetchingRef.current) return;
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void refreshAllData();
          return AUTO_REFRESH_SEC;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [refreshAllData]);

  return (
    <div className="min-h-screen px-2.5 py-2.5 sm:px-5 sm:py-4 pb-6">
      <div className="mx-auto flex max-w-[1640px] flex-col gap-4">
        {/* Header */}
        <header className="race-header-bg relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-[rgba(244,201,107,0.22)] px-4 py-3.5 sm:flex-row sm:items-center sm:px-[22px]">
          <div className="race-header-stripes pointer-events-none absolute inset-0" />

          <div className="relative z-[1] flex items-center gap-4">
            <div
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#f4c96b] to-[#c59536] text-[#1f080a] shadow-[0_4px_16px_rgba(244,201,107,0.35)]"
              aria-hidden="true"
            >
              <Flag className="h-6 w-6" strokeWidth={2.3} />
            </div>

            <div className="flex flex-col gap-0.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="race-title-gradient font-display text-[clamp(1.35rem,2.3vw,2.05rem)] font-extrabold italic uppercase leading-[1.05] tracking-[0.04em] [text-wrap:balance]">
                  RACE BREAK THE RECORD DESEMBER 2026
                </h1>
                <span className="inline-flex items-center rounded-md border border-[rgba(244,201,107,0.55)] bg-gradient-to-r from-[#951622] to-[#6e0e17] px-3 py-1 font-display text-base font-extrabold tracking-[0.08em] text-white shadow-[0_0_18px_rgba(149,22,34,0.5)]">
                  GOES TO 40M
                </span>
              </div>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.06em] text-slate-50/75">
                Informa Alsut · Live Sales Circuit Leaderboard
              </p>
            </div>
          </div>

          <div className="relative z-[1] flex w-full flex-wrap items-center justify-between gap-3.5 sm:w-auto sm:justify-end">
            <div className="flex flex-col items-start gap-0.5 text-[0.76rem] text-slate-300 sm:items-end">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
                <span
                  className={`live-dot-pulse h-2 w-2 rounded-full ${
                    isFallback
                      ? 'bg-amber-500 shadow-[0_0_10px_#f59e0b]'
                      : 'bg-green-500 shadow-[0_0_10px_#22c55e]'
                  }`}
                />
                <span className="tabular-nums">{lastUpdated}</span>
              </span>
              <span className="text-[0.7rem] text-slate-400 tabular-nums">
                Auto-refresh dalam {secondsLeft}s
              </span>
            </div>

            <button
              type="button"
              onClick={() => void refreshAllData()}
              disabled={isFetching}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] border border-[rgba(244,201,107,0.5)] bg-gradient-to-br from-[rgba(244,201,107,0.16)] to-[rgba(110,14,23,0.55)] px-[18px] py-2.5 text-[0.84rem] font-bold tracking-[0.03em] text-[#fff8e7] shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-all duration-150 hover:-translate-y-px hover:border-[#f4c96b] hover:from-[rgba(244,201,107,0.28)] hover:to-[rgba(149,22,34,0.75)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4c96b] disabled:cursor-wait disabled:opacity-80"
            >
              <RefreshCw
                className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`}
                strokeWidth={2.4}
              />
              <span>Refresh Data</span>
            </button>
          </div>
        </header>

        {/* Error / Fallback Alert Banner */}
        {errorMessage && (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-[10px] border border-red-400/45 bg-[rgba(149,22,34,0.35)] px-4 py-2.5 text-[0.82rem] text-red-200"
          >
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Section 1: SMT Top 4 */}
        <RaceTrackSection
          badge="SMT RACE • TOP 4"
          title="Pencapaian Value Tertinggi (Fulfill)"
          hint="Hadiah: TV Android Xiaomi, HP Realme & Rice Cooker"
          mode="smt"
          racers={smtRacers}
          prizes={SMT_PRIZES}
          ariaLabel="Leaderboard SMT Top 4"
        />

        {/* Section 2: PS Top 3 */}
        <RaceTrackSection
          badge="PS BATTLE • TOP 3"
          title="Pencapaian MTD % Departemen Tertinggi"
          hint="Hadiah: Philips Air Fryer 3.2L & Sharp Blender 1.5L"
          mode="ps"
          racers={psRacers}
          prizes={PS_PRIZES}
          ariaLabel="Leaderboard PS Top 3"
        />
      </div>
    </div>
  );
}
