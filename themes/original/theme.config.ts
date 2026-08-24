import { ThemeConfig } from "../types";

export const originalTheme: ThemeConfig = {
  name: "original",
  displayName: "Original",
  colors: {
    primary: "#0e172b",
    navbar: "#182236",
    card: "#1d2a3f",
    cardNested: "#253249",
    verifiedCard: "#1c293e",
    avatar: "#0c1728",
  },
  borders: {
    navbarTop: "rgba(255, 255, 255, 0.12)",
    navbarBottom: "#30405a",
    card: "#344861",
    linkCard: "#465a74",
    avatar: "#51627c",
    button: "#536983",
    buttonHover: "#7186a3",
    interest: "#9b7915",
  },
  text: {
    primary: "#f7f8fc",
    secondary: "#d9dce7",
    tertiary: "#93a8c6",
    muted: "#a9b5ca",
    linkSecondary: "#91a6c5",
  },
  accent: {
    primary: "#f8a600",
    border: "#ffb31b",
    text: "#ffad00",
    interest: "#ffbd00",
  },
  shadows: {
    card: "0 22px 45px rgba(0, 0, 0, 0.16)",
    avatar: "0 10px 24px rgba(0, 0, 0, 0.4)",
  },
  effects: {
    backdropBlur: "0px",
    cardOpacity: 1,
    navbarOpacity: 1,
  },
};
