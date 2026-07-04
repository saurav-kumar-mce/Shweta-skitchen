/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14110F",       // background
        surface: "#211C16",   // card/section background
        ivory: "#F5EFE6",     // primary text
        muted: "#B9AE9C",     // secondary text
        gold: "#E8A33D",      // accent 1 (turmeric)
        chili: "#C1421A",     // accent 2 (chili red)
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Work Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
