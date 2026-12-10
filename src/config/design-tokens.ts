/**
 * Centralized Design Tokens
 * Single source of truth for semantic CSS variable references and token scales.
 * Visual values live in `src/app/globals.css` (:root) and are mapped to Tailwind CSS v4
 * via `@theme inline` so changing a single token updates the entire application.
 */

export const colorTokens = {
  background: "var(--background)",
  foreground: "var(--foreground)",
  surfaceSubtle: "var(--surface-subtle)",
  card: "var(--card)",
  cardForeground: "var(--card-foreground)",
  popover: "var(--popover)",
  popoverForeground: "var(--popover-foreground)",
  primary: "var(--primary)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  secondaryForeground: "var(--secondary-foreground)",
  accent: "var(--accent)",
  accentForeground: "var(--accent-foreground)",
  muted: "var(--muted)",
  mutedForeground: "var(--muted-foreground)",
  border: "var(--border)",
  input: "var(--input)",
  ring: "var(--ring)",
  destructive: "var(--destructive)",
  destructiveForeground: "var(--destructive-foreground)",
  success: "var(--success)",
  successForeground: "var(--success-foreground)",
  warning: "var(--warning)",
  warningForeground: "var(--warning-foreground)",
  info: "var(--info)",
  infoForeground: "var(--info-foreground)",
} as const;

export const radiusTokens = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  full: "var(--radius-full)",
} as const;

export const shadowTokens = {
  xs: "var(--shadow-xs)",
  sm: "var(--shadow-sm)",
  md: "var(--shadow-md)",
  lg: "var(--shadow-lg)",
  card: "var(--shadow-card)",
  elevated: "var(--shadow-elevated)",
} as const;

export const zIndexTokens = {
  base: "var(--z-base)",
  dropdown: "var(--z-dropdown)",
  sticky: "var(--z-sticky)",
  header: "var(--z-header)",
  overlay: "var(--z-overlay)",
  modal: "var(--z-modal)",
  toast: "var(--z-toast)",
} as const;

export const transitionTokens = {
  fast: "var(--duration-fast)",
  normal: "var(--duration-normal)",
  slow: "var(--duration-slow)",
  easeStandard: "var(--ease-standard)",
  easeEmphasized: "var(--ease-emphasized)",
} as const;

export const designTokens = {
  colors: colorTokens,
  radius: radiusTokens,
  shadows: shadowTokens,
  zIndex: zIndexTokens,
  transitions: transitionTokens,
} as const;

export type DesignTokens = typeof designTokens;
