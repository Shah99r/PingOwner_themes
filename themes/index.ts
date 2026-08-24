import { originalTheme } from "./original/theme.config";
import { glassyTheme } from "./glassy/theme.config";
import { morphismTheme } from "./morphism/theme.config";
import { neomorphismTheme } from "./neomorphism/theme.config";
import { ThemeConfig } from "./types";

export const themes: Record<string, ThemeConfig> = {
  original: originalTheme,
  glassy: glassyTheme,
  morphism: morphismTheme,
  neomorphism: neomorphismTheme,
};

export type { ThemeConfig };
export { originalTheme, glassyTheme, morphismTheme, neomorphismTheme };
