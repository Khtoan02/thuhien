import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#174C3B',
          primaryLight: '#1F5A45',
          sage: '#8FAF91',
          sageLight: '#A9C2A4',
          mintSub: '#EEF5EA',
          creamBg: '#FAF7F0',
          peach: '#F08A4B',
          peachHover: '#E07837',
          textMuted: '#5F6E66',
        },
      },
      fontFamily: {
        sans: ['var(--font-alata)', '"Alata"', 'system-ui', 'sans-serif'],
        serif: ['var(--font-alata)', '"Alata"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
