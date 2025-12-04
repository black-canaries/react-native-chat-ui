/**
 * StreamingIndicator Component
 *
 * Visual indicator that AI is generating a response
 */

import React, { memo, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
} from 'react-native-reanimated';
import { Box } from '../../components/base/Box';
import { Text } from '../../components/base/Text';
import { useTheme } from '../../providers/ThemeProvider';

export interface StreamingIndicatorProps {
  /** Model name to display (e.g., "Claude", "GPT-4") */
  model?: string;
  /** Custom message to display */
  message?: string;
}

/**
 * Single animated dot
 */
const AnimatedDot = memo<{ delay: number }>(({ delay }) => {
  const { theme } = useTheme();
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.3, { duration: 400 })
        ),
        -1, // Infinite
        false
      )
    );
  }, [opacity, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          backgroundColor: theme.colors.textSecondary,
        },
        animatedStyle,
      ]}
    />
  );
});

AnimatedDot.displayName = 'AnimatedDot';

/**
 * StreamingIndicator Component
 *
 * Displays a pulsing dot animation with optional model name
 * to indicate AI is generating a response.
 *
 * @example
 * ```tsx
 * function AIChat() {
 *   const { isStreaming } = useStreamingMessage(subscription);
 *
 *   return (
 *     <>
 *       {messages.map(msg => <Message key={msg.id} {...msg} />)}
 *       {isStreaming && <StreamingIndicator model="Claude" />}
 *     </>
 *   );
 * }
 * ```
 */
export const StreamingIndicator = memo<StreamingIndicatorProps>(
  ({ model, message }) => {
    const displayMessage = message || (model ? `${model} is thinking` : 'Thinking');

    return (
      <Box style={styles.container}>
        <Text size="sm" color="textSecondary">
          {displayMessage}
        </Text>
        <Box style={styles.dotsContainer}>
          <AnimatedDot delay={0} />
          <AnimatedDot delay={133} />
          <AnimatedDot delay={266} />
        </Box>
      </Box>
    );
  }
);

StreamingIndicator.displayName = 'StreamingIndicator';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
