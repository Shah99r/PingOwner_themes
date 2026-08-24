import { ThemeConfig } from "../types";

export const glassyTheme: ThemeConfig = {
  name: "glassy",
  displayName: "Glassy",
  colors: {
    primary: "#0a0e1a",
    navbar: "rgba(15, 23, 42, 0.7)",
    card: "rgba(30, 41, 59, 0.4)",
    cardNested: "rgba(51, 65, 85, 0.35)",
    verifiedCard: "rgba(30, 41, 59, 0.35)",
    avatar: "rgba(15, 23, 42, 0.8)",
  },
  borders: {
    navbarTop: "rgba(148, 163, 184, 0.1)",
    navbarBottom: "rgba(148, 163, 184, 0.15)",
    card: "rgba(148, 163, 184, 0.2)",
    linkCard: "rgba(148, 163, 184, 0.25)",
    avatar: "rgba(148, 163, 184, 0.3)",
    button: "rgba(148, 163, 184, 0.3)",
    buttonHover: "rgba(203, 213, 225, 0.4)",
    interest: "rgba(251, 191, 36, 0.4)",
  },
  text: {
    primary: "#f8fafc",
    secondary: "#e2e8f0",
    tertiary: "#cbd5e1",
    muted: "#94a3b8",
    linkSecondary: "#cbd5e1",
  },
  accent: {
    primary: "#fbbf24",
    border: "#fcd34d",
    text: "#fbbf24",
    interest: "#fbbf24",
  },
  shadows: {
    card: "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.1)",
    avatar: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(251, 191, 36, 0.15)",
  },
  effects: {
    backdropBlur: "16px",
    cardOpacity: 0.9,
    navbarOpacity: 0.8,
  },
};
