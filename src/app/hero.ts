import { heroui } from "@heroui/react";
export default heroui({
  themes: {
    light: {
      extend: "light",
      colors: {
        background: "#ffffff",
        foreground: "#111111",
        primary: {
          50: "#e2fbf0",
          100: "#c2ebd8",
          200: "#9fddbd",
          300: "#7ccfa1",
          400: "#58c184",
          500: "#3ea771",
          600: "#2e825d",
          700: "#1f5d46",
          800: "#0f392c",
          900: "#00150d",
          DEFAULT: "#48bb78",
          foreground: "#ffffff",
        },
        focus: "#48bb78",
      },
      layout: {
        disabledOpacity: "0.3",
        radius: {
          small: "4px",
          medium: "6px",
          large: "8px",
        },
        borderWidth: {
          small: "1px",
          medium: "2px",
          large: "3px",
        },
      },
    },
    dark: {
      extend: "dark",
      colors: {
        background: "#111111",
        foreground: "#ffffff",
        primary: {
          50: "#e2fbea",
          100: "#c2ebd0",
          200: "#9fddb5",
          300: "#7ccf9c",
          400: "#58c184",
          500: "#3ea763",
          600: "#2e8246",
          700: "#1f5d2e",
          800: "#0f3916",
          900: "#011500",
          DEFAULT: "#48bb78",
          foreground: "#ffffff",
        },
        focus: "#48bb78",
      },
      layout: {
        disabledOpacity: "0.3",
        radius: {
          small: "4px",
          medium: "6px",
          large: "8px",
        },
        borderWidth: {
          small: "1px",
          medium: "2px",
          large: "3px",
        },
      },
    },
  },
});
