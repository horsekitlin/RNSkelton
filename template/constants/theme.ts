import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
import { MD2DarkTheme, MD2LightTheme, type MD2Theme } from 'react-native-paper';

import { colorTokens, radius } from './tokens';

type ColorTokens = (typeof colorTokens)[keyof typeof colorTokens];

function createPaperTheme(baseTheme: MD2Theme, tokens: ColorTokens): MD2Theme {
  return {
    ...baseTheme,
    roundness: radius,
    colors: {
      ...baseTheme.colors,
      primary: tokens.primary,
      accent: tokens.secondary,
      error: tokens.error,
      background: tokens.backgroundDefault,
      surface: tokens.backgroundPaper,
      text: tokens.textPrimary,
      onSurface: tokens.textPrimary,
      placeholder: tokens.textSecondary,
      disabled: tokens.textDisabled,
    },
  };
}

export const paperThemes = {
  light: createPaperTheme(MD2LightTheme, colorTokens.light),
  dark: createPaperTheme(MD2DarkTheme, colorTokens.dark),
};

function createNavigationTheme(baseTheme: Theme, tokens: ColorTokens): Theme {
  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: tokens.primary,
      background: tokens.backgroundDefault,
      card: tokens.backgroundPaper,
      text: tokens.textPrimary,
      notification: tokens.error,
    },
  };
}

export const navigationThemes = {
  light: createNavigationTheme(DefaultTheme, colorTokens.light),
  dark: createNavigationTheme(DarkTheme, colorTokens.dark),
};
