/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        surfaceHi: "rgb(var(--surfaceHi) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        borderHi: "rgb(var(--borderHi) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accentLight: "rgb(var(--accentLight) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "glow-accent": "0 4px 20px -4px rgba(99,102,241,0.45)",
      },
      keyframes: {
        pop: { from: { opacity: 0, transform: "translateY(-4px) scale(.98)" }, to: { opacity: 1, transform: "none" } },
        fade: { from: { opacity: 0 }, to: { opacity: 1 } },
        modalIn: { from: { opacity: 0, transform: "translateY(12px) scale(.97)" }, to: { opacity: 1, transform: "none" } },
        toastIn: { from: { opacity: 0, transform: "translate(-50%, 16px)" }, to: { opacity: 1, transform: "translate(-50%, 0)" } },
      },
      animation: {
        pop: "pop .16s ease-out",
        fade: "fade .2s ease-out",
        modal: "modalIn .26s cubic-bezier(.2,.8,.2,1)",
        toast: "toastIn .28s cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};
