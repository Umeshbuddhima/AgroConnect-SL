/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          green: "#2D5A27",
          leaf: "#4CAF50",
        },
        earth: {
          brown: "#5D4037",
        },
        sun: {
          yellow: "#FBC02D",
        },
        bg: {
          light: "#F5F5F5",
          white: "#FFFFFF",
        },
        text: {
          main: "#212121",
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
