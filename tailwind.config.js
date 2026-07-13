/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        seekho: {
          orange: '#FF6B35',
          purple: '#7C3AED',
          emerald: '#10B981',
          red: '#EF4444',
          bg: '#FAFAFA'
        }
      }
    },
  },
  plugins: [],
}
