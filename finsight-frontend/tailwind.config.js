/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This line is CRITICAL
  ],
  theme: {
    extend: {
      // You can add custom financial brand colors here
      colors: {
        brand: {
          primary: '#2563eb', // A professional blue
          dark: '#0f172a',    // Slate 900
        }
      }
    },
  },
  plugins: [],
}