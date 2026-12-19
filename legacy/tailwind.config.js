/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f1419",
        sand: "#f6f1e7",
        ember: "#e76f51",
        mint: "#2a9d8f",
        slate: "#2f3e46",
        haze: "#e9ecef",
      },
      fontFamily: {
        display: ["'Archivo Black'", "sans-serif"],
        body: ["'Source Sans 3'", "sans-serif"],
      },
      boxShadow: {
        lifted: "0 12px 30px rgba(15, 20, 25, 0.18)",
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(231,111,81,0.18), transparent 60%)",
      },
    },
  },
  plugins: [],
};
