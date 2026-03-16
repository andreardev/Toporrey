/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#C00021",
          redLight: "#FF4B6A",
          redSoft: "#FFE5EA"
        }
      }
    }
  },
  plugins: []
};

export default config;
