import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f5f7ff",
          100: "#e0e6ff",
          200: "#b8c3ff",
          300: "#8f9fff",
          400: "#667cff",
          500: "#3d59ff",
          600: "#2f45cc",
          700: "#223199",
          800: "#151d66",
          900: "#090933"
        }
      }
    }
  },
  plugins: []
};

export default config;


