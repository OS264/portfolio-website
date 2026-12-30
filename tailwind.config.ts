import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Host Grotesk", "system-ui", "sans-serif"],
      },
      colors: {
        fog: "#f4f3f7",
        ink: "#17131f",
        sub: "#5f5a6b",
        // From the HealthCare AI interface
        grape: "#4a26a8",
        lilac: "#e6defa",
        lime: "#d4f25a",
        peach: "#ffb8a0",
        border: "rgb(23 19 31 / 0.12)",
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
