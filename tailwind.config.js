/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        urgent: '#E11D48',    // rose-600 — critical crisis badge
        warning: '#F59E0B',   // amber-500 — urgent tier
        ongoing: '#0EA5E9',   // sky-500 — ongoing tier / primary action color
        trust: '#10B981',     // emerald-500 — verification / success states
        bg: '#FAFAFA',        // zinc-50
        surface: '#FFFFFF',
        text: '#18181B',      // zinc-900
        muted: '#71717A',     // zinc-500
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '1rem',
        pill: '9999px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
      // Animation and motion tokens as per Motion Spec (Section 12)
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
