/**
 * StreamingMessage Component
 *
 * Displays a message being streamed from AI with animated cursor
 */

import React, { memo, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { Box } from '../../components/base/Box';
import { Text } from '../../components/base/Text';
import { Icon } from '../../components/base/Icon';
import { Pressable } from '../../components/base/Pressable';
import { MarkdownMessage } from '../../components/messages/MarkdownMessage';
import { useTheme } from '../../providers/ThemeProvider';

export interface StreamingMessageProps {
  /** Current content being streamed */
  content: string;
  /** Whether streaming is complete */
  isComplete: boolean;
  /** Error that occurred during streaming */
  error?: {
    message: string;
    code?: string;
  };
  /** Retry callback for errors */
  onRetry?: () => void;
  /** Link press handler */
  onLinkPress?: (url: string) => void;
  /** Code copy handler */
  onCodeCopy?: (code: string) => void;
}

/**
 * Animated cursor component
 */
const StreamingCursor = memo(() => {
  const { theme } = useTheme();
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 500 }),
        withTiming(1, { duration: 500 })
      ),
      -1, // Infinite
      false
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.cursor,
        {
          backgroundColor: theme.colors.primary,
        },
        animatedStyle,
      ]}
    />
  );
});

StreamingCursor.displayName = 'StreamingCursor';

/**
 * StreamingMessage Component
 *
 * Displays a message being streamed with smooth text appearance
 * and animated cursor at the end.
 *
 * @example
 * ```tsx
 * function AIChat() {
 *   const { content, isStreaming, error } = useStreamingMessage(subscription);
 *
 *   return (
 *     <StreamingMessage
 *       content={content}
 *       isComplete={!isStreaming}
 *       error={error}
 *       onRetry={() => retryGeneration()}
 *     />
 *   );
 * }
 * ```
 */
export const StreamingMessage = memo<StreamingMessageProps>(
  ({ content, isComplete, error, onRetry, onLinkPress, onCodeCopy }) => {
    const showCursor = !isComplete && !error;

    return (
      <Box style={styles.container}>
        {/* Message content */}
        {content ? (
          <Box style={styles.contentContainer}>
            <MarkdownMessage
              content={content}
              textColor="aiMessageText"
              onLinkPress={onLinkPress}
              onCodeCopy={onCodeCopy}
            />
            {showCursor && <StreamingCursor />}
          </Box>
        ) : (
          showCursor && (
            <Box style={styles.cursorOnly}>
              <StreamingCursor />
            </Box>
          )
        )}

        {/* Error state */}
        {error && (
          <Box style={styles.errorContainer}>
            <Box style={styles.errorContent}>
              <Icon name="alert-circle" size="sm" color="error" />
              <Box style={styles.errorText}>
                <Text size="sm" color="error" weight="medium">
                  Stream Error
                </Text>
                <Text size="xs" color="error">
                  {error.message}
                </Text>
                {error.code && (
                  <Text size="xs" color="textSecondary" style={styles.errorCode}>
                    Code: {error.code}
                  </Text>
                )}
              </Box>
            </Box>
            {onRetry && (
              <Pressable
                onPress={onRetry}
                style={styles.retryButton}
                accessibilityLabel="Retry stream"
                accessibilityHint="Retry generating the AI response"
              >
                <Icon name="refresh" size="sm" color="primary" />
                <Text size="sm" color="primary" weight="medium">
                  Retry
                </Text>
              </Pressable>
            )}
          </Box>
        )}
      </Box>
    );
  }
);

StreamingMessage.displayName = 'StreamingMessage';

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  cursorOnly: {
    paddingVertical: 4,
  },
  cursor: {
    width: 2,
    height: 16,
    marginLeft: 2,
    borderRadius: 1,
  },
  errorContainer: {
    gap: 8,
  },
  errorContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  errorText: {
    flex: 1,
    gap: 2,
  },
  errorCode: {
    fontFamily: 'monospace',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
