// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#21584B',     // Verde principal
        secondary: '#76B39D',   // Verde claro
        accent: '#5B2144',      // Burdeos acento
        mint: '#A3D9C0',        // Verde menta
        grayDark: '#2E2E2E',    // Texto oscuro
        grayLight: '#F5F5F5',   // Fondos claros
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
}
