import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Entrance animations use `both` fill mode, so elements stay hidden during their
      // delay. Apply them with `motion-safe:` so reduced-motion users see content at once.
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'enter-up': 'enter-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-scale': 'enter-scale 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        // Hard on/off blink, like a terminal cursor.
        blink: 'blink 1s steps(1, end) infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'enter-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'enter-scale': {
          from: { opacity: '0', transform: 'scale(0.92)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
