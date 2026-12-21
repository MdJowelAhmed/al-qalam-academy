import {
  Hind_Siliguri,
  JetBrains_Mono,
  Montserrat,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Tinos,
} from "next/font/google";

/**
 * Centralized Typography System
 * Loaded via next/font/google and exposed as CSS custom properties.
 * Changing a font here updates the entire application globally.
 */

export const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

export const fontHeading = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading-loaded",
  display: "swap",
});

export const fontBengali = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali-loaded",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const fontCertSans = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cert-sans-loaded",
  display: "swap",
});

export const fontCertSerif = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cert-serif-loaded",
  display: "swap",
});

export const fontVariablesClassName = [
  fontSans.variable,
  fontHeading.variable,
  fontBengali.variable,
  fontMono.variable,
  fontCertSans.variable,
  fontCertSerif.variable,
].join(" ");

export const typographyScale = {
  display: "typography-display",
  h1: "typography-h1",
  h2: "typography-h2",
  h3: "typography-h3",
  h4: "typography-h4",
  lead: "typography-lead",
  body: "typography-body",
  small: "typography-small",
  caption: "typography-caption",
  eyebrow: "typography-eyebrow",
  bengali: "font-bengali leading-relaxed",
} as const;

export type TypographyVariant = keyof typeof typographyScale;
