/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Verde esportivo — cor de ação/marca
        brand: {
          50: '#eefdf3',
          100: '#d6fae2',
          200: '#b0f3c9',
          300: '#78e7a7',
          400: '#3fd280',
          500: '#1ab863',
          600: '#0f9750',
          700: '#0e7a43',
          800: '#106038',
          900: '#0f4f30',
          950: '#052c1a',
        },
        // Azul profundo — cor institucional/tecnologia
        ink: {
          50: '#f2f6fb',
          100: '#e2eaf5',
          200: '#c7d7ec',
          300: '#9db9dd',
          400: '#6c93c8',
          500: '#4972ae',
          600: '#385a92',
          700: '#2e4876',
          800: '#293e63',
          900: '#131a2e',
          950: '#0a0e1c',
        },
        surface: {
          DEFAULT: '#ffffff',
          subtle: '#f7f8fa',
          muted: '#eef0f3',
        },
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
        card: '0 4px 16px -4px rgba(15, 23, 42, 0.10), 0 2px 6px -2px rgba(15, 23, 42, 0.06)',
        lifted: '0 12px 32px -8px rgba(15, 23, 42, 0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'heart-pop': 'heartPop 0.35s ease-in-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        heartPop: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.4)' },
          '60%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
