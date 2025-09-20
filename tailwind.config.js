/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4f46e5', // indigo-600
          50: '#eef2ff'
        }
      },
      boxShadow: {
        subtle: '0 10px 30px -12px rgba(0,0,0,0.45)'
      }
    }
  },
  plugins: [],
}
