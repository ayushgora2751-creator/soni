// Re-export gradients from colors for convenience
export { gradients } from './colors';

export const gradientPresets = {
  primaryButton: {
    colors: ['#FF75A9', '#E94D91'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  secondaryButton: {
    colors: ['#B69CFF', '#7956C8'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  backgroundLight: {
    colors: ['#FFF6FB', '#FFEDF5', '#FFF6FB'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  backgroundDark: {
    colors: ['#171020', '#251A36', '#171020'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  hero: {
    colors: ['#FF75A9', '#B69CFF', '#7956C8'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
} as const;
