/**
 * SafeAreaWrapper Component
 *
 * Safe area handling for chat screens
 */

import React, { type ReactNode } from 'react';
import {
  SafeAreaView,
  type ViewStyle,
  StyleSheet,
  Platform,
} from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

export type SafeAreaEdge = 'top' | 'bottom' | 'left' | 'right';

export interface SafeAreaWrapperProps {
  children: ReactNode;
  /** Which edges to apply safe area padding to */
  edges?: SafeAreaEdge[];
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Background color from theme */
  backgroundColor?: keyof ReturnType<typeof useTheme>['theme']['colors'];
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({
  children,
  edges = ['top', 'bottom'],
  className,
  style,
  backgroundColor = 'background',
}) => {
  const { theme } = useTheme();

  // On Android, we typically don't need SafeAreaView
  if (Platform.OS === 'android') {
    return (
      <SafeAreaView
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.container,
          { backgroundColor: theme.colors[backgroundColor] },
          style,
        ]}
      >
        {children}
      </SafeAreaView>
    );
  }

  // On iOS, apply safe area based on edges prop
  const edgeStyles: ViewStyle = {
    ...(edges.includes('top') && { paddingTop: 0 }),
    ...(edges.includes('bottom') && { paddingBottom: 0 }),
    ...(edges.includes('left') && { paddingLeft: 0 }),
    ...(edges.includes('right') && { paddingRight: 0 }),
  };

  return (
    <SafeAreaView
      // @ts-ignore - className is supported by NativeWind
      className={className}
      style={[
        styles.container,
        { backgroundColor: theme.colors[backgroundColor] },
        edgeStyles,
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
};

SafeAreaWrapper.displayName = 'SafeAreaWrapper';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
