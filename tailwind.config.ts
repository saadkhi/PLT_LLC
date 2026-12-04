import type { Config } from "tailwindcss";

// Tailwind now styles only the admin panel (src/app/(admin)); the public site uses the design kit
// in /public/assets. The scales below carry the site's palette, cobalt on sand, so the admin
// matches it: "gray" runs from the sand paper to the cobalt ink, "navy" is the cobalt itself.
const sandToInk = {
    50: "#f7f2e8",
    100: "#efe7d8",
    200: "#e3d8c3",
    300: "#cbbfaa",
    400: "#7d86a6",
    500: "#5d6990",
    600: "#44517e",
    700: "#2f3d6c",
    800: "#1d2c5d",
    900: "#10204d",
    950: "#08143a",
};

const cobalt = {
    50: "#eef1fa",
    100: "#d9e0f4",
    200: "#b3c1e8",
    300: "#8099d6",
    400: "#4d6fc2",
    500: "#2550b0",
    600: "#153fa0",
    700: "#0d3494",
    800: "#08308f",
    900: "#062b8a",
    950: "#041d5e",
};

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                black: "#10204d",
                gray: sandToInk,
                slate: sandToInk,
                navy: cobalt,
                cyan: cobalt,
                sand: { DEFAULT: "#e6dbc7", surface: "#ddd0b9", paper: "#f7f2e8" },
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                sans: ["var(--font-host)", "Host Grotesk", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
                inter: ["var(--font-host)", "Host Grotesk", "system-ui", "sans-serif"],
            },
            boxShadow: {
                card: "0 1px 2px rgba(6,43,138,0.06), 0 8px 24px -12px rgba(6,43,138,0.18)",
                "card-hover": "0 2px 4px rgba(6,43,138,0.08), 0 16px 32px -16px rgba(6,43,138,0.28)",
                "navy-sm": "0 4px 16px -6px rgba(6,43,138,0.25)",
                "navy-md": "0 8px 32px -10px rgba(6,43,138,0.3)",
            },
            borderRadius: {
                "2xl": "1rem",
                "3xl": "1.25rem",
                "4xl": "1.5rem",
                "5xl": "2rem",
            },
            transitionTimingFunction: {
                spring: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
        },
    },
    plugins: [],
};

export default config;
