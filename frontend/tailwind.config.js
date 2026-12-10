/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blanco': '#ffffff',
        'amarillo': '#ffe8a3',
        'rosado': '#bdeee6',
        'morado': '#14a39a',
        'celeste': '#c2e1f9',
        'verde': '#79d063',
      },
      fontFamily: {
        // Tu subtitulo ahora tendrá ese look editorial clásico y sofisticado
        'subtitulo': ['Times New Roman', 'Times', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}