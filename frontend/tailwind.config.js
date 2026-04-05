/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff4ed",
          100: "#ffe6d3",
          200: "#ffc9a5",
          300: "#ffa36d",
          400: "#ff7232",
          500: "#E85D04",
          600: "#d94a00",
          700: "#b53800",
          800: "#912e07",
          900: "#762a0b",
        },
        ocean: {
          500: "#023E8A",
          600: "#012F6B",
          700: "#01224F",
        },
        sand: {
          100: "#FFF8E7",
          300: "#F5D78E",
          500: "#E4A820",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
