/**
 * Keyboard Provider Component
 *
 * Provides keyboard state context using react-native-keyboard-controller
 */

import React, {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import {
  useReanimatedKeyboardAnimation,
  KeyboardProvider as RNKeyboardProvider,
} from 'react-native-keyboard-controller';

interface KeyboardContextValue {
  /** Animated keyboard height value */
  height: Readonly<{
    value: number;
  }>;
  /** Animated keyboard progress (0-1) */
  progress: Readonly<{
    value: number;
  }>;
  /** Whether keyboard is currently visible */
  isVisible: boolean;
}

const KeyboardContext = createContext<KeyboardContextValue | undefined>(
  undefined
);

export interface KeyboardProviderProps {
  children: ReactNode;
}

/**
 * Internal provider that uses the keyboard controller hooks
 * Must be wrapped by RNKeyboardProvider
 */
const KeyboardProviderInner: React.FC<KeyboardProviderProps> = ({
  children,
}) => {
  const { height, progress } = useReanimatedKeyboardAnimation();

  // Track visibility based on height
  const isVisible = height.value > 0;

  const value = useMemo<KeyboardContextValue>(
    () => ({
      height,
      progress,
      isVisible,
    }),
    [height, progress, isVisible]
  );

  return (
    <KeyboardContext.Provider value={value}>
      {children}
    </KeyboardContext.Provider>
  );
};

/**
 * Keyboard Provider
 *
 * Wraps children with both the react-native-keyboard-controller provider
 * and our custom context for easy access to keyboard state
 */
export const KeyboardProvider: React.FC<KeyboardProviderProps> = ({
  children,
}) => {
  return (
    <RNKeyboardProvider>
      <KeyboardProviderInner>{children}</KeyboardProviderInner>
    </RNKeyboardProvider>
  );
};

KeyboardProvider.displayName = 'KeyboardProvider';

/**
 * Hook to access keyboard context
 *
 * @returns Keyboard state including height, progress, and visibility
 * @throws Error if used outside KeyboardProvider
 */
export const useKeyboard = (): KeyboardContextValue => {
  const context = useContext(KeyboardContext);
  if (!context) {
    throw new Error('useKeyboard must be used within a KeyboardProvider');
  }
  return context;
};
