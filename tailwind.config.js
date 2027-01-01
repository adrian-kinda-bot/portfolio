// Used only by ./build-css.sh to generate tailwind.css. Same theme the page used with the Tailwind CDN.
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        primary: "#f9004d",
        dark: "#101010",
        gray: "#191919",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
};
