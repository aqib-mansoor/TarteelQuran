/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--brand-primary)",
        secondary: "var(--brand-secondary)",
        accent: "var(--brand-accent)",
      },
    },
  },
  plugins: [],
};