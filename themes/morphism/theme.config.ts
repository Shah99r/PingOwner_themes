import { ThemeConfig } from "../types";

export const morphismTheme: ThemeConfig = {
  name: "morphism",
  displayName: "Morphism",
  colors: {
    primary: "#0f0817",
    navbar: "rgba(24, 15, 35, 0.85)",
    card: "rgba(40, 25, 55, 0.6)",
    cardNested: "rgba(55, 35, 70, 0.5)",
    verifiedCard: "rgba(45, 30, 60, 0.55)",
    avatar: "rgba(30, 20, 45, 0.9)",
  },
  borders: {
    navbarTop: "rgba(167, 139, 250, 0.15)",
    navbarBottom: "rgba(167, 139, 250, 0.2)",
    card: "rgba(167, 139, 250, 0.25)",
    linkCard: "rgba(139, 92, 246, 0.3)",
    avatar: "rgba(217, 70, 239, 0.35)",
    button: "rgba(139, 92, 246, 0.35)",
    buttonHover: "rgba(196, 181, 253, 0.5)",
    interest: "rgba(251, 146, 60, 0.5)",
  },
  text: {
    primary: "#faf5ff",
    secondary: "#f3e8ff",
    tertiary: "#e9d5ff",
    muted: "#c4b5fd",
    linkSecondary: "#e9d5ff",
  },
  accent: {
    primary: "#fb923c",
    border: "#fdba74",
    text: "#fb923c",
    interest: "#fb923c",
  },
  shadows: {
    card: "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(139, 92, 246, 0.15)",
    avatar: "0 15px 50px rgba(0, 0, 0, 0.7), 0 0 35px rgba(217, 70, 239, 0.25)",
  },
  effects: {
    backdropBlur: "20px",
    cardOpacity: 0.85,
    navbarOpacity: 0.9,
  },
};
