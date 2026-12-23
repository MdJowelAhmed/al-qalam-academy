/**
 * Vector SVG ornaments for the A4 Portrait Al Qalam English Academy Certificate.
 * Every color references centralized `--cert-*` CSS custom properties.
 */

export function CertificateGuillocheBackground() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="cert-guilloche-waves"
          width="36"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 C12 18, 12 54, 0 72 M18 0 C30 18, 30 54, 18 72 M36 0 C48 18, 48 54, 36 72"
            fill="none"
            stroke="var(--cert-border-soft)"
            strokeWidth="0.6"
            opacity="0.32"
          />
          <path
            d="M9 0 C-3 18, -3 54, 9 72 M27 0 C15 18, 15 54, 27 72"
            fill="none"
            stroke="var(--cert-border-soft)"
            strokeWidth="0.45"
            opacity="0.22"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="var(--cert-paper)" />
      <rect width="100%" height="100%" fill="url(#cert-guilloche-waves)" />
    </svg>
  );
}

export function CertificateOrnateBorder() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 794 1123"
      className="pointer-events-none absolute inset-0 size-full"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        {/* Top horizontal braided guilloché link (exact 26 tiles across 710px, aligned at x=42, y=21) */}
        <pattern
          id="cert-border-top"
          x="42"
          y="21"
          width="27.3077"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <ellipse
            cx="13.65"
            cy="10"
            rx="12.2"
            ry="6.5"
            fill="none"
            stroke="var(--cert-olive)"
            strokeWidth="1.05"
            opacity="0.72"
          />
          <ellipse
            cx="13.65"
            cy="10"
            rx="7.3"
            ry="3.5"
            fill="none"
            stroke="var(--cert-border)"
            strokeWidth="0.9"
            opacity="0.8"
          />
          <circle cx="0" cy="10" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="27.3077" cy="10" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="13.65" cy="10" r="1.6" fill="var(--cert-olive)" opacity="0.65" />
        </pattern>

        {/* Bottom horizontal braided guilloché link (aligned at x=42, y=1082) */}
        <pattern
          id="cert-border-bottom"
          x="42"
          y="1082"
          width="27.3077"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <ellipse
            cx="13.65"
            cy="10"
            rx="12.2"
            ry="6.5"
            fill="none"
            stroke="var(--cert-olive)"
            strokeWidth="1.05"
            opacity="0.72"
          />
          <ellipse
            cx="13.65"
            cy="10"
            rx="7.3"
            ry="3.5"
            fill="none"
            stroke="var(--cert-border)"
            strokeWidth="0.9"
            opacity="0.8"
          />
          <circle cx="0" cy="10" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="27.3077" cy="10" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="13.65" cy="10" r="1.6" fill="var(--cert-olive)" opacity="0.65" />
        </pattern>

        {/* Left vertical braided guilloché link (exact 37 tiles across 1039px, aligned at x=21, y=42) */}
        <pattern
          id="cert-border-left"
          x="21"
          y="42"
          width="20"
          height="28.0811"
          patternUnits="userSpaceOnUse"
        >
          <ellipse
            cx="10"
            cy="14.04"
            rx="6.5"
            ry="12.5"
            fill="none"
            stroke="var(--cert-olive)"
            strokeWidth="1.05"
            opacity="0.72"
          />
          <ellipse
            cx="10"
            cy="14.04"
            rx="3.5"
            ry="7.5"
            fill="none"
            stroke="var(--cert-border)"
            strokeWidth="0.9"
            opacity="0.8"
          />
          <circle cx="10" cy="0" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="10" cy="28.0811" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="10" cy="14.04" r="1.6" fill="var(--cert-olive)" opacity="0.65" />
        </pattern>

        {/* Right vertical braided guilloché link (aligned at x=753, y=42 — dead centered) */}
        <pattern
          id="cert-border-right"
          x="753"
          y="42"
          width="20"
          height="28.0811"
          patternUnits="userSpaceOnUse"
        >
          <ellipse
            cx="10"
            cy="14.04"
            rx="6.5"
            ry="12.5"
            fill="none"
            stroke="var(--cert-olive)"
            strokeWidth="1.05"
            opacity="0.72"
          />
          <ellipse
            cx="10"
            cy="14.04"
            rx="3.5"
            ry="7.5"
            fill="none"
            stroke="var(--cert-border)"
            strokeWidth="0.9"
            opacity="0.8"
          />
          <circle cx="10" cy="0" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="10" cy="28.0811" r="2.2" fill="var(--cert-border)" opacity="0.65" />
          <circle cx="10" cy="14.04" r="1.6" fill="var(--cert-olive)" opacity="0.65" />
        </pattern>
      </defs>

      {/* Outer crisp hairline */}
      <rect
        x="16"
        y="16"
        width="762"
        height="1091"
        fill="none"
        stroke="var(--cert-olive)"
        strokeWidth="1.4"
        opacity="0.75"
      />
      {/* Second outer hairline */}
      <rect
        x="20"
        y="20"
        width="754"
        height="1083"
        fill="none"
        stroke="var(--cert-border)"
        strokeWidth="0.8"
        opacity="0.8"
      />

      {/* Top, Bottom, Left, Right braided ornamental bands */}
      <rect x="42" y="21" width="710" height="20" fill="url(#cert-border-top)" />
      <rect x="42" y="1082" width="710" height="20" fill="url(#cert-border-bottom)" />
      <rect x="21" y="42" width="20" height="1039" fill="url(#cert-border-left)" />
      <rect x="753" y="42" width="20" height="1039" fill="url(#cert-border-right)" />

      {/* Corner Rosette Medallions */}
      {[
        [31, 31],
        [763, 31],
        [31, 1092],
        [763, 1092],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r="9.5"
            fill="var(--cert-paper)"
            stroke="var(--cert-olive)"
            strokeWidth="1.2"
          />
          <circle
            cx={cx}
            cy={cy}
            r="5.5"
            fill="none"
            stroke="var(--cert-border)"
            strokeWidth="1"
          />
          <circle cx={cx} cy={cy} r="2.2" fill="var(--cert-olive)" />
        </g>
      ))}

      {/* Inner double hairline frame */}
      <rect
        x="43"
        y="43"
        width="708"
        height="1037"
        fill="none"
        stroke="var(--cert-border)"
        strokeWidth="0.85"
        opacity="0.85"
      />
      <rect
        x="47"
        y="47"
        width="700"
        height="1029"
        fill="none"
        stroke="var(--cert-olive)"
        strokeWidth="1.35"
        opacity="0.72"
      />
    </svg>
  );
}

