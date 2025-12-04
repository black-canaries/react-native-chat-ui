import { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  ChatContainer,
  useTheme,
  AIProvider,
  AnthropicProvider,
  type Message,
  type TextMessage,
  type AIMessage,
} from 'react-native-chat-ui';
import { mockAIChatMessages, currentUser, simulateStreaming } from '@/utils/mockData';

const AI_RESPONSES: Record<string, string> = {
  default: `I understand you're asking about something. Let me help you with that!

Here's what I can tell you:

1. **First point** - This is important information
2. **Second point** - Here's more context
3. **Third point** - And a final consideration

Would you like me to elaborate on any of these points?`,

  code: `Here's a code example for you:

\`\`\`typescript
import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
\`\`\`

This hook delays updating a value until the user stops typing for the specified delay.`,

  help: `# How I Can Help

I'm Claude, an AI assistant. Here are some things I can do:

## Capabilities
- 💻 **Code Review & Writing** - Analyze, debug, or write code
- 📝 **Writing Assistance** - Draft, edit, or improve text
- 🔍 **Research & Analysis** - Break down complex topics
- 🧮 **Problem Solving** - Work through logical challenges

## Best Practices
> When asking questions, provide context for better answers.

| Input | Output Quality |
|-------|---------------|
| Vague question | Generic answer |
| Specific details | Tailored response |
| Examples included | Precise solution |

Just ask me anything and I'll do my best to help!`,
};

export default function AIChatScreen() {
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>(mockAIChatMessages);
  const [isAITyping, setIsAITyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const handleSendMessage = useCallback(async (content: string) => {
    // Add user's message
    const userMessage: TextMessage = {
      id: `msg-${Date.now()}`,
      type: 'text',
      content,
      timestamp: new Date(),
      sender: { type: 'user', user: currentUser },
      status: 'sent',
    };

    setMessages((prev) => [...prev, userMessage]);

    // Start AI typing indicator
    setIsAITyping(true);

    // Determine which response to use
    let responseContent = AI_RESPONSES.default;
    const lowerContent = content.toLowerCase();
    if (lowerContent.includes('code') || lowerContent.includes('example')) {
      responseContent = AI_RESPONSES.code;
    } else if (lowerContent.includes('help') || lowerContent.includes('what can you')) {
      responseContent = AI_RESPONSES.help;
    }

    // Wait a bit before starting to stream
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsAITyping(false);
    setIsStreaming(true);

    // Create AI message placeholder
    const aiMessageId = `ai-msg-${Date.now()}`;
    const aiMessage: AIMessage = {
      id: aiMessageId,
      type: 'ai',
      content: '',
      timestamp: new Date(),
      sender: { type: 'ai', provider: 'anthropic', model: 'claude-3-sonnet' },
      status: 'delivering',
      streamState: 'streaming',
    };

    setMessages((prev) => [...prev, aiMessage]);

    // Simulate streaming
    simulateStreaming(
      responseContent,
      (text) => {
        setStreamingContent(text);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId
              ? { ...msg, content: text }
              : msg
          )
        );
      },
      () => {
        setIsStreaming(false);
        setStreamingContent('');
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId
              ? { ...msg, status: 'delivered' as const, streamState: 'complete' as const }
              : msg
          )
        );
      },
      15 // Speed in ms
    );
  }, []);

  return (
    <AIProvider provider={AnthropicProvider} defaultModel="claude-3-sonnet">
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ChatContainer
          messages={messages}
          onSendMessage={handleSendMessage}
          isAITyping={isAITyping}
          currentUser={currentUser}
        />
      </View>
    </AIProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
