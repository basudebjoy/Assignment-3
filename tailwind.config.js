/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./*.html",
    "./src/**/*.{html,js}",
  ],

  theme: {
    extend: {

      colors: {
        primaryColor: "#fb923c",
        secondaryColor: "#fff7ed",
        softYellow: "#fff4dc",
        softPink: "#ffe4ec",
        softBlue: "#eef5ff",
        darkBg: "#1f2937",
      },

      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
      },

      keyframes: {

        fadeRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(-80px)',
          },

          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },

        fadeUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(60px)',
          },

          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        floating: {
          '0%': {
            transform: 'translateY(0px)',
          },

          '50%': {
            transform: 'translateY(-12px)',
          },

          '100%': {
            transform: 'translateY(0px)',
          },
        },

        zoomIn: {
          '0%': {
            opacity: '0',
            transform: 'scale(0.8)',
          },

          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },

        glowText: {
          '0%': {
            color: '#fb923c',
          },

          '25%': {
            color: '#ec4899',
          },

          '50%': {
            color: '#3b82f6',
          },

          '75%': {
            color: '#22c55e',
          },

          '100%': {
            color: '#fb923c',
          },
        },

      },

      animation: {

        fadeRight: 'fadeRight 1.5s ease forwards',

        fadeUp: 'fadeUp 1.3s ease forwards',

        floating: 'floating 3s ease-in-out infinite',

        zoomIn: 'zoomIn 1s ease forwards',

        glowText: 'glowText 4s linear infinite',

      },

      boxShadow: {
        customCard: '0 10px 25px rgba(0,0,0,0.08)',
      },

      borderRadius: {
        extra: '35px',
      },

      backgroundImage: {
        heroGradient:
          'linear-gradient(to right, #fed7aa, #fecdd3)',
      },

    },
  },

  plugins: [
    require('daisyui'),
  ],

  daisyui: {
    themes: [
      "light",
      "cupcake",
      "pastel",
    ],
  },
}