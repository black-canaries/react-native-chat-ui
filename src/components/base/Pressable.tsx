/**
 * Pressable Component
 *
 * Enhanced Pressable with haptic feedback and animations
 */

import React, { forwardRef, useCallback } from 'react';
import {
  Pressable as RNPressable,
  type PressableProps as RNPressableProps,
  StyleSheet,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

const AnimatedPressable = Animated.createAnimatedComponent(RNPressable);

export type PressAnimationType = 'scale' | 'opacity' | 'both' | 'none';

export interface PressableProps extends RNPressableProps {
  /** NativeWind className */
  className?: string;
  /** Enable haptic feedback on press (iOS only) */
  haptic?: boolean;
  /** Animation type on press */
  animation?: PressAnimationType;
  /** Whether the button is in a loading state */
  loading?: boolean;
  /** Scale amount when pressed (0-1) */
  scaleAmount?: number;
  /** Opacity when pressed (0-1) */
  opacityAmount?: number;
}

export const Pressable = forwardRef<
  React.ElementRef<typeof RNPressable>,
  PressableProps
>(
  (
    {
      children,
      className,
      style,
      disabled,
      loading = false,
      haptic = false,
      animation = 'opacity',
      scaleAmount = 0.95,
      opacityAmount = 0.6,
      onPressIn,
      onPressOut,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();
    const isPressed = useSharedValue(false);

    const triggerHaptic = useCallback(() => {
      if (Platform.OS === 'ios' && haptic) {
        // Note: For production, you'd import from expo-haptics or react-native-haptic-feedback
        // For now, this is a placeholder
        try {
          // Dynamically import haptics if available
          // require('expo-haptics').impactAsync(require('expo-haptics').ImpactFeedbackStyle.Light);
        } catch (error) {
          // Haptics not available
        }
      }
    }, [haptic]);

    const handlePressIn = useCallback(
      (event: any) => {
        isPressed.value = true;
        triggerHaptic();
        onPressIn?.(event);
      },
      [onPressIn, triggerHaptic]
    );

    const handlePressOut = useCallback(
      (event: any) => {
        isPressed.value = false;
        onPressOut?.(event);
      },
      [onPressOut]
    );

    const animatedStyle = useAnimatedStyle(() => {
      if (animation === 'none') {
        return {};
      }

      const scale =
        animation === 'scale' || animation === 'both'
          ? withTiming(isPressed.value ? scaleAmount : 1, {
              duration: theme.animation.duration.fast,
            })
          : 1;

      const opacity =
        animation === 'opacity' || animation === 'both'
          ? withTiming(isPressed.value ? opacityAmount : 1, {
              duration: theme.animation.duration.fast,
            })
          : 1;

      return {
        transform: [{ scale }],
        opacity,
      };
    });

    const isDisabled = disabled || loading;

    return (
      <AnimatedPressable
        ref={ref as any}
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[animatedStyle, isDisabled && styles.disabled, style]}
        disabled={isDisabled}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        {...props}
      >
        {children}
      </AnimatedPressable>
    );
  }
);

Pressable.displayName = 'Pressable';

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
