/** @type {import('tailwindcss').Config} */
const color = (name) => `oklch(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        card: { DEFAULT: color("card"), foreground: color("card-foreground") },
        primary: { DEFAULT: color("primary"), foreground: color("primary-foreground") },
        muted: { DEFAULT: color("muted"), foreground: color("muted-foreground") },
        accent: { DEFAULT: color("accent"), foreground: color("accent-foreground") },
        border: color("border"),
        input: color("input"),
        ring: color("ring"),
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        "glow-accent": "0 0 25px -5px oklch(78% 0.16 205 / 0.3)",
        "glow-subtle": "0 0 20px -5px oklch(40% 0.08 240 / 0.5)",
      },
    },
  },
  plugins: [],
};
