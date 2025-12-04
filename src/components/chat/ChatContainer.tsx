/**
 * ChatContainer Component
 *
 * Main wrapper component for the entire chat UI
 */

import React, { useCallback, useMemo, type ReactNode } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Animated, {
  useAnimatedStyle,
} from 'react-native-reanimated';
import type { Message, User } from '../../types';
import { useTheme } from '../../providers/ThemeProvider';
import { useKeyboard } from '../../providers/KeyboardProvider';
import { MessageList } from './MessageList';
import {
  MessageBubble,
  TypingIndicatorComponent,
} from '../messages';

export interface ChatContainerProps {
  /** Array of messages to display */
  messages: Message[];
  /** Callback when user sends a message */
  onSendMessage: (content: string, attachments?: any[]) => void;
  /** Callback to load more messages (pull to refresh) */
  onLoadMore?: () => void;
  /** Whether messages are currently loading */
  isLoading?: boolean;
  /** Whether AI is currently typing */
  isAITyping?: boolean;
  /** Current user information */
  currentUser: User;
  /** Users currently typing */
  typingUsers?: User[];
  /** Custom message renderer */
  renderMessage?: (message: Message) => ReactNode;
  /** Custom input renderer */
  renderInput?: () => ReactNode;
  /** Custom empty state renderer */
  renderEmpty?: () => ReactNode;
  /** Custom header renderer */
  renderHeader?: () => ReactNode;
  /** Whether list should be inverted (newest at bottom) */
  inverted?: boolean;
  /** Keyboard behavior type */
  keyboardBehavior?: 'padding' | 'position' | 'height';
  /** Custom test ID for testing */
  testID?: string;
  /** Number of unread messages */
  unreadCount?: number;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  messages,
  onLoadMore,
  isAITyping = false,
  currentUser,
  typingUsers = [],
  renderMessage: customRenderMessage,
  renderInput,
  renderEmpty,
  renderHeader,
  inverted = true,
  keyboardBehavior = 'padding',
  testID = 'chat-container',
  unreadCount = 0,
}) => {
  const { theme } = useTheme();
  const { height: keyboardHeight } = useKeyboard();

  // For now, we'll use messages directly without grouping in the container
  // The MessageBubble component handles its own rendering
  const displayMessages = useMemo(() => messages, [messages]);

  // Default message renderer using MessageBubble
  const defaultRenderMessage = useCallback(
    (message: Message) => {
      const isOwn =
        message.sender.type === 'user' &&
        message.sender.userId === currentUser.id;

      return (
        <MessageBubble
          message={message}
          isOwn={isOwn}
          showAvatar={!isOwn}
          showTimestamp
        />
      );
    },
    [currentUser.id]
  );

  const renderMessageWrapper = useCallback(
    (message: Message) => {
      if (customRenderMessage) {
        return customRenderMessage(message);
      }
      return defaultRenderMessage(message);
    },
    [customRenderMessage, defaultRenderMessage]
  );

  // Render typing indicator if needed
  const renderFooter = useCallback(() => {
    if (!isAITyping && typingUsers.length === 0) {
      return null;
    }

    const users = isAITyping
      ? [{ id: 'ai', name: 'AI' }]
      : typingUsers.map(u => ({ id: u.id, name: u.name }));

    return (
      <View style={styles.typingContainer}>
        <TypingIndicatorComponent users={users} variant="dots" />
      </View>
    );
  }, [isAITyping, typingUsers]);

  const keyboardStyle = useAnimatedStyle(() => ({
    paddingBottom: keyboardBehavior === 'padding' ? keyboardHeight.value : 0,
  }));

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? keyboardBehavior : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      testID={testID}
    >
      {renderHeader?.()}

      <Animated.View style={[styles.messageListContainer, keyboardStyle]}>
        <MessageList
          messages={displayMessages}
          renderMessage={renderMessageWrapper}
          onEndReached={onLoadMore}
          inverted={inverted}
          ListEmptyComponent={renderEmpty?.()}
          ListFooterComponent={inverted ? renderFooter() : undefined}
          ListHeaderComponent={!inverted ? renderFooter() : undefined}
          unreadCount={unreadCount}
        />
      </Animated.View>

      {renderInput?.()}
    </KeyboardAvoidingView>
  );
};

ChatContainer.displayName = 'ChatContainer';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messageListContainer: {
    flex: 1,
  },
  typingContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});
