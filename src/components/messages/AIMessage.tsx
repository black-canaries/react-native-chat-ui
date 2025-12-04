/**
 * AIMessage Component
 *
 * AI response with streaming support and tool call indicators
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
import type { AIMessage as AIMessageType } from '../../types/message';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { Icon } from '../base/Icon';
import { Pressable } from '../base/Pressable';
import { MarkdownMessage } from './MarkdownMessage';
import { messageStyles } from './styles';

export interface AIMessageProps {
  /** AI message data */
  message: AIMessageType;
  /** Whether message is currently streaming */
  isStreaming?: boolean;
  /** Regenerate button callback */
  onRegenerate?: () => void;
  /** Link press handler */
  onLinkPress?: (url: string) => void;
  /** Code copy handler */
  onCodeCopy?: (code: string) => void;
}

/**
 * Streaming cursor animation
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
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        messageStyles.streamingCursor,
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
 * Tool call indicator
 */
const ToolCallIndicator = memo<{ toolName: string }>(({ toolName }) => {
  return (
    <Box style={messageStyles.toolCallIndicator}>
      <Icon name="construct" size="sm" color="textSecondary" />
      <Text size="xs" color="textSecondary">
        Using {toolName}
      </Text>
    </Box>
  );
});

ToolCallIndicator.displayName = 'ToolCallIndicator';

export const AIMessage = memo<AIMessageProps>(
  ({
    message,
    isStreaming = false,
    onRegenerate,
    onLinkPress,
    onCodeCopy,
  }) => {
    const hasToolCalls = message.toolCalls && message.toolCalls.length > 0;
    const showStreamingIndicator =
      isStreaming || message.streamState === 'streaming';

    return (
      <Box style={messageStyles.aiMessageContainer}>
        {/* Tool call indicators */}
        {hasToolCalls && (
          <Box style={styles.toolCallsContainer}>
            {message.toolCalls!.map((toolCall, index) => (
              <ToolCallIndicator
                key={`${toolCall.id}-${index}`}
                toolName={toolCall.name}
              />
            ))}
          </Box>
        )}

        {/* Message content */}
        <Box style={styles.contentContainer}>
          {message.content ? (
            <Box style={styles.textWithCursor}>
              <MarkdownMessage
                content={message.content}
                textColor="aiMessageText"
                onLinkPress={onLinkPress}
                onCodeCopy={onCodeCopy}
              />
              {showStreamingIndicator && <StreamingCursor />}
            </Box>
          ) : (
            showStreamingIndicator && (
              <Box style={styles.cursorOnly}>
                <StreamingCursor />
              </Box>
            )
          )}
        </Box>

        {/* Regenerate button (only show when complete) */}
        {onRegenerate && message.streamState === 'complete' && (
          <Pressable
            onPress={onRegenerate}
            style={styles.regenerateButton}
            accessibilityLabel="Regenerate response"
            accessibilityHint="Generates a new AI response"
          >
            <Icon name="refresh" size="sm" color="textSecondary" />
            <Text size="xs" color="textSecondary">
              Regenerate
            </Text>
          </Pressable>
        )}

        {/* Error state */}
        {message.streamState === 'error' && (
          <Box style={styles.errorContainer}>
            <Icon name="alert-circle" size="sm" color="error" />
            <Text size="xs" color="error">
              Failed to generate response
            </Text>
          </Box>
        )}

        {/* Model info (optional) */}
        {message.model && (
          <Text size="xs" color="textSecondary" style={styles.modelInfo}>
            {message.model}
          </Text>
        )}
      </Box>
    );
  }
);

AIMessage.displayName = 'AIMessage';

const styles = StyleSheet.create({
  toolCallsContainer: {
    gap: 4,
  },
  contentContainer: {
    flex: 1,
  },
  textWithCursor: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  cursorOnly: {
    paddingVertical: 4,
  },
  regenerateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  modelInfo: {
    marginTop: 4,
    fontStyle: 'italic',
  },
});
