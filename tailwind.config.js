/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sable: "#f3ead2",
        terre: "#ffcc33",
        mousse: "#126252",
        nuit: "#1f3b35",
        creme: "#ffffff",
        encre: "#20332f"
      },
      fontFamily: {
        titre: ["Fraunces", "serif"],
        texte: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        warm: "0 18px 34px -22px rgba(18, 98, 82, 0.35)"
      }
    }
  },
  plugins: []
};
