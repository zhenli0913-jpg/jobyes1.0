/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-cream': '#FAF9F6',
        'brand-pink': '#FFB7B2',
      },
    },
  },
  plugins: [],
}
