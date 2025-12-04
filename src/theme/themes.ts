/**
 * Default Theme Configurations
 */

import type { ChatTheme } from './types';

export const lightTheme: ChatTheme = {
  colors: {
    primary: '#007AFF',
    onPrimary: '#FFFFFF',
    secondary: '#5856D6',
    background: '#FFFFFF',
    surface: '#F2F2F7',
    surfaceVariant: '#E5E5EA',
    text: '#000000',
    textSecondary: '#6B6B6B',
    border: '#E5E5EA',
    error: '#FF3B30',
    success: '#34C759',
    disabled: '#C7C7CC',
    shadow: '#000000',
    inputBackground: '#FFFFFF',
    // Message-specific
    userMessageBg: '#007AFF',
    userMessageText: '#FFFFFF',
    aiMessageBg: '#F2F2F7',
    aiMessageText: '#000000',
    systemMessageBg: '#E5E5EA',
    systemMessageText: '#6B6B6B',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },
  typography: {
    fontFamily: 'System',
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  animation: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 350,
    },
  },
};

export const darkTheme: ChatTheme = {
  colors: {
    primary: '#0A84FF',
    onPrimary: '#FFFFFF',
    secondary: '#5E5CE6',
    background: '#000000',
    surface: '#1C1C1E',
    surfaceVariant: '#2C2C2E',
    text: '#FFFFFF',
    textSecondary: '#AEAEB2',
    border: '#38383A',
    error: '#FF453A',
    success: '#32D74B',
    disabled: '#636366',
    shadow: '#000000',
    inputBackground: '#2C2C2E',
    // Message-specific
    userMessageBg: '#0A84FF',
    userMessageText: '#FFFFFF',
    aiMessageBg: '#1C1C1E',
    aiMessageText: '#FFFFFF',
    systemMessageBg: '#2C2C2E',
    systemMessageText: '#AEAEB2',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },
  typography: {
    fontFamily: 'System',
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  animation: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 350,
    },
  },
};
