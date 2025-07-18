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
        openSans:   ['Open Sans', 'sans-serif'],
        inter:      ['Inter', 'sans-serif'],
        lato:       ['Lato', 'sans-serif'],
        spaceGrotesk: ['Space Grotesk', 'sans-serif'],
        ibmPlex:    ['IBM Plex Sans', 'sans-serif'],
        oswald:     ['Oswald', 'sans-serif'],
        bebas:      ['Bebas Neue', 'sans-serif'],
        anton:      ['Anton', 'sans-serif'],
        cinzel:     ['Cinzel', 'serif'],  
        raleway:    ['Raleway', 'sans-serif'],
        orbitron:   ['Orbitron', 'sans-serif'],
        nunito:     ['Nunito', 'sans-serif'],
        poppins:    ['Poppins', 'sans-serif'],
        roboto :    ['Roboto',  'sans-serif'],
        permanent: ['Permanent Marker', 'sans-serif'],
        abril: ['Abril Fatface', 'cursive'],
        bungee: ['Bungee', 'cursive'],
        indie: ['Indie Flower', 'cursive'],
        shadows: ['Shadows Into Light', 'cursive'],
        kalam: ['"Kalam"', 'cursive'],
        caveat:['Caveat Brush', 'cursive'],  
        playpen: ['"Playpen Sans"', 'cursive'],   
        edutas:['Edu TAS Beginner', 'cursive'], 
        alkatra:['Alkatra','cursive']
      }
     },
   },
    plugins: [require("tailwind-scrollbar")],
 }