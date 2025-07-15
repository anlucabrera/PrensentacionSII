// tailwind.config.js
 export default {
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ],
   theme: {
     extend: {
       colors: {
         primary: '#21584B',
         secondary: '#76B39D',
         accent: '#5B2144',
         mint: '#A3D9C0',
         grayDark: '#2E2E2E',
         grayLight: '#F5F5F5',
       },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],       // cuerpo de texto
        heading: ['Poppins', 'sans-serif'],   // títulos y botones
      }
     },
   },
    plugins: [require("tailwind-scrollbar")],
 }