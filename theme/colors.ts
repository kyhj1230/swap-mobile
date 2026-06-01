// Design tokens ported from src/styles/globals.css (web app).
// Use these in JS contexts where a className can't reach (icon colors, blur tint, gradients).

export const colors = {
  background: '#ffffff',
  foreground: '#252525',
  card: '#ffffff',
  cardForeground: '#252525',
  primary: '#2563eb',
  primaryForeground: '#ffffff',
  secondary: '#f1f2f4',
  secondaryForeground: '#030213',
  muted: '#ececf0',
  mutedForeground: '#717182',
  accent: '#e9ebef',
  accentForeground: '#030213',
  destructive: '#d4183d',
  destructiveForeground: '#ffffff',
  border: 'rgba(0, 0, 0, 0.1)',
  input: '#f3f3f5',
  switchBackground: '#cbced4',
  ring: '#b5b5b5',
  white: '#ffffff',
  black: '#000000',
  // common accent tints used across screens
  green: '#22c55e',
  red: '#ef4444',
  amber: '#f59e0b',
  blue400: '#60a5fa',
} as const;

// Soft shadow presets mirroring the web's .soft-shadow / .premium-shadow / .floating-shadow
export const shadows = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  premium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  floating: {
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
} as const;
