/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./signup.html", "./src/**/*.{js,ts}"],
  theme: {
    extend: {
      colors: { night: "#2b2b2b", panel: "#3b3b3b", violet: "#a259ff", muted: "#bdbdbd" },
      fontFamily: { sans: ["Inter", "Arial", "sans-serif"], mono: ["Space Mono", "monospace"] },
      boxShadow: { violet: "0 12px 32px rgba(162, 89, 255, .24)" }
    }
  },
  plugins: []
};
