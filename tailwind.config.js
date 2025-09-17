/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        game: {
          primary: '#3b82f6',
          secondary: '#1e293b',
          success: '#10b981',
          error: '#ef4444'
        }
      }
    },
  },
  plugins: [],
}
