import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "681px",
      md: "861px",
      lg: "1001px",
    },

    extend: {
      colors: {
        case: "#E4E3DE",
        panel: "#F4F3EF",
        key: "#F7F6F3",
        well: "#CFCDC5",
        line: {
          DEFAULT: "#C6C4BC",
          soft: "#D6D4CC",
        },
        ink: {
          DEFAULT: "#1C1C1A",
          soft: "#3A3935",
          mid: "#4B4A46",
          muted: "#5A5954",
        },
        slab: "#232321",
        paper: {
          DEFAULT: "#F1F0EC",
          muted: "#BDBBB3",
        },
        orange: {
          DEFAULT: "#ED8008",
          press: "#D97406",
          // The signal orange is 2.1:1 on `case`; this is its AA text form.
          ink: "#984B00",
        },
      },

      fontFamily: {
        sans: ['"Funnel Display"', "system-ui", "sans-serif"],
      },

      fontSize: {
        chip: ["0.875rem", "1.6"],
        credit: ["0.9375rem", "1.6"],
        small: ["1rem", "1.6"],
        copy: ["1.0625rem", "1.6"],
        prose: ["1.125rem", "1.6"],
        note: ["1.25rem", "1.6"],
        lead: ["1.3125rem", "1.6"],
        title: ["1.375rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        role: ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        project: ["2.375rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        tagline: ["clamp(1.25rem, 2.1vw, 1.625rem)", "1.35"],
        mail: [
          "clamp(1.0625rem, 3.3vw, 2.5rem)",
          { lineHeight: "1.25", letterSpacing: "-0.02em" },
        ],
        heading: [
          "clamp(2rem, 3.6vw, 2.75rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em" },
        ],
        display: [
          "clamp(2.625rem, 5.6vw, 4.375rem)",
          { lineHeight: "1.02", letterSpacing: "-0.028em" },
        ],
      },

      spacing: {
        gutter: "clamp(1.25rem, 3.4vw, 2.5rem)",
        header: "4.75rem",
      },

      maxWidth: {
        content: "75rem",
        prose: "62ch",
      },

      borderRadius: {
        chip: "0.1875rem",
        frame: "0.25rem",
        panel: "0.75rem",
        slab: "0.875rem",
        pill: "999px",
      },

      boxShadow: {
        recess: "inset 0 1px 2px rgba(28, 28, 26, 0.22)",
        thumb: "0 1px 2px rgba(28, 28, 26, 0.3)",
        tile: "0 1px 2px rgba(28, 28, 26, 0.25)",
        raised:
          "inset 0 1px 0 #fff, 0 1px 2px rgba(28, 28, 26, 0.25), 0 18px 36px -18px rgba(28, 28, 26, 0.28)",
        card: "0 1px 2px rgba(28, 28, 26, 0.22), 0 10px 14px -10px rgba(28, 28, 26, 0.35)",
        "card-lift":
          "0 1px 2px rgba(28, 28, 26, 0.22), 0 20px 26px -14px rgba(28, 28, 26, 0.45)",
        lift: "0 5px 10px -3px rgba(28, 28, 26, 0.4)",
        press: "inset 0 2px 4px rgba(28, 28, 26, 0.35)",
      },

      transitionTimingFunction: {
        settle: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        dial: "cubic-bezier(0.3, 0, 0.1, 1)",
      },

      keyframes: {
        rise: { from: { transform: "translateY(18px)" } },
        appear: { from: { opacity: "0" } },
        "tune-in": { from: { opacity: "0", transform: "translateY(0.45em)" } },
        sweep: {
          "0%, 100%": { transform: "translateX(0)" },
          "45%": { transform: "translateX(100%)" },
        },
        hunt: {
          "0%": { transform: "translateX(0)" },
          "40%": { transform: "translateX(100%)" },
          "70%": { transform: "translateX(45%)" },
        },
        catch: {
          "0%, 60%": { fill: "#1C1C1A" },
          "40%": { fill: "#ED8008" },
        },
        wait: { "50%": { backgroundColor: "#DEDCD5" } },
      },

      animation: {
        rise: "rise 600ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards",
        appear: "appear 300ms ease-out",
        "tune-in": "tune-in 280ms cubic-bezier(0.2, 0.7, 0.2, 1)",
        sweep: "sweep 1300ms 350ms cubic-bezier(0.5, 0, 0.2, 1)",
        hunt: "hunt 1500ms 350ms cubic-bezier(0.5, 0, 0.2, 1) backwards",
        catch: "catch 500ms backwards",
        wait: "wait 1400ms ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
