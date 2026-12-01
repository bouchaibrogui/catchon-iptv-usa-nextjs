import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Deep red + navy USA theme for CatchON TV USA, orange accents.
        crimson: { DEFAULT: '#a31621', light: '#c1272d', dark: '#7f0e1a', pale: '#fdeef0' },
        navy: { DEFAULT: '#12284b', light: '#1d3a6b', dark: '#0b1e3a', pale: '#eef3fa' },
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff7ed',
        brand: { DEFAULT: '#ffa51f', light: '#ffc93c', dark: '#e07b00' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
