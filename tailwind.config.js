/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: { DEFAULT: "#0E1124", soft: "#2A2F4A" },
        paper: { DEFAULT: "#F3F4F8", deep: "#E9EBF3" },
        muted: "#6B7290",
        line: "#DCE0EB",
        signal: { DEFAULT: "#FF6A1F", soft: "#FFE9DC" },
        mint: { DEFAULT: "#2FBF71", soft: "#DDF5E8" },
      },
      fontFamily: {
        mori: ["PP Mori", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      boxShadow: {
        card: "0 1px 0 rgba(14,17,36,0.04), 0 8px 24px -12px rgba(14,17,36,0.12)",
        lift: "0 1px 0 rgba(14,17,36,0.04), 0 24px 48px -20px rgba(14,17,36,0.25)",
      },
    },
  },
  plugins: [],
};
