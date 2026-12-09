import { useCallback, useEffect, useRef, useState } from 'react';
import { Flag, Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import {
  AUTO_REFRESH_SEC,
  MOCK_POLIS_ZONES,
  MOCK_SMT,
  MOCK_SMT_TICKER,
  MOCK_STORE_DASHBOARD,
  loadPolisZonesData,
  loadSmtBundle,
  loadStoreDashboardData,
  type PolisZoneItem,
  type RacerItem,
  type SmtTickerItem,
  type StoreDashboardData,
} from './services/leaderboardService';
import { LeftSalesPanel } from './components/LeftSalesPanel';
import { RightMtdPanel } from './components/RightMtdPanel';
import { RaceTrackSection, type PrizeSpec } from './components/RaceTrackSection';
import { NewsTickerBar } from './components/NewsTickerBar';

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
  const [tickerItems, setTickerItems] = useState<SmtTickerItem[]>(MOCK_SMT_TICKER);
  const [storeData, setStoreData] = useState<StoreDashboardData>(MOCK_STORE_DASHBOARD);
  const [polisZones, setPolisZones] = useState<PolisZoneItem[]>(MOCK_POLIS_ZONES);
  const [isFetching, setIsFetching] = useState(false);
  const [isFallback, setIsFallback] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('Memuat...');
  const [secondsLeft, setSecondsLeft] = useState<number>(AUTO_REFRESH_SEC);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const isFetchingRef = useRef(false);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser or iframe policy blocks fullscreen
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const refreshAllData = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    setIsFetching(true);

    const errors: string[] = [];

    const [smtResult, storeResult, polisResult] = await Promise.allSettled([
      loadSmtBundle(),
      loadStoreDashboardData(),
      loadPolisZonesData(),
    ]);

    if (smtResult.status === 'fulfilled') {
      setSmtRacers(smtResult.value.top4);
      if (smtResult.value.tickerItems.length > 0) {
        setTickerItems(smtResult.value.tickerItems);
      }
    } else {
      const msg = smtResult.reason instanceof Error ? smtResult.reason.message : 'Gagal fetch';
      errors.push(`SMT: ${msg}`);
      setSmtRacers(MOCK_SMT);
      setTickerItems(MOCK_SMT_TICKER);
    }

    if (storeResult.status === 'fulfilled') {
      setStoreData(storeResult.value);
    } else {
      const msg = storeResult.reason instanceof Error ? storeResult.reason.message : 'Gagal fetch';
      errors.push(`AD (JPG): ${msg}`);
      setStoreData(MOCK_STORE_DASHBOARD);
    }

    if (polisResult.status === 'fulfilled') {
      setPolisZones(polisResult.value);
    } else {
      const msg = polisResult.reason instanceof Error ? polisResult.reason.message : 'Gagal fetch';
      errors.push(`Polis: ${msg}`);
      setPolisZones(MOCK_POLIS_ZONES);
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
    <div className="min-h-screen px-2.5 pt-1.5 pb-[52px] sm:px-4 sm:pt-2 sm:pb-[54px]">
      <div className="mx-auto flex max-w-[1840px] flex-col gap-2.5">
        {/* Header */}
        <header className="race-header-bg relative flex flex-col items-start justify-between gap-2.5 overflow-hidden rounded-2xl border border-[rgba(244,201,107,0.22)] px-4 py-2 sm:flex-row sm:items-center sm:px-5">
          <div className="race-header-stripes pointer-events-none absolute inset-0" />

          <div className="relative z-[1] flex items-center gap-3">
            <div
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#f4c96b] to-[#c59536] text-[#1f080a] shadow-[0_4px_16px_rgba(244,201,107,0.35)]"
              aria-hidden="true"
            >
              <Flag className="h-5 w-5" strokeWidth={2.3} />
            </div>

            <div className="flex flex-col gap-0.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="race-title-gradient font-display text-[clamp(1.2rem,1.9vw,1.8rem)] font-extrabold italic uppercase leading-[1.05] tracking-[0.04em] [text-wrap:balance]">
                  RACE BREAK THE RECORD DESEMBER 2026
                </h1>
                <span className="inline-flex items-center rounded-md border border-[rgba(244,201,107,0.55)] bg-gradient-to-r from-[#951622] to-[#6e0e17] px-2.5 py-0.5 font-display text-[0.9rem] font-extrabold tracking-[0.08em] text-white shadow-[0_0_18px_rgba(149,22,34,0.5)]">
                  GOES TO 40M
                </span>
              </div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.06em] text-slate-50/75">
                Informa Alsut · Live Sales Circuit Leaderboard
              </p>
            </div>
          </div>

          <div className="relative z-[1] flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <div className="flex flex-col items-start gap-0.5 text-[0.72rem] text-slate-300 sm:items-end">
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
              <span className="text-[0.66rem] text-slate-400 tabular-nums">
                Auto-refresh dalam {secondsLeft}s
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void refreshAllData()}
                disabled={isFetching}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] border border-[rgba(244,201,107,0.5)] bg-gradient-to-br from-[rgba(244,201,107,0.16)] to-[rgba(110,14,23,0.55)] px-3.5 py-1.5 text-[0.8rem] font-bold tracking-[0.03em] text-[#fff8e7] shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-all duration-150 hover:-translate-y-px hover:border-[#f4c96b] hover:from-[rgba(244,201,107,0.28)] hover:to-[rgba(149,22,34,0.75)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4c96b] disabled:cursor-wait disabled:opacity-80"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`}
                  strokeWidth={2.4}
                />
                <span>Refresh Data</span>
              </button>

              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label={isFullscreen ? 'Keluar dari Fullscreen' : 'Tampilkan Fullscreen TV'}
                title={isFullscreen ? 'Keluar dari Fullscreen' : 'Tampilkan Fullscreen TV'}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[rgba(244,201,107,0.45)] bg-black/30 px-3 py-1.5 text-[0.8rem] font-bold tracking-[0.03em] text-[#f4c96b] shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-all duration-150 hover:-translate-y-px hover:border-[#f4c96b] hover:bg-black/45 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4c96b]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" strokeWidth={2.3} />
                ) : (
                  <Maximize2 className="h-4 w-4" strokeWidth={2.3} />
                )}
                <span>{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Error / Fallback Alert Banner */}
        {errorMessage && (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-[10px] border border-red-400/45 bg-[rgba(149,22,34,0.35)] px-4 py-1.5 text-[0.78rem] text-red-200"
          >
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 3-Column Full-Screen Dashboard Layout (Kiri - Tengah - Kanan) */}
        <main className="grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-[260px_minmax(0,1fr)_265px] xl:grid-cols-[285px_minmax(0,1fr)_290px] 2xl:grid-cols-[310px_minmax(0,1fr)_315px]">
          {/* Panel Kiri: Sales Today & Mini Race Zona */}
          <LeftSalesPanel todayMetrics={storeData.todayMetrics} zones={storeData.zones} />

          {/* Panel Tengah: Sirkuit Balap (SMT Top 4 & PS Top 3) */}
          <div className="flex min-w-0 flex-col justify-between gap-2.5">
            <RaceTrackSection
              badge="SMT RACE • TOP 4"
              title="Pencapaian Value Tertinggi (Fulfill)"
              hint="TV Xiaomi · HP Realme · Rice Cooker"
              mode="smt"
              racers={smtRacers}
              prizes={SMT_PRIZES}
              ariaLabel="Leaderboard SMT Top 4"
            />

            <RaceTrackSection
              badge="PS BATTLE • TOP 3"
              title="Pencapaian MTD % Departemen Tertinggi"
              hint="Philips Air Fryer 3.2L · Sharp Blender 1.5L"
              mode="ps"
              racers={storeData.psTop3}
              prizes={PS_PRIZES}
              ariaLabel="Leaderboard PS Top 3"
            />
          </div>

          {/* Panel Kanan: Jam Realtime, MTD Store, Battle Zona Polis & Goes To */}
          <RightMtdPanel mtdStore={storeData.mtdStore} polisZones={polisZones} />
        </main>
      </div>

      {/* Fixed Bottom Seamless News Ticker */}
      <NewsTickerBar items={tickerItems} />
    </div>
  );
}
