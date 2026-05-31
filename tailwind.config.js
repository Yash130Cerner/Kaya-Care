/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Final palette (contrast-checked) ----
        canvas: '#F4F0E8', // page background — never use bg-white
        surface: '#FBF8F2', // raised cards / light sections
        stone: '#E8DFD2', // alternating warm band
        forest: '#25302A', // primary dark — headers, footer, PRIMARY buttons
        'forest-deep': '#1B231E', // deepest dark / hover
        sage: '#74806F', // cool accent — large/decorative only (NOT body text)
        clay: '#B58A66', // warm accent — scarce; never a white-text button bg
        ink: '#262922', // primary body text (AAA on canvas)
        muted: '#615E55', // secondary text (AA-safe on canvas)
        hairline: '#D6CDBE', // borders / dividers
        'ivory-mist': '#F7F3EC', // text on dark surfaces & buttons
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        btn: '6px',
        card: '13px',
      },
      boxShadow: {
        soft: '0 20px 50px -28px rgba(37, 48, 42, 0.16)',
        'soft-lg': '0 30px 80px -40px rgba(37, 48, 42, 0.22)',
      },
      maxWidth: {
        content: '1240px',
        prose: '66ch',
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      fontSize: {
        // fluid display sizes
        hero: ['clamp(2.6rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        section: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
        display: ['clamp(1.6rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      spacing: {
        section: 'clamp(4rem, 9vw, 10rem)', // vertical section rhythm
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'fade-in': 'fade-in 0.9s ease both',
      },
    },
  },
  plugins: [],
};
