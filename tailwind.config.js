/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // See DESIGN_NOTES.md for rationale.
      colors: {
        ground: "#10272B", // page background, deep petrol
        raised: "#17343A", // alternating bands
        line: "#31545A", // dividers and timeline grid
        ink: "#F1F5F2", // primary text
        muted: "#B3C7C6", // secondary text, still above 7:1 on ground
        apricot: "#FFB380", // work, links and actions
        apricotDeep: "#FF9D5C",
        mint: "#8FD6BD", // education
      },
      fontFamily: {
        display: ["'Bricolage Grotesque'", "system-ui", "sans-serif"],
        body: ["'Atkinson Hyperlegible Next'", "system-ui", "sans-serif"],
      },
      keyframes: {
        grow: { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
      },
      animation: {
        grow: "grow 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
