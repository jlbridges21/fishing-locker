/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 80px rgba(14, 165, 233, 0.14)",
        locker: "0 14px 40px rgba(2, 6, 23, 0.35)",
      },
    },
  },
  plugins: [],
};
