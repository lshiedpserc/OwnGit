import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed": "#001a41",
        "on-error-container": "#ffdad6",
        "tertiary-fixed": "#ffdbcc",
        "surface": "#10141a",
        "inverse-primary": "#005bbf",
        "surface-bright": "#353940",
        "tertiary": "#ffb693",
        "tertiary-fixed-dim": "#ffb693",
        "surface-container-highest": "#31353c",
        "on-secondary-container": "#9fb5e6",
        "secondary-fixed": "#d8e2ff",
        "on-tertiary-fixed-variant": "#7a2f00",
        "inverse-on-surface": "#2d3137",
        "on-surface": "#dfe2eb",
        "inverse-surface": "#dfe2eb",
        "surface-dim": "#10141a",
        "outline": "#8c909f",
        "surface-container-high": "#262a31",
        "secondary-fixed-dim": "#b0c6f8",
        "on-primary-container": "#ebefff",
        "surface-container": "#1c2026",
        "on-tertiary": "#561f00",
        "on-secondary": "#183059",
        "surface-container-lowest": "#0a0e14",
        "secondary-container": "#304671",
        "on-error": "#690005",
        "surface-tint": "#acc7ff",
        "primary-fixed": "#d7e2ff",
        "outline-variant": "#424753",
        "surface-container-low": "#181c22",
        "on-tertiary-container": "#ffece5",
        "on-secondary-fixed-variant": "#304671",
        "primary-fixed-dim": "#acc7ff",
        "primary-container": "#0069da",
        "on-primary": "#002f68",
        "error": "#ffb4ab",
        "primary": "#acc7ff",
        "tertiary-container": "#b84b00",
        "background": "#10141a",
        "on-primary-fixed-variant": "#004492",
        "secondary": "#b0c6f8",
        "on-surface-variant": "#c2c6d6",
        "on-primary-fixed": "#001a40",
        "surface-variant": "#31353c",
        "on-background": "#dfe2eb",
        "error-container": "#93000a",
        "on-tertiary-fixed": "#351000"
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    },
  },
  plugins: [],
};

export default config;