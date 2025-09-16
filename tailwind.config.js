/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'hsl(220, 5%, 10%)',
          surface: 'hsl(220, 5%, 15%)',
        },
        accent: 'hsl(40, 90%, 55%)',
        primary: 'hsl(210, 80%, 50%)',
        secondary: 'hsl(160, 70%, 45%)',
        text: {
          primary: 'hsl(0, 0%, 95%)',
          secondary: 'hsl(0, 0%, 70%)',
        }
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 12px 36px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
      }
    },
  },
  plugins: [],
}