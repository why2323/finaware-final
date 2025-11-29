import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "2rem",
      },
    },
    extend: {
      colors: {
        night: "#0C0C0C",
        surface: "#121212",
        accent: "#00C853",
        "text-main": "#F5F5F5",
        "text-muted": "#AFAFAF",
        error: "#EF4444",
        border: "#1F1F1F",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0, 0, 0, 0.35)",
      },
      borderRadius: {
        xl: "1.5rem",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui"],
        mono: ["var(--font-geist-mono)", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
