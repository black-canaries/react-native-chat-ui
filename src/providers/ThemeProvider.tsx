/**
 * Theme Provider Component
 *
 * Provides theme context throughout the chat UI component tree
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import type { ChatTheme, ThemeMode } from '../theme/types';
import { lightTheme, darkTheme } from '../theme/themes';
import { mergeTheme } from '../theme/utils';

interface ThemeContextValue {
  theme: ChatTheme;
  mode: ThemeMode;
  setTheme: (theme: ChatTheme | ((prev: ChatTheme) => ChatTheme)) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps {
  children: ReactNode;
  /** Initial theme mode. Defaults to system preference */
  initialMode?: ThemeMode;
  /** Custom theme to merge with default theme */
  customTheme?: Partial<ChatTheme>;
  /** Whether to follow system color scheme. Defaults to true */
  followSystemTheme?: boolean;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode,
  customTheme,
  followSystemTheme = true,
}) => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(
    initialMode || (systemColorScheme === 'dark' ? 'dark' : 'light')
  );

  // Update mode when system color scheme changes (if followSystemTheme is true)
  useEffect(() => {
    if (followSystemTheme && systemColorScheme && !initialMode) {
      setMode(systemColorScheme === 'dark' ? 'dark' : 'light');
    }
  }, [systemColorScheme, followSystemTheme, initialMode]);

  // Get base theme by mode
  const baseTheme = mode === 'dark' ? darkTheme : lightTheme;

  // Merge with custom theme if provided
  const [theme, setTheme] = useState<ChatTheme>(() =>
    customTheme ? mergeTheme(baseTheme, customTheme) : baseTheme
  );

  // Update theme when mode changes
  useEffect(() => {
    const newBaseTheme = mode === 'dark' ? darkTheme : lightTheme;
    setTheme(customTheme ? mergeTheme(newBaseTheme, customTheme) : newBaseTheme);
  }, [mode, customTheme]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      mode,
      setTheme,
      setMode,
      toggleMode,
    }),
    [theme, mode]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

ThemeProvider.displayName = 'ThemeProvider';

/**
 * Hook to access theme context
 *
 * @throws Error if used outside ThemeProvider
 */
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
