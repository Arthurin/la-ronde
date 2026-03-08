/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sable: "#efe9df",
        terre: "#b77945",
        mousse: "#42523f",
        nuit: "#172018",
        creme: "#fffdf7"
      },
      fontFamily: {
        titre: ["Fraunces", "serif"],
        texte: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        warm: "0 18px 35px -20px rgba(40, 24, 9, 0.55)"
      }
    }
  },
  plugins: []
};
