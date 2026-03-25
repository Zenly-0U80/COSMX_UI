export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cosmx-blue': '#0066FF',
        'cosmx-dark': '#001a3d',
        'cosmx-light': '#4da6ff',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 10px rgba(77, 166, 255, 0.5), 0 0 20px rgba(77, 166, 255, 0.3)' },
          '100%': { textShadow: '0 0 20px rgba(77, 166, 255, 0.8), 0 0 30px rgba(77, 166, 255, 0.5), 0 0 40px rgba(77, 166, 255, 0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}