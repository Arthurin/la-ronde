/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sable: "#f3efe7",
        terre: "#b89443",
        mousse: "#1f3b3d",
        nuit: "#0f1718",
        creme: "#fffdf9",
        brun: "#3d2a1f",
        encre: "#1a1a1a"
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
