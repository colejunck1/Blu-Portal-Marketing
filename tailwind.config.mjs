/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Deep blues
        'blu-navy': '#0A1628',
        'blu-dark': '#0F2344',
        'blu-medium': '#1A3A5C',
        // Slate grays
        'slate-dark': '#1E293B',
        'slate-medium': '#334155',
        'slate-light': '#475569',
        // Electric cyan accents
        'cyan-electric': '#00D9FF',
        'cyan-bright': '#00F0FF',
        'cyan-glow': '#38BDF8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.3)',
        'glow-cyan-lg': '0 0 40px rgba(0, 217, 255, 0.4)',
      },
    },
  },
  plugins: [],
};

