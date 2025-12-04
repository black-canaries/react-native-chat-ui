/**
 * TypingIndicator Component
 *
 * Animated typing indicator with dots or text variant
 */

import React, { memo, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { messageStyles } from './styles';

export interface TypingIndicatorProps {
  /** Users who are typing */
  users?: Array<{ id: string; name: string }>;
  /** Indicator variant */
  variant?: 'dots' | 'text';
  /** Text color */
  textColor?: keyof ReturnType<typeof useTheme>['theme']['colors'];
}

/**
 * Animated dot component
 */
const AnimatedDot = memo<{ delay: number; color: string }>(
  ({ delay, color }) => {
    const translateY = useSharedValue(0);

    useEffect(() => {
      translateY.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(-6, { duration: 400 }),
            withTiming(0, { duration: 400 })
          ),
          -1, // Infinite
          false
        )
      );
    }, [delay]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: translateY.value }],
    }));

    return (
      <Animated.View
        style={[
          messageStyles.typingDot,
          { backgroundColor: color },
          animatedStyle,
        ]}
      />
    );
  }
);

AnimatedDot.displayName = 'AnimatedDot';

/**
 * Animated ellipsis for text variant
 */
const AnimatedEllipsis = memo(() => {
  const opacity1 = useSharedValue(0);
  const opacity2 = useSharedValue(0);
  const opacity3 = useSharedValue(0);

  useEffect(() => {
    const duration = 400;

    opacity1.value = withRepeat(
      withSequence(
        withTiming(1, { duration }),
        withTiming(1, { duration: duration * 2 }),
        withTiming(0, { duration: 0 })
      ),
      -1,
      false
    );

    opacity2.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 0 }),
        withDelay(
          duration,
          withSequence(
            withTiming(1, { duration }),
            withTiming(1, { duration }),
            withTiming(0, { duration: 0 })
          )
        )
      ),
      -1,
      false
    );

    opacity3.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 0 }),
        withDelay(
          duration * 2,
          withSequence(
            withTiming(1, { duration }),
            withTiming(0, { duration: 0 })
          )
        )
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle1 = useAnimatedStyle(() => ({
    opacity: opacity1.value,
  }));

  const animatedStyle2 = useAnimatedStyle(() => ({
    opacity: opacity2.value,
  }));

  const animatedStyle3 = useAnimatedStyle(() => ({
    opacity: opacity3.value,
  }));

  return (
    <>
      <Animated.Text style={animatedStyle1}>.</Animated.Text>
      <Animated.Text style={animatedStyle2}>.</Animated.Text>
      <Animated.Text style={animatedStyle3}>.</Animated.Text>
    </>
  );
});

AnimatedEllipsis.displayName = 'AnimatedEllipsis';

export const TypingIndicator = memo<TypingIndicatorProps>(
  ({ users = [], variant = 'dots', textColor = 'textSecondary' }) => {
    const { theme } = useTheme();

    if (users.length === 0) {
      return null;
    }

    const dotColor = theme.colors[textColor];

    // Format typing text
    const getTypingText = (): string => {
      if (users.length === 1) {
        return `${users[0].name} is typing`;
      } else if (users.length === 2) {
        return `${users[0].name} and ${users[1].name} are typing`;
      } else {
        return `${users[0].name} and ${users.length - 1} others are typing`;
      }
    };

    if (variant === 'text') {
      return (
        <Box style={styles.textContainer}>
          <Text size="sm" color={textColor}>
            {getTypingText()}
            <AnimatedEllipsis />
          </Text>
        </Box>
      );
    }

    // Dots variant
    return (
      <Box
        style={[
          styles.dotsContainer,
          { backgroundColor: theme.colors.surface },
        ]}
        accessibilityLabel={getTypingText()}
        accessibilityLiveRegion="polite"
      >
        <Box style={messageStyles.typingDots}>
          <AnimatedDot delay={0} color={dotColor} />
          <AnimatedDot delay={150} color={dotColor} />
          <AnimatedDot delay={300} color={dotColor} />
        </Box>
      </Box>
    );
  }
);

TypingIndicator.displayName = 'TypingIndicator';

const styles = StyleSheet.create({
  dotsContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginVertical: 4,
  },
  textContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
});
