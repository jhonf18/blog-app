/** @type {import('tailwindcss').Config} */

import colors from "tailwindcss/colors";
import { THEME } from "./utils/config/theme";

// TODO: Fix de fonts, use different fonts for different styles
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
      // Grays with a bit of blue, to match the main color
      gray: colors.slate,
      green: colors.green,
      red: colors.red,
      yellow: colors.yellow,
      blue: colors.blue,
    },
    extend: {
      colors: THEME,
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
      maxHeight: {
        "1rem": "calc(100vh - 1rem)",
        "4rem": "calc(100vh - 4rem)",
      },
      width: {
        "full-1rem": "calc(100% - 1rem)",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
