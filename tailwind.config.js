/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./dist/**/*.html", "./src/js/**/*.js"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        md: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem"
      },
      screens: {
        "2xl": "1180px"
      }
    },
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px"
    },
    extend: {
      colors: {
        primary: "#B68D40",
        secondary: "#8C6A2F",
        accent: "#D4A373",
        background: "#FFFDF7",
        cream: "#F7F3E9",
        ink: "#2B2B2B",
        muted: "#5C5C5C",
        olive: "#657052",
        graphite: "#20201D",
        ivory: "#FFFFFB"
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      fontSize: {
        hero: ["6.25rem", { lineHeight: "0.98", letterSpacing: "0" }],
        section: ["4rem", { lineHeight: "1.06", letterSpacing: "0" }]
      },
      boxShadow: {
        glass: "0 24px 80px rgba(60, 45, 21, 0.12)",
        premium: "0 20px 55px rgba(182, 141, 64, 0.18)",
        soft: "0 14px 40px rgba(43, 43, 43, 0.08)"
      },
      backgroundImage: {
        "gold-radial": "radial-gradient(circle at 20% 20%, rgba(212, 163, 115, 0.28), transparent 32%), radial-gradient(circle at 80% 5%, rgba(182, 141, 64, 0.18), transparent 30%)",
        "academic-gradient": "linear-gradient(135deg, #FFFDF7 0%, #F7F3E9 45%, rgba(212, 163, 115, 0.42) 100%)",
        "hero-vignette": "linear-gradient(90deg, rgba(32, 32, 29, 0.82) 0%, rgba(32, 32, 29, 0.55) 44%, rgba(32, 32, 29, 0.1) 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" }
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(182, 141, 64, 0)" },
          "50%": { boxShadow: "0 0 34px rgba(182, 141, 64, 0.26)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "gradient-shift": "gradientShift 12s ease infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite"
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            color: theme("colors.muted"),
            h1: { color: theme("colors.ink"), letterSpacing: "0" },
            h2: { color: theme("colors.ink"), letterSpacing: "0" },
            h3: { color: theme("colors.ink"), letterSpacing: "0" },
            a: { color: theme("colors.primary"), textDecoration: "none" }
          }
        }
      })
    }
  },
  plugins: [require("@tailwindcss/typography")]
};
