import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-surface": "#121c2a",
        "on-tertiary-fixed": "#1a1b23",
        "error": "#ba1a1a",
        "surface-dim": "#d0dbed",
        "tertiary-fixed": "#e3e1ed",
        "surface-container-lowest": "#ffffff",
        "secondary-container": "#8b4ef7",
        "tertiary": "#4e4e58",
        "on-primary-fixed-variant": "#5a00c6",
        "on-secondary": "#ffffff",
        "secondary-fixed": "#ebddff",
        "surface-bright": "#f8f9ff",
        "surface-variant": "#d9e3f6",
        "primary-fixed-dim": "#d2bbff",
        "surface-container-low": "#eff4ff",
        "on-primary": "#ffffff",
        "secondary-fixed-dim": "#d3bbff",
        "surface-tint": "#732ee4",
        "background": "#f8f9ff",
        "on-tertiary-container": "#e7e5f1",
        "secondary": "#712edd",
        "outline": "#7b7487",
        "on-secondary-container": "#fffbff",
        "surface-container-high": "#dee9fc",
        "tertiary-container": "#666670",
        "on-error-container": "#93000a",
        "tertiary-fixed-dim": "#c7c5d1",
        "primary-fixed": "#eaddff",
        "on-secondary-fixed": "#250059",
        "inverse-primary": "#d2bbff",
        "on-tertiary-fixed-variant": "#46464f",
        "primary-container": "#7c3aed",
        "inverse-on-surface": "#eaf1ff",
        "on-background": "#121c2a",
        "on-primary-container": "#ede0ff",
        "on-primary-fixed": "#25005a",
        "primary": "#630ed4",
        "on-tertiary": "#ffffff",
        "on-secondary-fixed-variant": "#5b00c5",
        "outline-variant": "#ccc3d8",
        "inverse-surface": "#27313f",
        "error-container": "#ffdad6",
        "surface-container": "#e6eeff",
        "surface-container-highest": "#d9e3f6",
        "surface": "#f8f9ff",
        "on-surface-variant": "#4a4455",
        "on-error": "#ffffff"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "base": "8px",
        "container-max": "1200px",
        "lg": "48px",
        "xl": "80px",
        "sm": "12px",
        "xs": "4px",
        "gutter": "24px",
        "md": "24px"
      },
      fontFamily: {
        "body-lg": ["Manrope", "sans-serif"],
        "label-md": ["Inter", "sans-serif"],
        "body-md": ["Manrope", "sans-serif"],
        "headline-md": ["Manrope", "sans-serif"],
        "headline-lg": ["Manrope", "sans-serif"],
        "caption": ["Inter", "sans-serif"],
        "headline-xl": ["Manrope", "sans-serif"],
        "serif-doc": ["Lora", "serif"]
      },
      fontSize: {
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-md": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "headline-lg": ["32px", { "lineHeight": "1.3", "fontWeight": "700" }],
        "caption": ["12px", { "lineHeight": "1.4", "fontWeight": "500" }],
        "headline-xl": ["40px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "800" }]
      }
    }
  },
  plugins: [],
};
export default config;
