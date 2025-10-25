import colors from './src/theme/colors';


/** @type {import('tailwindcss').Config} */
export default {
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        playfair: ["Playfair Display", "serif"],
      },
      
       colors: {
        accentPrimary: colors.accentPrimary,
        accentSecondary: colors.accentSecondary,
        accentGreen: colors.accentGreen,
        background: colors.background,
        textPrimary: colors.textPrimary,
       
      },
      backgroundImage: {
        'custom-gradient': colors.gradients.backgroundGradient,
      },
      
    },
  },
  plugins: [require('tailwind-scrollbar-hide') ],
}




