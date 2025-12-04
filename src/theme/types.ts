/**
 * Theme Type Definitions
 */

import type { TextStyle } from 'react-native';

export type FontWeight = TextStyle['fontWeight'];

export interface ChatTheme {
  colors: {
    primary: string;
    onPrimary: string;
    secondary: string;
    background: string;
    surface: string;
    surfaceVariant: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    disabled: string;
    shadow: string;
    inputBackground: string;
    // Message-specific
    userMessageBg: string;
    userMessageText: string;
    aiMessageBg: string;
    aiMessageText: string;
    systemMessageBg: string;
    systemMessageText: string;
  };
  spacing: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
  borderRadius: Record<'sm' | 'md' | 'lg' | 'full', number>;
  typography: {
    fontFamily: string;
    sizes: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
    weights: Record<'regular' | 'medium' | 'semibold' | 'bold', FontWeight>;
  };
  animation: {
    duration: Record<'fast' | 'normal' | 'slow', number>;
  };
}

export type ThemeMode = 'light' | 'dark';
