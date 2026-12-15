import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        chocolate: "#4A160D",
        orange: {
          DEFAULT: "#B94719",
          dark: "#A83D16",
        },
        cream: "#FFF0D9",
        beige: "#E9D2B9",
        sand: "#F7EFE5",
        charcoal: "#24201E",
        muted: "#785548",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1240px",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
