/**
 * CardContainer Component
 *
 * Wrapper for all card types with consistent styling
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

export type CardVariant = 'default' | 'elevated' | 'outlined';

export interface CardContainerProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
  style?: any;
}

export const CardContainer = memo<CardContainerProps>(
  ({ children, variant = 'default', className, style }) => {
    const { theme } = useTheme();

    const getVariantStyle = () => {
      switch (variant) {
        case 'elevated':
          return {
            backgroundColor: theme.colors.surface,
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
          };
        case 'outlined':
          return {
            backgroundColor: theme.colors.background,
            borderWidth: 1,
            borderColor: theme.colors.border,
          };
        case 'default':
        default:
          return {
            backgroundColor: theme.colors.surface,
          };
      }
    };

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.container,
          {
            borderRadius: theme.borderRadius.lg,
            padding: theme.spacing.md,
          },
          getVariantStyle(),
          style,
        ]}
      >
        {children}
      </View>
    );
  }
);

CardContainer.displayName = 'CardContainer';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
