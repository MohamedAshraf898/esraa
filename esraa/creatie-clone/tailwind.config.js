/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/js/**/*.js"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
    },
    extend: {
      colors: {
        ink: "#101614",        // near-black text
        night: "#0d1b17",      // dark navy-green section bg
        cream: "#faf8f2",      // page background
        lime: "#d7fb52",       // accent chartreuse
        coral: "#ff6b57",      // accent red/coral dot
        pink: {
          soft: "#ffd7e2",
        },
        butter: {
          soft: "#f3e6a3",
        },
        sky: {
          soft: "#bcdcf5",
        },
        mint: {
          soft: "#c9f2dc",
        },
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      boxShadow: {
        card: "0 20px 45px -18px rgba(16, 22, 20, 0.35)",
        pop: "0 10px 30px -10px rgba(16, 22, 20, 0.25)",
      },
    },
  },
  plugins: [],
}
