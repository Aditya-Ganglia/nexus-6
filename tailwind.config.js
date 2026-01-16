export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        gold: "#D4AF37",
        goldMuted: "rgba(212,175,55,0.15)",
        techGray: "#A0A0A0",
      },
      fontFamily: {
        cinzel: ["Cinzel", "serif"],
        nunito: ["Nunito", "sans-serif"],
      },
      letterSpacing: {
        nexus: "0.4em",
      },
    },
  },
  plugins: [],
};
