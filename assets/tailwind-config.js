// Shared Tailwind settings for every page. Colours come from assets/theme.css.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const twConfig = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        page: v("page"), card: v("card"), soft: v("soft"), chrome: v("chrome"),
        ink: v("ink"), body: v("body"), muted: v("muted"),
        line: v("line"), "line-strong": v("line-strong"),
        accent: v("accent"), primary: v("primary"), ribbon: v("ribbon"),
      },
      fontFamily: {
        sans: ["Hanken Grotesk", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        script: ["Caveat", "cursive"],
      },
      animation: { marquee: "marquee 26s linear infinite" },
      keyframes: { marquee: { "0%": { transform: "translateX(0%)" }, "100%": { transform: "translateX(-50%)" } } },
    },
  },
};
if (typeof module !== "undefined") module.exports = twConfig;
else window.tailwind.config = twConfig;
