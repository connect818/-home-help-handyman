import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1e3a5f",
          50: "#e8edf3",
          100: "#d1dbe7",
          200: "#a3b7cf",
          300: "#7593b7",
          400: "#476f9f",
          500: "#1e3a5f",
          600: "#182e4c",
          700: "#122339",
          800: "#0c1726",
          900: "#060c13",
        },
        teal: {
          DEFAULT: "#0ea5e9",
          50: "#e6f7fe",
          100: "#cceffd",
          200: "#99dffb",
          300: "#66cff9",
          400: "#33bff7",
          500: "#0ea5e9",
          600: "#0b84ba",
          700: "#08638c",
          800: "#06425d",
          900: "#03212f",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
