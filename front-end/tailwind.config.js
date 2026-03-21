/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper:      '#F5F0E6',
        'paper-alt':'#EAE4D8',
        'paper-warm':'#E3DDD1',
        'ink-dark': '#2F3437',
        ink:        '#1F2326',
        'ink-light':'#6E6255',
        vermilion:  '#A63A32',
        gold:       '#B08D57',
        wood:       '#8B6B4A',
        sage:       '#5E6B65',
      },
      fontFamily: {
        sans:    ['"Noto Serif SC"', 'serif'],
        display: ['"ZCOOL XiaoWei"', '"Noto Serif SC"', 'serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card:       '0 2px 12px 0 rgba(31,35,38,0.06)',
        'card-hover':'0 4px 24px 0 rgba(31,35,38,0.10)',
      },
    },
  },
  plugins: [],
}
