export interface ThemeConfig {
  name: string;
  displayName: string;
  colors: {
    primary: string;
    navbar: string;
    card: string;
    cardNested: string;
    verifiedCard: string;
    avatar: string;
  };
  borders: {
    navbarTop: string;
    navbarBottom: string;
    card: string;
    linkCard: string;
    avatar: string;
    button: string;
    buttonHover: string;
    interest: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    muted: string;
    linkSecondary: string;
  };
  accent: {
    primary: string;
    border: string;
    text: string;
    interest: string;
  };
  shadows: {
    card: string;
    avatar: string;
  };
  effects: {
    backdropBlur: string;
    cardOpacity: number;
    navbarOpacity: number;
  };
}
