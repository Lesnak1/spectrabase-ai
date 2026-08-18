/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          blue: '#0052FF',
          darkBlue: '#0038B8',
          lightBlue: '#3377FF',
          cyan: '#00F5FF',
          neon: '#00E5FF',
        },
        obsidian: {
          950: '#04060A',
          900: '#070A12',
          850: '#0B0F19',
          800: '#111726',
          700: '#1A233A',
          600: '#273454',
        },
        emerald: {
          glow: '#10B981',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cyber-grid': 'linear-gradient(to right, rgba(0, 82, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 82, 255, 0.05) 1px, transparent 1px)',
        'blue-glow': 'radial-gradient(circle at 50% 0%, rgba(0, 82, 255, 0.25) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
};
