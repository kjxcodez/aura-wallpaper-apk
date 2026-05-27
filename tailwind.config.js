/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aura: {
          bg: "#080810",
          surface: "#0F0F1A",
          card: "#141428",
          border: "#1E1E3A",
          purple: "#7B5EA7",
          violet: "#9D6FE8",
          pink: "#E879A0",
          teal: "#2DD4BF",
          gold: "#F5C842",
          text: "#F0EEF8",
          muted: "#6B6B8A",
        },
      },
      fontFamily: {
        syne: ["Syne_700Bold"],
        "syne-extra": ["Syne_800ExtraBold"],
        dm: ["DMSans_400Regular"],
        "dm-medium": ["DMSans_500Medium"],
      },
    },
  },
  plugins: [],
};
