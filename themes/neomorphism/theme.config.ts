import { ThemeConfig } from "../types";

export const neomorphismTheme: ThemeConfig = {
  name: "neomorphism",
  displayName: "Neomorphism",
  colors: {
    primary: "#e4e7ec",
    navbar: "#e4e7ec",
    card: "#e4e7ec",
    cardNested: "#e4e7ec",
    verifiedCard: "#e4e7ec",
    avatar: "#e4e7ec",
  },
  borders: {
    navbarTop: "transparent",
    navbarBottom: "transparent",
    card: "transparent",
    linkCard: "transparent",
    avatar: "transparent",
    button: "transparent",
    buttonHover: "transparent",
    interest: "transparent",
  },
  text: {
    primary: "#2d3748",
    secondary: "#4a5568",
    tertiary: "#718096",
    muted: "#a0aec0",
    linkSecondary: "#718096",
  },
  accent: {
    primary: "#ed8936",
    border: "#ed8936",
    text: "#dd6b20",
    interest: "#dd6b20",
  },
  shadows: {
    card: "12px 12px 24px rgba(163, 177, 198, 0.6), -12px -12px 24px rgba(255, 255, 255, 0.8)",
    avatar: "8px 8px 16px rgba(163, 177, 198, 0.5), -8px -8px 16px rgba(255, 255, 255, 0.7)",
  },
  effects: {
    backdropBlur: "0px",
    cardOpacity: 1,
    navbarOpacity: 1,
  },
};
