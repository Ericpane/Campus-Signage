/* Design tokens + Tailwind config for the School Announcement Board.
   One shared copy for every page (it used to be pasted into each HTML file).
   - In the browser it sets globalThis.tailwind.config, which player.js and signage.js read for motion timings.
   - In Node (tools/tailwind.config.js) it is exported as the Tailwind config.
   Keep the `transitionDuration` block in sync with the `motion:` YAML in school_announcement_board_design_system.md. */
/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'background': '#0B1F3A',
        'on-background': '#FFFFFF',
        'surface': '#14305A',
        'on-surface': '#FFFFFF',
        'secondary-text': '#A8C8F0',
        'accent': '#FFD700',
        'on-accent': '#0B1F3A',
        'urgent': '#8B0000',
        'on-urgent': '#FFFFFF',
        'reverse-bg': '#FFFFFF',
        'on-reverse-bg': '#0B1F3A',
        'reverse-surface': '#EDF2F8',
        'on-reverse-surface': '#0B1F3A',
        'reverse-secondary': '#1F3E6E',
        'reverse-accent': '#664A00',
        'outline': '#2B4C7E',
      },
      borderRadius: {
        'none': '0px',
        'sm': '8px',
        'DEFAULT': '12px',
        'md': '16px',
        'lg': '24px',
        'full': '9999px',
      },
      spacing: {
        'safe-x-landscape': '96px',
        'safe-y-landscape': '54px',
        'safe-x-portrait': '54px',
        'safe-y-portrait': '96px',
        'gap-xs': '8px',
        'gap-sm': '16px',
        'gap-md': '24px',
        'gap-lg': '36px',
        'gap-xl': '48px',
        'panel-pad': '40px',
      },
      fontFamily: {
        'headline': ['"Atkinson Hyperlegible Next"', 'Inter', 'sans-serif'],
        'body': ['"Atkinson Hyperlegible Next"', 'Inter', 'sans-serif'],
        'fine': ['"Atkinson Hyperlegible Next"', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'headline': ['96px', { lineHeight: '108px', letterSpacing: '0.5px', fontWeight: '700' }],
        'body-key': ['48px', { lineHeight: '62px', letterSpacing: '0.5px', fontWeight: '700' }],
        'body': ['48px', { lineHeight: '64px', letterSpacing: '0.5px', fontWeight: '400' }],
        'fine': ['32px', { lineHeight: '44px', letterSpacing: '0.5px', fontWeight: '500' }],
        // documentation-only text sizes (annotation sheet). NOT signage sizes.
        'doc-headline': ['32px', { lineHeight: '38px', letterSpacing: '0px', fontWeight: '700' }],
        'doc-body-key': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '700' }],
        'doc-body': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '400' }],
      },
      transitionDuration: {
        'slide-fade': '400ms',
        'slide-hold-standard': '5000ms',
        'slide-hold-schedule': '12000ms',
      },
      transitionDelay: {
        'slide-fade': '0ms',
        'slide-hold-standard': '0ms',
        'slide-hold-schedule': '0ms',
      },
      transitionTimingFunction: {
        'slide-fade': 'ease-in-out',
        'slide-hold-standard': 'linear',
        'slide-hold-schedule': 'linear',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
