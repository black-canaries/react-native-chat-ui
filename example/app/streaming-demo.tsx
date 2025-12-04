import { useState, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import {
  useTheme,
  StreamingMessage,
  StreamingIndicator,
  TypingIndicator,
} from 'react-native-chat-ui';
import { streamingDemoContent, simulateStreaming, aiAssistant } from '@/utils/mockData';

type DemoState = 'idle' | 'thinking' | 'streaming' | 'complete' | 'error';

export default function StreamingDemoScreen() {
  const { theme } = useTheme();
  const [content, setContent] = useState('');
  const [state, setState] = useState<DemoState>('idle');
  const [cancelFn, setCancelFn] = useState<(() => void) | null>(null);

  const startStreaming = useCallback(() => {
    setContent('');
    setState('thinking');

    // Show thinking state for 2 seconds
    setTimeout(() => {
      setState('streaming');

      const cancel = simulateStreaming(
        streamingDemoContent,
        (text) => setContent(text),
        () => setState('complete'),
        20
      );

      setCancelFn(() => cancel);
    }, 2000);
  }, []);

  const stopStreaming = useCallback(() => {
    if (cancelFn) {
      cancelFn();
      setCancelFn(null);
    }
    setState('complete');
  }, [cancelFn]);

  const simulateError = useCallback(() => {
    setContent('');
    setState('thinking');

    setTimeout(() => {
      setState('streaming');

      const cancel = simulateStreaming(
        'I was processing your request when something went wrong...',
        (text) => setContent(text),
        () => setState('error'),
        30
      );

      setCancelFn(() => cancel);
    }, 1500);
  }, []);

  const reset = useCallback(() => {
    if (cancelFn) {
      cancelFn();
      setCancelFn(null);
    }
    setContent('');
    setState('idle');
  }, [cancelFn]);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Controls
        </Text>
        <View style={styles.buttonRow}>
          <Pressable
            style={[
              styles.button,
              { backgroundColor: theme.colors.primary },
              state !== 'idle' && styles.buttonDisabled,
            ]}
            onPress={startStreaming}
            disabled={state !== 'idle'}
          >
            <Text style={styles.buttonText}>Start Streaming</Text>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              { backgroundColor: theme.colors.error },
              state !== 'streaming' && styles.buttonDisabled,
            ]}
            onPress={stopStreaming}
            disabled={state !== 'streaming'}
          >
            <Text style={styles.buttonText}>Stop</Text>
          </Pressable>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[
              styles.button,
              { backgroundColor: '#FF9500' },
              state !== 'idle' && styles.buttonDisabled,
            ]}
            onPress={simulateError}
            disabled={state !== 'idle'}
          >
            <Text style={styles.buttonText}>Simulate Error</Text>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              { backgroundColor: theme.colors.textSecondary },
            ]}
            onPress={reset}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Current State: {state}
        </Text>

        {state === 'thinking' && (
          <View style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
            <StreamingIndicator model="Claude 3 Sonnet" />
          </View>
        )}

        {(state === 'streaming' || state === 'complete' || state === 'error') && (
          <View style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
            <StreamingMessage
              content={content}
              isComplete={state === 'complete'}
              error={state === 'error' ? new Error('Connection interrupted') : undefined}
              onRetry={reset}
            />
          </View>
        )}

        {state === 'idle' && (
          <View style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.placeholderText, { color: theme.colors.textSecondary }]}>
              Press "Start Streaming" to see the streaming message demo
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Typing Indicators
        </Text>

        <View style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.demoLabel, { color: theme.colors.textSecondary }]}>
            Dots variant:
          </Text>
          <TypingIndicator users={[aiAssistant]} variant="dots" />
        </View>

        <View style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.demoLabel, { color: theme.colors.textSecondary }]}>
            Text variant:
          </Text>
          <TypingIndicator users={[aiAssistant]} variant="text" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  demoBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  demoLabel: {
    fontSize: 12,
    marginBottom: 8,
  },
  placeholderText: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
