/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New palette: Deep slate primary, warm coral accent
        slate: {
          DEFAULT: '#1E3A4C',
          dark: '#152A38',
          light: '#2E5066',
          pale: '#4A6B7C',
        },
        sand: {
          DEFAULT: '#FDF8F3',
          dark: '#F7F1EA',
          deeper: '#EDE4DA',
        },
        coral: {
          DEFAULT: '#E07A5F',
          light: '#F4A261',
          pale: '#FCE8E0',
          dark: '#C45A3F',
        },
        sage: {
          DEFAULT: '#81B29A',
          light: '#A3D4BC',
          pale: '#D4EDE2',
          dark: '#5E8F78',
        },
        // Legacy aliases for migration (will be removed)
        mahogany: {
          DEFAULT: '#1E3A4C',
          dark: '#152A38',
          light: '#2E5066',
          pale: '#4A6B7C',
        },
        cream: {
          DEFAULT: '#FDF8F3',
          dark: '#F7F1EA',
          deeper: '#EDE4DA',
        },
        rose: {
          DEFAULT: '#E07A5F',
          light: '#F4A261',
          pale: '#FCE8E0',
          bg: '#FFF5F0',
        },
        gold: {
          DEFAULT: '#E07A5F',
          light: '#F4A261',
          pale: '#FCE8E0',
          dark: '#C45A3F',
        },
      },
      fontFamily: {
        serif: ['Source Serif 4', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(2.2rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'heading': ['clamp(1.8rem, 3.5vw, 2.8rem)', { lineHeight: '1.1' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '28': '7rem',
        '36': '9rem',
        '44': '11rem',
        '52': '13rem',
        '60': '15rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(74, 32, 50, 0.08)',
        'warm-lg': '0 12px 48px rgba(74, 32, 50, 0.12)',
        'gold': '0 4px 20px rgba(201, 169, 110, 0.25)',
        'gold-lg': '0 8px 32px rgba(201, 169, 110, 0.4)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #C9A96E 0%, #DFC08A 50%, #C9A96E 100%)',
        'gradient-mahogany': 'linear-gradient(135deg, #4A2032 0%, #6B3048 100%)',
        'gradient-rose': 'linear-gradient(135deg, #F0DEDE 0%, #F8EDED 100%)',
        'gradient-cream': 'linear-gradient(180deg, #F5EDE3 0%, #EDE0D0 100%)',
      },
    },
  },
  plugins: [],
};