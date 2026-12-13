/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: Object.fromEntries(["bg", "fg", "muted", "line", "accent"].map((n) => [n, `rgb(var(--${n}) / <alpha-value>)`])),
    },
  },
  plugins: [],
};
