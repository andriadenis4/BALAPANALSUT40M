export type PrizeIconType =
  | 'tv'
  | 'phone-dark'
  | 'phone-bright'
  | 'rice-cooker'
  | 'air-fryer'
  | 'blender';

export function PrizeIcon({ type }: { type: PrizeIconType }) {
  switch (type) {
    case 'tv':
      return (
        <svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true">
          <defs>
            <linearGradient id="tvScreenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="12"
            width="52"
            height="33"
            rx="3"
            fill="#0f172a"
            stroke="#cbd5e1"
            strokeWidth="2"
          />
          <rect x="9" y="15" width="46" height="27" rx="1.5" fill="url(#tvScreenGrad)" />
          <path
            d="M9 36 Q22 28 33 35 T55 32 L55 42 L9 42 Z"
            fill="rgba(15,23,42,0.55)"
          />
          <circle cx="32" cy="43.5" r="0.9" fill="#94a3b8" />
          <path
            d="M22 45 L17 52 M42 45 L47 52 M20 52 L44 52"
            stroke="#cbd5e1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'phone-dark':
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <rect
            x="19"
            y="7"
            width="26"
            height="50"
            rx="5"
            fill="#1e293b"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <rect x="21.5" y="11" width="21" height="41" rx="2.5" fill="#0f172a" />
          <rect x="23" y="13" width="10" height="14" rx="2.5" fill="#334155" />
          <circle cx="26.5" cy="17" r="2.2" fill="#020617" stroke="#60a5fa" strokeWidth="1" />
          <circle cx="26.5" cy="23" r="2.2" fill="#020617" stroke="#60a5fa" strokeWidth="1" />
          <circle cx="30.8" cy="20" r="1.2" fill="#facc15" />
          <line
            x1="28"
            y1="53.5"
            x2="36"
            y2="53.5"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'phone-bright':
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <defs>
            <linearGradient id="phoneGlowGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <rect
            x="19"
            y="7"
            width="26"
            height="50"
            rx="5"
            fill="#334155"
            stroke="#e2e8f0"
            strokeWidth="2"
          />
          <rect x="21.5" y="10.5" width="21" height="42" rx="2.5" fill="url(#phoneGlowGrad)" />
          <circle cx="32" cy="13" r="1.1" fill="#0f172a" />
          <path
            d="M23 36 Q32 28 41 37 L41 51 L23 51 Z"
            fill="rgba(255,255,255,0.32)"
          />
        </svg>
      );

    case 'rice-cooker':
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <path
            d="M20 14 Q32 8 44 14"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="32" cy="21" rx="18" ry="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="28" y="17" width="8" height="3" rx="1.5" fill="#94a3b8" />
          <path
            d="M14 21 L14 43 Q14 52 32 52 Q50 52 50 43 L50 21 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <path d="M14 23 Q32 28 50 23" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="25" y="33" width="14" height="9" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="29" cy="37.5" r="1.5" fill="#ef4444" />
          <circle cx="35" cy="37.5" r="1.5" fill="#22c55e" />
          <rect x="19" y="51" width="5" height="3" rx="1" fill="#64748b" />
          <rect x="40" y="51" width="5" height="3" rx="1" fill="#64748b" />
        </svg>
      );

    case 'air-fryer':
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <path
            d="M18 14 Q32 9 46 14 L49 46 Q49 54 32 54 Q15 54 15 46 Z"
            fill="#111827"
            stroke="#64748b"
            strokeWidth="1.8"
          />
          <ellipse cx="32" cy="15" rx="13" ry="3.5" fill="#1f2937" />
          <rect x="23" y="21" width="18" height="8" rx="2.5" fill="#030712" stroke="#475569" strokeWidth="1" />
          <text
            x="32"
            y="26.5"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="5.5"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            200°
          </text>
          <path d="M16 34 Q32 37 48 34" fill="none" stroke="#475569" strokeWidth="1.5" />
          <rect x="28.5" y="38" width="7" height="12" rx="2.5" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
        </svg>
      );

    case 'blender':
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <rect x="27" y="8" width="10" height="3" rx="1" fill="#1e293b" />
          <rect x="22" y="11" width="20" height="3.5" rx="1.5" fill="#334155" />
          <path
            d="M21 14.5 L43 14.5 L40 38 L24 38 Z"
            fill="rgba(226, 232, 240, 0.25)"
            stroke="#cbd5e1"
            strokeWidth="1.6"
          />
          <path
            d="M43 17 L48 17 Q50 17 50 20 L48 32 Q47.5 34 45 34 L41 34"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="27" y1="20" x2="31" y2="20" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="27" y1="26" x2="31" y2="26" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="27" y1="32" x2="31" y2="32" stroke="#94a3b8" strokeWidth="1.2" />
          <path
            d="M23 38 L41 38 L43 54 L21 54 Z"
            fill="#cbd5e1"
            stroke="#64748b"
            strokeWidth="1.5"
          />
          <circle cx="32" cy="46" r="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="32" y1="46" x2="34.5" y2="43.5" stroke="#f8fafc" strokeWidth="1.2" />
        </svg>
      );
  }
}
