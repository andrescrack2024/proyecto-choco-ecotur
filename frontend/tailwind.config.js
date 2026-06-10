/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'choco-green': '#2D5A27',
        'choco-blue': '#1B3B5F',
        'glass-white': 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
  plugins: [],
}