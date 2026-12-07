/** @type {import('tailwindcss').Config} */

// Тот же набор, что в кабинете (employee_page/app/theme.ts) — конвертер
// открывается внутри кабинета в iframe, и два разных оформления в одном окне
// выглядят как две разные программы. Менять цвета только вместе с кабинетом.
const palette = {
  page: '#eceff4',
  pageTop: '#f7f9fc',
  surface: '#ffffff',
  surfaceMuted: '#f8fafc',
  sunken: '#e6eaf1',
  line: '#dde3ec',
  lineStrong: '#c3cbd9',
  ink: '#0f172a',
  muted: '#475569',
  subtle: '#5b6678',
  accent: '#334155',
  accentHover: '#1e293b',
  accentSoft: '#e7ecf3',
  accentBorder: '#c3cbd9',
  good: '#15803d',
  danger: '#dc2626',
};

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: palette.page,
        surface: palette.surface,
        surfacemuted: palette.surfaceMuted,
        sunken: palette.sunken,
        line: palette.line,
        'line-strong': palette.lineStrong,
        ink: palette.ink,
        muted: palette.muted,
        subtle: palette.subtle,
        accent: {
          DEFAULT: palette.accent,
          hover: palette.accentHover,
          soft: palette.accentSoft,
          border: palette.accentBorder,
        },
        good: palette.good,
        danger: palette.danger,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '10px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.18)',
        cardHover:
          '0 2px 4px rgba(15, 23, 42, 0.06), 0 16px 32px -16px rgba(15, 23, 42, 0.28)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
