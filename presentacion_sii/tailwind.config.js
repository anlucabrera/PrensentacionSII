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
        montserrat: ['Montserrat', 'sans-serif'],
        poppins:    ['Poppins', 'sans-serif'],
        playpen: ['"Playpen Sans"', 'cursive'],   
      }
     },
   },
    plugins: [require("tailwind-scrollbar")],
 }