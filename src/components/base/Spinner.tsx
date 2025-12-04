/**
 * Spinner Component
 *
 * Loading spinner with smooth rotation animation using Reanimated
 */

import React, { useEffect, memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps {
  /** Spinner size */
  size?: SpinnerSize | number;
  /** Spinner color from theme */
  color?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Custom color override */
  customColor?: string;
  /** NativeWind className */
  className?: string;
}

const sizeMap: Record<SpinnerSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
};

export const Spinner = memo<SpinnerProps>(
  ({ size = 'md', color = 'primary', customColor, className }) => {
    const { theme } = useTheme();
    const rotation = useSharedValue(0);

    const spinnerSize = typeof size === 'number' ? size : sizeMap[size];
    const spinnerColor = customColor || theme.colors[color];

    useEffect(() => {
      rotation.value = withRepeat(
        withTiming(360, {
          duration: 1000,
          easing: Easing.linear,
        }),
        -1,
        false
      );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ rotate: `${rotation.value}deg` }],
      };
    });

    return (
      <Animated.View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.spinner,
          {
            width: spinnerSize,
            height: spinnerSize,
            borderWidth: Math.max(2, spinnerSize / 8),
            borderTopColor: spinnerColor,
            borderRightColor: 'transparent',
            borderBottomColor: 'transparent',
            borderLeftColor: 'transparent',
            borderRadius: spinnerSize / 2,
          },
          animatedStyle,
        ]}
        accessibilityLabel="Loading"
        // @ts-ignore - progressbar is supported
        accessibilityRole="progressbar"
      />
    );
  }
);

Spinner.displayName = 'Spinner';

const styles = StyleSheet.create({
  spinner: {
    borderStyle: 'solid',
  },
});
