/**
 * Badge Component
 *
 * Small badge for counts and status indicators
 */

import React, { memo } from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { Text } from './Text';

export type BadgeVariant = 'dot' | 'count' | 'neutral' | 'primary' | 'success' | 'error';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  /** Badge count (for count variant) */
  count?: number;
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: BadgeSize;
  /** Badge color from theme */
  color?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Custom color override */
  customColor?: string;
  /** Maximum count to display (shows 99+ if exceeded) */
  maxCount?: number;
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Children (for text badges like neutral, primary, etc.) */
  children?: React.ReactNode;
}

const sizeMap: Record<BadgeSize, { container: number; fontSize: 'xs' | 'sm' }> =
  {
    sm: { container: 16, fontSize: 'xs' },
    md: { container: 20, fontSize: 'sm' },
  };

const dotSizeMap: Record<BadgeSize, number> = {
  sm: 8,
  md: 10,
};

export const Badge = memo<BadgeProps>(
  ({
    count = 0,
    variant = 'count',
    size = 'md',
    color = 'error',
    customColor,
    maxCount = 99,
    className,
    style,
    children,
  }) => {
    const { theme } = useTheme();

    const getVariantColors = () => {
      switch (variant) {
        case 'neutral':
          return {
            bg: theme.colors.surface,
            text: theme.colors.textSecondary,
          };
        case 'primary':
          return {
            bg: theme.colors.primary,
            text: '#FFFFFF',
          };
        case 'success':
          return {
            bg: theme.colors.success,
            text: '#FFFFFF',
          };
        case 'error':
          return {
            bg: theme.colors.error,
            text: '#FFFFFF',
          };
        default:
          return {
            bg: customColor || theme.colors[color],
            text: '#FFFFFF',
          };
      }
    };

    const badgeColor = customColor || theme.colors[color];

    if (variant === 'dot') {
      const dotSize = dotSizeMap[size];
      return (
        <View
          // @ts-ignore - className is supported by NativeWind
          className={className}
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: badgeColor,
            },
            style,
          ]}
          accessibilityLabel="Notification indicator"
        />
      );
    }

    // Text badges (neutral, primary, success, error)
    if (variant !== 'count' && children) {
      const colors = getVariantColors();
      const dimensions = sizeMap[size];

      return (
        <View
          // @ts-ignore - className is supported by NativeWind
          className={className}
          style={[
            styles.textBadge,
            {
              backgroundColor: colors.bg,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: size === 'sm' ? 2 : 4,
              borderRadius: theme.borderRadius.sm,
            },
            style,
          ]}
        >
          <Text
            size={dimensions.fontSize}
            weight="medium"
            style={{ color: colors.text }}
          >
            {children}
          </Text>
        </View>
      );
    }

    // Count variant
    if (count <= 0) {
      return null;
    }

    const dimensions = sizeMap[size];
    const displayCount = count > maxCount ? `${maxCount}+` : count.toString();

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.badge,
          {
            minWidth: dimensions.container,
            height: dimensions.container,
            borderRadius: dimensions.container / 2,
            backgroundColor: badgeColor,
            paddingHorizontal: theme.spacing.xs,
          },
          style,
        ]}
        accessibilityLabel={`${count} notifications`}
      >
        <Text
          size={dimensions.fontSize}
          weight="semibold"
          style={styles.count}
        >
          {displayCount}
        </Text>
      </View>
    );
  }
);

Badge.displayName = 'Badge';

const styles = StyleSheet.create({
  badge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    // Dot styles
  },
  count: {
    color: '#FFFFFF',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  textBadge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
