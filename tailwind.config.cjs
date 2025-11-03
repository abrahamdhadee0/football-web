/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        premier: {
          primary: "#37003c",
          accent: "#00ff85",
        },
      },
    },
  },
  plugins: [],
};


