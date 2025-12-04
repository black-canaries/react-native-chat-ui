/**
 * Text Component
 *
 * Styled Text wrapper with theme-aware typography
 */

import React, { forwardRef } from 'react';
import {
  Text as RNText,
  type TextProps as RNTextProps,
  type TextStyle,
} from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

export interface TextProps extends RNTextProps {
  /** NativeWind className */
  className?: string;
  /** Text variant */
  variant?: 'body' | 'caption' | 'heading';
  /** Font weight */
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  /** Text color from theme */
  color?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Font size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Text = forwardRef<RNText, TextProps>(
  (
    {
      children,
      className,
      style,
      variant = 'body',
      weight = 'regular',
      color,
      size,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();

    const getVariantStyle = (): TextStyle => {
      switch (variant) {
        case 'heading':
          return {
            fontSize: theme.typography.sizes.xl,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
          };
        case 'caption':
          return {
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.regular,
            color: theme.colors.textSecondary,
          };
        case 'body':
        default:
          return {
            fontSize: theme.typography.sizes.md,
            fontWeight: theme.typography.weights.regular,
            color: theme.colors.text,
          };
      }
    };

    const themeStyle: TextStyle = {
      ...getVariantStyle(),
      fontFamily: theme.typography.fontFamily,
      ...(weight && { fontWeight: theme.typography.weights[weight] }),
      ...(size && { fontSize: theme.typography.sizes[size] }),
      ...(color && { color: theme.colors[color] }),
    };

    return (
      <RNText
        ref={ref}
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[themeStyle, style]}
        {...props}
      >
        {children}
      </RNText>
    );
  }
);

Text.displayName = 'Text';
