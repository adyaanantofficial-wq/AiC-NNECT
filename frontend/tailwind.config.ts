/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          950: "#111214",
          900: "#1e1f22",
          800: "#2b2d31",
          700: "#313338",
          600: "#4f545c",
        },
      },
    },
  },
  plugins: [],
};
export default config;
