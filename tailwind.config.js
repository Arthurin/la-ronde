/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sable: "#efe9df",
        terre: "#b89443",
        mousse: "#1f3b3d",
        nuit: "#0f1718",
        creme: "#fffdf9",
        encre: "#1a1a1a"
      },
      fontFamily: {
        titre: ["Fraunces", "serif"],
        texte: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        warm: "0 24px 45px -24px rgba(27, 18, 12, 0.55)"
      }
    }
  },
  plugins: []
};