/**
 * Clean vector emblem matching the Al Qalam English Academy open-book + learner mark.
 */
export function AlQalamEmblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 92"
      className="h-18 w-21 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left blue book pages */}
      <path
        d="M52 80 C38 72, 22 69, 8 72 L15 24 C29 22, 41 26, 52 36 Z"
        fill="none"
        stroke="var(--cert-emblem-blue)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M52 74 C39 67, 26 64, 15 66 L20 29 C32 28, 42 32, 52 40"
        fill="none"
        stroke="var(--cert-emblem-blue)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M52 67 C41 61, 31 59, 22 60 L26 34 C35 34, 44 37, 52 44"
        fill="none"
        stroke="var(--cert-emblem-blue)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Right golden-orange book pages */}
      <path
        d="M58 80 C72 72, 88 69, 102 72 L95 24 C81 22, 69 26, 58 36 Z"
        fill="none"
        stroke="var(--cert-emblem-gold)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M58 74 C71 67, 84 64, 95 66 L90 29 C78 28, 68 32, 58 40"
        fill="none"
        stroke="var(--cert-emblem-gold)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M58 67 C69 61, 79 59, 88 60 L84 34 C75 34, 66 37, 58 44"
        fill="none"
        stroke="var(--cert-emblem-gold)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Center rising green learner figure */}
      <circle cx="55" cy="18" r="8.5" fill="var(--cert-emblem-green)" />
      <path
        d="M34 31 C42 37, 48 41, 55 41 C62 41, 68 37, 76 31 C71 45, 65 55, 61 68 L55 78 L49 68 C45 55, 39 45, 34 31 Z"
        fill="var(--cert-emblem-green)"
      />
      {/* Bottom center spine dot */}
      <circle cx="55" cy="81" r="4.2" fill="var(--cert-emblem-green)" />
    </svg>
  );
}

export function AuthorizedSignatureFlourish() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 54"
      className="mx-auto h-9 w-32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M42 38 C36 24, 52 10, 66 14 C78 18, 60 36, 48 34 C58 26, 76 22, 82 28 C86 32, 74 40, 86 36 C96 32, 102 24, 110 28 C116 31, 108 38, 120 34 C128 31, 136 26, 146 30"
        fill="none"
        stroke="var(--cert-ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <path
        d="M54 44 C78 40, 106 39, 138 42"
        fill="none"
        stroke="var(--cert-ink)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
