import { useState, useCallback } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import {
  ChatContainer,
  useTheme,
  type Message,
  type TextMessage,
  type User,
} from 'react-native-chat-ui';
import { mockBasicChatMessages, currentUser, otherUser } from '@/utils/mockData';

export default function BasicChatScreen() {
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>(mockBasicChatMessages);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate the other user typing
  const [typingUsers, setTypingUsers] = useState<User[]>([]);

  const handleSendMessage = useCallback(async (content: string) => {
    // Add user's message
    const userMessage: TextMessage = {
      id: `msg-${Date.now()}`,
      type: 'text',
      content,
      timestamp: new Date(),
      sender: { type: 'user', user: currentUser },
      status: 'sending',
    };

    setMessages((prev) => [...prev, userMessage]);

    // Update status to sent after a short delay
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === userMessage.id ? { ...msg, status: 'sent' as const } : msg
        )
      );
    }, 500);

    // Simulate other user typing
    setTimeout(() => {
      setTypingUsers([otherUser]);
    }, 1000);

    // Simulate reply from other user
    setTimeout(() => {
      setTypingUsers([]);

      const responses = [
        "That's interesting! Tell me more.",
        "I see what you mean.",
        "Great point! 👍",
        "Thanks for sharing!",
        "That makes sense.",
      ];

      const replyMessage: TextMessage = {
        id: `msg-${Date.now()}-reply`,
        type: 'text',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        sender: { type: 'user', user: otherUser },
        status: 'delivered',
      };

      setMessages((prev) => [...prev, replyMessage]);

      // Update original message to delivered
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === userMessage.id ? { ...msg, status: 'delivered' as const } : msg
        )
      );
    }, 3000);
  }, []);

  const handleLoadMore = useCallback(async () => {
    setIsLoading(true);

    // Simulate loading older messages
    await new Promise((resolve) => setTimeout(resolve, 1000));

    Alert.alert('Load More', 'This would load older messages from the server');
    setIsLoading(false);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ChatContainer
        messages={messages}
        onSendMessage={handleSendMessage}
        onLoadMore={handleLoadMore}
        isLoading={isLoading}
        currentUser={currentUser}
        typingUsers={typingUsers}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
