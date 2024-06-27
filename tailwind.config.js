/** @type {import('tailwindcss').Config} */

import colors from "tailwindcss/colors";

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
      gray: colors.gray,
      green: colors.green,
      red: colors.red,
      yellow: colors.yellow,
      blue: colors.blue,
    },
    extend: {
      colors: {
        primary: {
          light: "#4f5559",
          DEFAULT: "#393e41",
          dark: "#2c3032",
        },
        secondary: {
          light: "#fe634b",
          DEFAULT: "#e94f37",
          dark: "#d43e26",
        },
        tertiary: {
          light: "#f5f6ec",
          DEFAULT: "#f6f7eb",
          dark: "#d9d9d5",
        },
      },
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
