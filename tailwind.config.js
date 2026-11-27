/** @type {import('tailwindcss').Config} */

// Material 3 role colors are CSS variables (see src/styles.css) so one class
// serves both light and dark themes, like a Flutter ColorScheme.
const role = (name) => `rgb(var(--${name}) / <alpha-value>)`;

// One indigo-tinted neutral scale shared by `slate` and `gray`, so every
// existing neutral utility lands on the same Material surface tones.
const neutral = {
  50: '#f8f8fd',
  100: '#f1f1f9',
  200: '#e3e3ee',
  300: '#c9c9d8',
  400: '#9a9aae',
  500: '#6f6f85',
  600: '#55556a',
  700: '#3a3a4c',
  800: '#22222e',
  900: '#15151d',
  950: '#0d0d13',
};

module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1f1ff',
          100: '#e2e0ff',
          200: '#c5c3ff',
          300: '#a6a5fb',
          400: '#8587f3',
          500: '#6467e8',
          600: '#4f46e5',
          700: '#4036c4',
          800: '#312a99',
          900: '#231f6e',
          950: '#15124a',
          DEFAULT: '#4f46e5',
        },
        slate: neutral,
        gray: neutral,
        surface: {
          DEFAULT: role('surface'),
          dim: role('surface-dim'),
          'container-lowest': role('surface-container-lowest'),
          'container-low': role('surface-container-low'),
          container: role('surface-container'),
          'container-high': role('surface-container-high'),
          'container-highest': role('surface-container-highest'),
        },
        'on-surface': {
          DEFAULT: role('on-surface'),
          variant: role('on-surface-variant'),
        },
        outline: {
          DEFAULT: role('outline'),
          variant: role('outline-variant'),
        },
        'm3-primary': role('primary'),
        'on-primary': role('on-primary'),
        'primary-container': role('primary-container'),
        'on-primary-container': role('on-primary-container'),
        'secondary-container': role('secondary-container'),
        'on-secondary-container': role('on-secondary-container'),
        'tertiary-container': role('tertiary-container'),
        'on-tertiary-container': role('on-tertiary-container'),
        'm3-error': role('error'),
        'on-error': role('on-error'),
        'error-container': role('error-container'),
        'on-error-container': role('on-error-container'),
        'inverse-surface': role('inverse-surface'),
        'inverse-on-surface': role('inverse-on-surface'),
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        // Material 3 type scale: [size, { lineHeight, letterSpacing, fontWeight }]
        'display-sm': ['2.25rem', { lineHeight: '2.75rem', letterSpacing: '0', fontWeight: '400' }],
        'headline-lg': ['2rem', { lineHeight: '2.5rem', letterSpacing: '0', fontWeight: '400' }],
        'headline-md': ['1.75rem', { lineHeight: '2.25rem', letterSpacing: '0', fontWeight: '400' }],
        'headline-sm': ['1.5rem', { lineHeight: '2rem', letterSpacing: '0', fontWeight: '400' }],
        'title-lg': ['1.375rem', { lineHeight: '1.75rem', letterSpacing: '0', fontWeight: '400' }],
        'title-md': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0.009em', fontWeight: '500' }],
        'title-sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.007em', fontWeight: '500' }],
        'body-lg': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0.031em', fontWeight: '400' }],
        'body-md': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.018em', fontWeight: '400' }],
        'body-sm': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.033em', fontWeight: '400' }],
        'label-lg': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.007em', fontWeight: '500' }],
        'label-md': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.042em', fontWeight: '500' }],
        'label-sm': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.045em', fontWeight: '500' }],
      },
      borderRadius: {
        'm3-xs': '4px',
        'm3-sm': '8px',
        'm3-md': '12px',
        'm3-lg': '16px',
        'm3-xl': '28px',
      },
      boxShadow: {
        // Material 3 elevation levels. `soft` names are kept for existing templates.
        'soft': '0 1px 2px rgba(21, 18, 74, 0.06), 0 1px 3px 1px rgba(21, 18, 74, 0.04)',
        'soft-lg': '0 1px 2px rgba(21, 18, 74, 0.08), 0 2px 6px 2px rgba(21, 18, 74, 0.06)',
        'm3-1': '0 1px 2px rgba(21, 18, 74, 0.08), 0 1px 3px 1px rgba(21, 18, 74, 0.05)',
        'm3-2': '0 1px 2px rgba(21, 18, 74, 0.10), 0 2px 6px 2px rgba(21, 18, 74, 0.07)',
        'm3-3': '0 1px 3px rgba(21, 18, 74, 0.12), 0 4px 8px 3px rgba(21, 18, 74, 0.08)',
      },
      transitionTimingFunction: {
        'm3': 'cubic-bezier(0.2, 0, 0, 1)',
        'm3-emphasized': 'cubic-bezier(0.05, 0.7, 0.1, 1)',
      },
    },
  },
  plugins: [],
};
