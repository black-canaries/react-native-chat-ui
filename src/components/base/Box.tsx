/**
 * Box Component
 *
 * Styled View wrapper with theme-aware styling
 */

import React, { forwardRef } from 'react';
import { View, type ViewProps, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export interface BoxProps extends ViewProps {
  /** NativeWind className */
  className?: string;
  /** Padding shortcut using theme spacing */
  p?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Horizontal padding shortcut */
  px?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Vertical padding shortcut */
  py?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Margin shortcut using theme spacing */
  m?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Horizontal margin shortcut */
  mx?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Vertical margin shortcut */
  my?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Border radius shortcut */
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  /** Background color from theme */
  bg?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Whether to use Reanimated for animations */
  animated?: boolean;
}

export const Box = forwardRef<View, BoxProps>(
  (
    {
      children,
      className,
      style,
      p,
      px,
      py,
      m,
      mx,
      my,
      rounded,
      bg,
      animated = false,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();

    const themeStyle: ViewStyle = {
      ...(p && { padding: theme.spacing[p] }),
      ...(px && {
        paddingHorizontal: theme.spacing[px],
      }),
      ...(py && {
        paddingVertical: theme.spacing[py],
      }),
      ...(m && { margin: theme.spacing[m] }),
      ...(mx && {
        marginHorizontal: theme.spacing[mx],
      }),
      ...(my && {
        marginVertical: theme.spacing[my],
      }),
      ...(rounded && { borderRadius: theme.borderRadius[rounded] }),
      ...(bg && { backgroundColor: theme.colors[bg] }),
    };

    const Component = animated ? Animated.View : View;

    return (
      <Component
        ref={ref as any}
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[themeStyle, style]}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Box.displayName = 'Box';
