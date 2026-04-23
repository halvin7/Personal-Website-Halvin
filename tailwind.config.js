/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#0d0d1a',
          secondary: '#12121f',
          card: '#141428',
        },
        accent: {
          DEFAULT: '#6366f1',
          hover: '#8b5cf6',
          dim: 'rgba(99,102,241,0.12)',
        },
        border: {
          DEFAULT: 'rgba(99,102,241,0.15)',
          hover: 'rgba(99,102,241,0.35)',
        },
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
