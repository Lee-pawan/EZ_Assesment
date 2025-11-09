/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'peach': '#FFF8F5',
        'coral': '#F0A89B',
        'orange-red': '#E53935',
        'dark-blue': '#3F51B5',
        'navy': '#1E3A8A',
        'yellow-note': '#FEF9C3',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'script': ['Dancing Script', 'cursive'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

