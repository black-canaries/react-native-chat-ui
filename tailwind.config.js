/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        chat: {
          background: '#ffffff',
          'background-dark': '#000000',
          primary: '#007AFF',
          secondary: '#5856D6',
          user: '#007AFF',
          ai: '#34C759',
          system: '#8E8E93',
          error: '#FF3B30',
          border: '#E5E5EA',
          'border-dark': '#38383A',
        },
      },
    },
  },
  plugins: [],
};
