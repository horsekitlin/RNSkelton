/**
 * web (MUI) 與 app (React Native Paper) 共用的 design tokens。
 * 不依賴任何框架，數值取自 @mui/material 9.6.0 createTheme() 預設值；
 * 字級、行高、字距已由 rem / em 換算為無單位數字 (1rem = 16)。
 */
export const colorTokens = {
  light: {
    primary: '#1976d2',
    secondary: '#9c27b0',
    error: '#d32f2f',
    backgroundDefault: '#fff',
    backgroundPaper: '#fff',
    textPrimary: 'rgba(0, 0, 0, 0.87)',
    textSecondary: 'rgba(0, 0, 0, 0.6)',
    textDisabled: 'rgba(0, 0, 0, 0.38)',
  },
  dark: {
    primary: '#90caf9',
    secondary: '#ce93d8',
    error: '#f44336',
    backgroundDefault: '#121212',
    backgroundPaper: '#121212',
    textPrimary: '#fff',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textDisabled: 'rgba(255, 255, 255, 0.5)',
  },
} as const;

export const spacing = (factor: number) => factor * 8;

export const radius = 4;

export const typography = {
  h1: { fontSize: 96, lineHeight: 112, letterSpacing: -1.5, fontWeight: '300' },
  h2: { fontSize: 60, lineHeight: 72, letterSpacing: -0.5, fontWeight: '300' },
  h3: { fontSize: 48, lineHeight: 56, letterSpacing: 0, fontWeight: '400' },
  h4: { fontSize: 34, lineHeight: 42, letterSpacing: 0.25, fontWeight: '400' },
  h5: { fontSize: 24, lineHeight: 32, letterSpacing: 0, fontWeight: '400' },
  h6: { fontSize: 20, lineHeight: 32, letterSpacing: 0.15, fontWeight: '500' },
  subtitle1: { fontSize: 16, lineHeight: 28, letterSpacing: 0.15, fontWeight: '400' },
  subtitle2: { fontSize: 14, lineHeight: 22, letterSpacing: 0.1, fontWeight: '500' },
  body1: { fontSize: 16, lineHeight: 24, letterSpacing: 0.15, fontWeight: '400' },
  body2: { fontSize: 14, lineHeight: 20, letterSpacing: 0.15, fontWeight: '400' },
  button: { fontSize: 14, lineHeight: 24, letterSpacing: 0.4, fontWeight: '500', textTransform: 'uppercase' },
  caption: { fontSize: 12, lineHeight: 20, letterSpacing: 0.4, fontWeight: '400' },
  overline: { fontSize: 12, lineHeight: 32, letterSpacing: 1, fontWeight: '400', textTransform: 'uppercase' },
} as const;
