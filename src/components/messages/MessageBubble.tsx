/**
 * MessageBubble Component
 *
 * Container for all message types with swipe actions and context menu
 */

import React, { memo, useCallback } from 'react';
import { Alert } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type { Message } from '../../types/message';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Avatar } from '../base/Avatar';
import { Pressable } from '../base/Pressable';
import { MessageStatus } from './MessageStatus';
import { TextMessage } from './TextMessage';
import { AIMessage } from './AIMessage';
import { SystemMessage } from './SystemMessage';
import { ImageMessage } from './ImageMessage';
import { messageStyles } from './styles';

export interface MessageBubbleProps {
  /** Message data */
  message: Message;
  /** Whether this message is from the current user */
  isOwn?: boolean;
  /** Whether to show avatar */
  showAvatar?: boolean;
  /** Whether to show timestamp */
  showTimestamp?: boolean;
  /** Reply action callback */
  onReply?: (message: Message) => void;
  /** Delete action callback */
  onDelete?: (message: Message) => void;
  /** Long press callback (for context menu) */
  onLongPress?: (message: Message) => void;
  /** Link press handler */
  onLinkPress?: (url: string) => void;
  /** Code copy handler */
  onCodeCopy?: (code: string) => void;
  /** Regenerate handler (for AI messages) */
  onRegenerate?: () => void;
}

const SWIPE_THRESHOLD = 60;
const SWIPE_VELOCITY_THRESHOLD = 500;

export const MessageBubble = memo<MessageBubbleProps>(
  ({
    message,
    isOwn = false,
    showAvatar = true,
    showTimestamp = true,
    onReply,
    onDelete,
    onLongPress,
    onLinkPress,
    onCodeCopy,
    onRegenerate,
  }) => {
    const { theme } = useTheme();
    const translateX = useSharedValue(0);

    // System messages don't need bubbles
    if (message.type === 'system') {
      return (
        <SystemMessage
          content={message.content}
          systemType={message.systemType}
        />
      );
    }

    // Determine bubble colors based on sender type
    const getBubbleColors = () => {
      if (message.sender.type === 'user') {
        return {
          bg: theme.colors.userMessageBg,
          text: theme.colors.userMessageText,
        };
      } else if (message.sender.type === 'ai') {
        return {
          bg: theme.colors.aiMessageBg,
          text: theme.colors.aiMessageText,
        };
      }
      return {
        bg: theme.colors.surface,
        text: theme.colors.text,
      };
    };

    const colors = getBubbleColors();

    // Swipe gesture for reply
    const panGesture = Gesture.Pan()
      .activeOffsetX([-10, 10])
      .onUpdate((event) => {
        // Only allow swipe in the direction away from edge
        const direction = isOwn ? -1 : 1;

        if (event.translationX * direction > 0) {
          translateX.value = Math.min(
            Math.abs(event.translationX),
            SWIPE_THRESHOLD
          ) * direction;
        }
      })
      .onEnd((event) => {
        const shouldTrigger =
          Math.abs(event.translationX) > SWIPE_THRESHOLD ||
          Math.abs(event.velocityX) > SWIPE_VELOCITY_THRESHOLD;

        if (shouldTrigger && onReply) {
          runOnJS(onReply)(message);
        }

        translateX.value = withSpring(0);
      });

    // Long press for context menu
    const handleLongPress = useCallback(() => {
      if (onLongPress) {
        onLongPress(message);
      } else {
        // Default context menu
        Alert.alert(
          'Message Actions',
          undefined,
          [
            onReply && {
              text: 'Reply',
              onPress: () => onReply(message),
            },
            {
              text: 'Copy',
              onPress: () => {
                // Copy message content to clipboard
                // Implementation depends on message type
              },
            },
            onDelete && {
              text: 'Delete',
              onPress: () => onDelete(message),
              style: 'destructive' as const,
            },
            {
              text: 'Cancel',
              style: 'cancel' as const,
            },
          ].filter(Boolean) as any
        );
      }
    }, [message, onReply, onDelete, onLongPress]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    // Render message content based on type
    const renderContent = () => {
      switch (message.type) {
        case 'text':
          return (
            <TextMessage
              content={message.content}
              textColor={colors.text as any}
              onLinkPress={onLinkPress}
            />
          );

        case 'image':
          return (
            <ImageMessage
              source={message.imageUrl}
              thumbnailSource={message.thumbnailUrl}
              caption={message.caption}
              width={message.width}
              height={message.height}
            />
          );

        case 'ai':
          return (
            <AIMessage
              message={message}
              isStreaming={message.streamState === 'streaming'}
              onRegenerate={onRegenerate}
              onLinkPress={onLinkPress}
              onCodeCopy={onCodeCopy}
            />
          );

        default:
          return null;
      }
    };

    // Get sender info for avatar
    const getSenderInfo = () => {
      const sender = message.sender;
      if (sender.type === 'user') {
        return {
          name: sender.userName,
          avatar: sender.avatar,
        };
      } else if (sender.type === 'ai') {
        return {
          name: sender.agentName,
          avatar: sender.avatar,
        };
      }
      return null;
    };

    const senderInfo = getSenderInfo();

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View style={animatedStyle}>
          <Box
            style={[
              messageStyles.messageContent,
              isOwn ? messageStyles.ownMessage : messageStyles.otherMessage,
            ]}
          >
            {/* Avatar (only for other messages) */}
            {!isOwn && showAvatar && senderInfo && (
              <Box style={messageStyles.avatarContainer}>
                <Avatar
                  src={senderInfo.avatar}
                  name={senderInfo.name}
                  size="sm"
                />
              </Box>
            )}

            {/* Message bubble */}
            <Pressable
              onLongPress={handleLongPress}
              style={[
                messageStyles.messageBubble,
                {
                  backgroundColor: colors.bg,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                },
              ]}
            >
              {renderContent()}

              {/* Message status (only for own messages) */}
              {isOwn && showTimestamp && (
                <MessageStatus
                  status={message.status}
                  timestamp={message.timestamp}
                  showTimestamp={showTimestamp}
                />
              )}
            </Pressable>
          </Box>
        </Animated.View>
      </GestureDetector>
    );
  }
);

MessageBubble.displayName = 'MessageBubble';
