/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sable: "#f7f3ea",
        terre: "#c6a15b",
        mousse: "#24322d",
        nuit: "#141414",
        creme: "#fffdf9",
        brun: "#4b3328",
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
