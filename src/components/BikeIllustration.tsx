import type { RaceMode, RiderGender } from '../services/leaderboardService';

interface BikeIllustrationProps {
  mode: RaceMode;
  gender: RiderGender;
  rank: number;
}

export function BikeIllustration({ mode, gender, rank }: BikeIllustrationProps) {
  let bodyPrimary = '#dc2626';
  let bodyAccent = '#f4c96b';
  let suitColor = '#1e293b';
  let helmetColor = '#f8fafc';

  if (mode === 'smt') {
    if (gender === 'female') {
      bodyPrimary = rank === 1 ? '#e11d48' : '#be123c';
      bodyAccent = rank === 1 ? '#fde047' : '#fbcfe8';
      suitColor = '#311022';
      helmetColor = '#fff1f2';
    } else {
      bodyPrimary = rank === 1 ? '#15803d' : '#b91c1c';
      bodyAccent = rank === 1 ? '#facc15' : '#e2e8f0';
      suitColor = '#0f172a';
      helmetColor = '#f1f5f9';
    }
  } else {
    const teamPalette = [
      { p: '#ca8a04', a: '#fef08a', s: '#1c1917', h: '#fef9c3' },
      { p: '#16a34a', a: '#bbf7d0', s: '#064e3b', h: '#ecfdf5' },
      { p: '#b91c1c', a: '#fecaca', s: '#450a0a', h: '#fef2f2' },
    ];
    const chosen = teamPalette[(rank - 1) % teamPalette.length];
    bodyPrimary = chosen.p;
    bodyAccent = chosen.a;
    suitColor = chosen.s;
    helmetColor = chosen.h;
  }

  const showPonytail = mode === 'smt' && gender === 'female';

  return (
    <svg
      className="bike-svg-wrap"
      width="102"
      height="50"
      viewBox="0 0 110 54"
      aria-hidden="true"
    >
      {/* Rear Wheel */}
      <g className="bike-wheel">
        <circle cx="24" cy="39" r="11" fill="#090d12" stroke="#475569" strokeWidth="2.5" />
        <circle
          cx="24"
          cy="39"
          r="6.2"
          fill="none"
          stroke={bodyAccent}
          strokeWidth="1.3"
          strokeDasharray="3 2.5"
        />
        <circle cx="24" cy="39" r="2.2" fill="#cbd5e1" />
      </g>

      {/* Front Wheel */}
      <g className="bike-wheel">
        <circle cx="88" cy="39" r="11" fill="#090d12" stroke="#475569" strokeWidth="2.5" />
        <circle
          cx="88"
          cy="39"
          r="6.2"
          fill="none"
          stroke={bodyAccent}
          strokeWidth="1.3"
          strokeDasharray="3 2.5"
        />
        <circle cx="88" cy="39" r="2.2" fill="#cbd5e1" />
      </g>

      {/* Exhaust & Swingarm */}
      <path d="M24 39 L48 36 L34 33 L13 31 L14 34 Z" fill="#94a3b8" />
      <rect x="44" y="30" width="22" height="10" rx="2" fill="#334155" />

      {/* Front Fork */}
      <line
        x1="71"
        y1="22"
        x2="88"
        y2="39"
        stroke="#cbd5e1"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Sportbike Fairing & Tail */}
      <path
        d="M20 26 L44 25 L56 22 L76 21 L92 31 L74 36 L47 36 L34 29 Z"
        fill={bodyPrimary}
        stroke="#0f172a"
        strokeWidth="1"
      />
      <path d="M52 24 L74 23 L85 30 L64 31 Z" fill={bodyAccent} opacity="0.9" />

      {/* Windshield & Headlight */}
      <path d="M72 20 L82 16 L84 22 Z" fill="rgba(186, 230, 253, 0.72)" />
      <polygon points="90,29 107,26 107,33" fill="rgba(254, 240, 138, 0.28)" />

      {/* Rider Suit */}
      <path d="M40 24 L54 14 L67 18 L63 24 L49 27 Z" fill={suitColor} />
      <path d="M46 25 L56 26 L53 35 L46 34 Z" fill={suitColor} />
      <path
        d="M61 19 L72 23"
        stroke={bodyAccent}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Ponytail for Female SMT Racers */}
      {showPonytail && (
        <g>
          <path
            d="M40 16 C28 14, 18 19, 10 15 C16 22, 27 23, 39 20 Z"
            fill="#3b1d0e"
            stroke="#f59e0b"
            strokeWidth="0.6"
          />
          <path
            d="M36 18 C25 19, 15 24, 9 21"
            fill="none"
            stroke="#78350f"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Helmet & Aero Visor */}
      <ellipse
        cx="59"
        cy="13.5"
        rx="7.5"
        ry="6.2"
        fill={helmetColor}
        stroke="#0f172a"
        strokeWidth="1"
      />
      <path d="M60 11 L66.5 12.2 L65.5 16 L59.5 15.2 Z" fill="#0f172a" />
      <path
        d="M52 11 L57 10.5"
        stroke={bodyPrimary}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
