/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#dde8ff',
          500: '#0A1F44',
          600: '#081a3a',
          700: '#061530',
          800: '#051026',
          900: '#030b1c',
        },
        secondary: {
          50: '#f0fbff',
          100: '#e0f8ff',
          400: '#33d1ff',
          500: '#00C2FF',
          600: '#00aeeb',
          700: '#0099d1',
          800: '#0085b7',
          900: '#006b94',
        },
        accent: {
          50: '#f0fff4',
          100: '#dcffe4',
          400: '#4eff94',
          500: '#00FF85',
          600: '#00eb7a',
          700: '#00d16f',
          800: '#00b764',
          900: '#009354',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 255, 133, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 255, 133, 0.4)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
};