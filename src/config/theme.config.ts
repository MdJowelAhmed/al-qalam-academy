/**
 * Centralized Theme Configuration
 * Controls global visual identity and academy-level semantic accents.
 * All visual styles reference semantic Tailwind classes backed by CSS variables.
 */

export type AcademyKey = "english-academy" | "madrasatul-qalam";

export interface AcademyThemeConfig {
  key: AcademyKey;
  badgeVariant: "primary" | "secondary";
  accentBarClass: string;
  surfaceTintClass: string;
  iconBgClass: string;
  iconTextClass: string;
  borderAccentClass: string;
}

export const themeConfig = {
  brandName: "Al Qalam Educational Institutions",
  brandNameBn: "আল-কলম এডুকেশনাল ইনস্টিটিউশনস",
  defaultRadius: "var(--radius)",
  patterns: {
    geometricOverlayClass: "bg-islamic-pattern",
    subtleGridClass: "bg-subtle-grid",
  },
  academies: {
    "english-academy": {
      key: "english-academy",
      badgeVariant: "primary",
      accentBarClass: "bg-primary",
      surfaceTintClass: "bg-primary/5",
      iconBgClass: "bg-primary/10",
      iconTextClass: "text-primary",
      borderAccentClass: "border-primary/25",
    },
    "madrasatul-qalam": {
      key: "madrasatul-qalam",
      badgeVariant: "secondary",
      accentBarClass: "bg-secondary",
      surfaceTintClass: "bg-secondary/5",
      iconBgClass: "bg-secondary/10",
      iconTextClass: "text-secondary",
      borderAccentClass: "border-secondary/25",
    },
  } satisfies Record<AcademyKey, AcademyThemeConfig>,
} as const;

export function getAcademyTheme(key: AcademyKey): AcademyThemeConfig {
  return themeConfig.academies[key];
}
