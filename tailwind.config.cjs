/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",
        card: "#1e293b",
        accent: "#22c55e",
        wrong: "#ef4444"
      }
    }
  },
  plugins: []
};