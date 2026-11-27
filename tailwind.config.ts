import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        denim: { DEFAULT: "#3E5C7E", light: "#6F8FB5", dark: "#1B2433", text: "#F2F5F9" },
      },
      fontFamily: { sans: ["var(--font-inter)", "sans-serif"] },
      boxShadow: { glass: "0 20px 60px rgba(4, 12, 24, .24)" },
    },
  },
  plugins: [],
};

export default config;
