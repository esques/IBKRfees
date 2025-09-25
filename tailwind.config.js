/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,html}"
  ],
  theme: {
    extend: {
      colors: {
        'ibkr-blue': '#1e40af',
        'ibkr-light-blue': '#3b82f6',
        'ibkr-dark': '#1e293b',
        'ibkr-gray': '#64748b'
      }
    },
  },
  plugins: [],
}
