/**
 * Centralized Layout Configuration
 * Controls container widths, section spacing, grid gaps, and breakpoints.
 * Backed by CSS custom properties in `src/app/globals.css`.
 */

export const layoutConfig = {
  container: {
    default: "layout-container",
    narrow: "layout-container-narrow",
    wide: "layout-container-wide",
  },
  section: {
    sm: "section-spacing-sm",
    default: "section-spacing-md",
    lg: "section-spacing-lg",
  },
  grid: {
    twoCol: "grid grid-cols-1 md:grid-cols-2 gap-grid",
    threeCol: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid",
    fourCol: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-grid",
    asymmetric: "grid grid-cols-1 lg:grid-cols-12 gap-grid-lg",
  },
  header: {
    heightClass: "h-header",
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },
} as const;

export type ContainerSize = keyof typeof layoutConfig.container;
export type SectionSpacing = keyof typeof layoutConfig.section;
