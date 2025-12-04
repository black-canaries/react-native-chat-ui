/**
 * Icon Component
 *
 * Simple icon wrapper component
 * Note: In production, integrate with @expo/vector-icons or react-native-svg
 */

import React, { memo } from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps {
  /** Icon name - in production, this would map to your icon library */
  name: string;
  /** Icon size */
  size?: IconSize | number;
  /** Icon color from theme */
  color?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Custom color override */
  customColor?: string;
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

/**
 * Icon Component
 *
 * This is a placeholder implementation. In production, you would integrate
 * with a real icon library like:
 * - @expo/vector-icons
 * - react-native-vector-icons
 * - Custom SVG icons with react-native-svg
 *
 * Example with @expo/vector-icons:
 * ```
 * import { Ionicons } from '@expo/vector-icons';
 * return <Ionicons name={name} size={iconSize} color={iconColor} />;
 * ```
 */
export const Icon = memo<IconProps>(
  ({ name, size = 'md', color, customColor, className, style, accessibilityLabel }) => {
    const { theme } = useTheme();

    const iconSize = typeof size === 'number' ? size : sizeMap[size];
    const iconColor = customColor || (color ? theme.colors[color] : theme.colors.text);

    // Placeholder: In production, render actual icon here
    // For now, render a simple circle as a placeholder
    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.placeholder,
          {
            width: iconSize,
            height: iconSize,
            borderRadius: iconSize / 2,
            backgroundColor: iconColor,
          },
          style,
        ]}
        accessibilityLabel={accessibilityLabel || name}
        accessibilityRole="image"
      />
    );
  }
);

Icon.displayName = 'Icon';

const styles = StyleSheet.create({
  placeholder: {
    opacity: 0.3,
  },
});
