import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // 主背景色
        paper: '#F5F0E6',
        // 辅助背景
        'paper-alt': '#EAE4D8',
        'paper-warm': '#E3DDD1',
        // 深色背景
        'ink-dark': '#2F3437',
        // 文字色
        ink: '#1F2326',
        'ink-light': '#6E6255',
        // 强调色
        vermilion: '#A63A32',
        gold: '#B08D57',
        wood: '#8B6B4A',
        sage: '#5E6B65',
      },
      fontFamily: {
        // 正文
        sans: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        // 标题
        display: ['"ZCOOL XiaoWei"', '"Noto Serif SC"', 'serif'],
        // 数据标注
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'paper-texture': "url('/textures/paper.png')",
      },
      boxShadow: {
        'card': '0 2px 12px 0 rgba(31,35,38,0.06)',
        'card-hover': '0 4px 24px 0 rgba(31,35,38,0.10)',
      },
      borderColor: {
        subtle: '#D9D2C5',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
