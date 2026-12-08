/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        accent: {
          50: "#fff1f2",
          100: "#ffe4e6",
          600: "#e11d48",
          700: "#be123c",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(15, 23, 42, 0.08)",
        card: "0 4px 20px -2px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};
