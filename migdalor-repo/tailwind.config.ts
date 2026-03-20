import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        serif:  ["var(--font-cormorant)", "Georgia", "serif"],
        sans:   ["var(--font-outfit)", "system-ui", "sans-serif"],
        display:["var(--font-fraunces)", "Georgia", "serif"],
      },
      colors: {
        ink:   { DEFAULT: "#1a1410", 60: "rgba(26,20,16,.6)", 30: "rgba(26,20,16,.3)", 10: "rgba(26,20,16,.07)" },
        bg:    { DEFAULT: "#f4efe8", surface: "#fdfaf6" },
        teal:  { DEFAULT: "#1a6e6e", mid: "#2a8e8e", lt: "#dff0f0", glow: "rgba(26,110,110,.14)" },
        gold:  { DEFAULT: "#a07828", lt: "#faf3e0" },
        rose:  { DEFAULT: "#b05565", lt: "#fdf0f2" },
        ocean: { DEFAULT: "#0d1b2a", mid: "#14798a", lt: "#d0edf2" },
        border:{ DEFAULT: "#e4dcd0", md: "#c8bfb0" },
      },
      borderRadius: { DEFAULT: "10px", lg: "16px", xl: "20px" },
      boxShadow: {
        sm:   "0 2px 8px rgba(26,20,16,.06)",
        DEFAULT:"0 4px 16px rgba(26,20,16,.09)",
        lg:   "0 8px 32px rgba(26,20,16,.14)",
        teal: "0 4px 16px rgba(26,110,110,.3)",
      },
    },
  },
  plugins: [],
};
export default config;
