/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dayin: {
          green: '#395F41', // brand: logo bg, footer, scrolled header, large blocks
          cream: '#F0F1E3', // text on green
          tile: '#FAF8F2', // main background (white subway tile)
          ink: '#1E2B22', // main text
          sage: '#7E9C7A', // secondary bg, borders
          mist: '#E4EBD9', // light section bg
          cognac: '#94532F', // CTA, hover, links
          oak: '#CDB48A', // wood accent, card borders
          lantern: '#F6DDA8', // lantern glow, highlight
        },
      },
      fontFamily: {
        heading: ['Quicksand', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        h1: ['clamp(2.5rem, 6vw, 4.75rem)', { lineHeight: '1.05' }],
        h2: ['clamp(1.75rem, 3.5vw, 2.75rem)', { lineHeight: '1.15' }],
      },
      borderRadius: {
        window: '6px',
      },
      boxShadow: {
        window: '0 10px 30px -12px rgb(30 43 34 / 0.35)',
        lantern: '0 0 24px 4px rgb(246 221 168 / 0.55)',
      },
    },
  },
  plugins: [],
};
