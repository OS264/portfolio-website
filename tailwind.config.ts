import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sofia Sans", "system-ui", "sans-serif"],
        display: ["Sofia Sans Extra Condensed", "Arial Narrow", "sans-serif"],
      },
      colors: {
        void: "#030611",
        panel: "#0c142b",
        lift: "#1b274a",
        frost: "#eaf1ff",
        haze: "#a7b8d9",
        signal: "#ffb454",
        border: "rgb(167 184 217 / 0.18)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
