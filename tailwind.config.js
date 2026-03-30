export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: {
          DEFAULT: "#00AEEF",
          50:  "#E0F7FF",
          100: "#B3EAFF",
          200: "#80DBFF",
          300: "#4DCCFF",
          400: "#1ABDFF",
          500: "#00AEEF",
          600: "#0091C7",
          700: "#00739F",
          800: "#005677",
          900: "#003A50",
        },
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "Cairo", "sans-serif"],
        arabic: ["Cairo", "sans-serif"],
        display: ["Poppins", "Inter", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 15px rgba(0,174,239,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0,174,239,0.7)" },
        },
      },
      boxShadow: {
        "sky-sm": "0 4px 14px rgba(0,174,239,0.2)",
        "sky-md": "0 8px 30px rgba(0,174,239,0.3)",
        "sky-lg": "0 16px 60px rgba(0,174,239,0.4)",
        "glass": "0 8px 32px rgba(0,0,0,0.06)",
        "card": "0 4px 24px rgba(15,23,42,0.08)",
        "card-hover": "0 16px 48px rgba(15,23,42,0.14)",
      },
    },
  },
  plugins: [],
};
