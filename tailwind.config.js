/** @type {import('tailwindcss').Config} */

import colors from "tailwindcss/colors";

const FONTS = [
  "Montserrat",
  "ui-sans-serif",
  "system-ui",
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Roboto",
  "Helvetica Neue",
  "Arial",
  "Noto Sans",
  "sans-serif",
  "Apple Color Emoji",
  "Segoe UI Emoji",
  "Segoe UI Symbol",
  "Noto Color Emoji",
];

module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    colors: {
      current: "currentColor",
      black: colors.black,
      white: colors.white,
      gray: colors.gray,
      green: colors.green,
      red: colors.red,
      yellow: colors.yellow,
      blue: colors.blue,
    },
    extend: {
      fontFamily: {
        sans: FONTS,
        serif: FONTS,
        mono: FONTS,
        display: FONTS,
        body: FONTS,
      },
      minHeight: {
        "full-4rem": "calc(100vh - 4rem)",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
