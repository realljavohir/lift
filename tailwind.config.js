import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          100: "#f9f0dd",
          200: "#f1e0ba",
          300: "#e8cd8f",
          400: "#ddb96a",
          500: "#caa24a",
          600: "#a8853a",
          700: "#86682e",
          800: "#644d23",
          900: "#423318",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
