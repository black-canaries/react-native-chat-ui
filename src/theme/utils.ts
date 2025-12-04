/**
 * Theme Utility Functions
 */

import type { ChatTheme } from './types';
import { lightTheme, darkTheme } from './themes';

/**
 * Merge a custom theme with a base theme
 */
export const mergeTheme = (
  baseTheme: ChatTheme,
  customTheme: Partial<ChatTheme>
): ChatTheme => {
  return {
    colors: { ...baseTheme.colors, ...customTheme.colors },
    spacing: { ...baseTheme.spacing, ...customTheme.spacing },
    borderRadius: { ...baseTheme.borderRadius, ...customTheme.borderRadius },
    typography: {
      ...baseTheme.typography,
      ...customTheme.typography,
      sizes: {
        ...baseTheme.typography.sizes,
        ...customTheme.typography?.sizes,
      },
      weights: {
        ...baseTheme.typography.weights,
        ...customTheme.typography?.weights,
      },
    },
    animation: {
      duration: {
        ...baseTheme.animation.duration,
        ...customTheme.animation?.duration,
      },
    },
  };
};

/**
 * Get theme by mode
 */
export const getThemeByMode = (mode: 'light' | 'dark'): ChatTheme => {
  return mode === 'dark' ? darkTheme : lightTheme;
};
