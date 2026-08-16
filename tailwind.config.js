export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#07060e',
          deep: '#040309',
          veil: '#0e0c1a',
        },
        blush: '#f7cede',
        rosewine: '#e78dab',
        lavender: '#b7a6e9',
        moon: '#f3f0f9',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
}
