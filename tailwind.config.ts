import type { Config } from "tailwindcss";

// Tailwind now styles only the admin panel (src/app/(admin)); the public site uses the design kit
// (src/app/(site)/brand.css). The scales below carry the site's palette, ink on paper, so the admin
// matches it: "gray" runs from the paper to the ink, "navy" is the steel blue of the light beam.
const sandToInk = {
    50: "#f4f3ef",
    100: "#ecebe6",
    200: "#dcdbd5",
    300: "#c2c1ba",
    400: "#8f9196",
    500: "#6c6f76",
    600: "#4d5058",
    700: "#33363d",
    800: "#1d2026",
    900: "#0e1014",
    950: "#050608",
};

const cobalt = {
    50: "#eef2f7",
    100: "#dde5ef",
    200: "#bccbdd",
    300: "#93a9c4",
    400: "#6b86a8",
    500: "#4a6688",
    600: "#344d6c",
    700: "#233954",
    800: "#16263a",
    900: "#0b1420",
    950: "#050a11",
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
                black: "#050608",
                gray: sandToInk,
                slate: sandToInk,
                navy: cobalt,
                cyan: cobalt,
                sand: { DEFAULT: "#ecebe6", surface: "#dcdbd5", paper: "#f4f3ef" },
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                sans: ["var(--font-host)", "Inter Tight", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
                inter: ["var(--font-host)", "Inter Tight", "system-ui", "sans-serif"],
            },
            boxShadow: {
                card: "0 1px 2px rgba(11,20,32,0.06), 0 8px 24px -12px rgba(11,20,32,0.18)",
                "card-hover": "0 2px 4px rgba(11,20,32,0.08), 0 16px 32px -16px rgba(11,20,32,0.28)",
                "navy-sm": "0 4px 16px -6px rgba(11,20,32,0.25)",
                "navy-md": "0 8px 32px -10px rgba(11,20,32,0.3)",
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
