import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import {
  useTheme,
  Box,
  Text as ChatText,
  Pressable as ChatPressable,
  Avatar,
  Badge,
  Spinner,
  Icon,
  MessageStatus,
  CodeBlock,
  DateSeparator,
} from 'react-native-chat-ui';
import { currentUser, aiAssistant, otherUser } from '@/utils/mockData';

export default function ComponentsDemoScreen() {
  const { theme } = useTheme();
  const [pressCount, setPressCount] = useState(0);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Typography */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Typography
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <ChatText variant="heading" style={styles.textDemo}>Heading Text</ChatText>
          <ChatText variant="body" style={styles.textDemo}>Body Text - Regular</ChatText>
          <ChatText variant="body" weight="medium" style={styles.textDemo}>Body Text - Medium</ChatText>
          <ChatText variant="body" weight="semibold" style={styles.textDemo}>Body Text - Semibold</ChatText>
          <ChatText variant="body" weight="bold" style={styles.textDemo}>Body Text - Bold</ChatText>
          <ChatText variant="caption" style={styles.textDemo}>Caption Text</ChatText>
        </Box>
      </View>

      {/* Avatars */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Avatars
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.avatarRow}>
            <View style={styles.avatarItem}>
              <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Small</Text>
            </View>
            <View style={styles.avatarItem}>
              <Avatar src={aiAssistant.avatar} name={aiAssistant.name} size="md" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Medium</Text>
            </View>
            <View style={styles.avatarItem}>
              <Avatar src={otherUser.avatar} name={otherUser.name} size="lg" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Large</Text>
            </View>
          </View>

          <Text style={[styles.subLabel, { color: theme.colors.textSecondary }]}>
            Fallback initials (no image):
          </Text>
          <View style={styles.avatarRow}>
            <Avatar name="John Doe" size="md" variant="circle" />
            <Avatar name="Alice Smith" size="md" variant="rounded" />
            <Avatar name="Bob" size="md" />
          </View>
        </Box>
      </View>

      {/* Badges */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Badges
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.badgeRow}>
            <Badge variant="count" count={5} />
            <Badge variant="count" count={42} />
            <Badge variant="count" count={100} />
            <Badge variant="dot" />
          </View>

          <Text style={[styles.subLabel, { color: theme.colors.textSecondary }]}>
            Badge colors:
          </Text>
          <View style={styles.badgeRow}>
            <Badge variant="count" count={1} color={theme.colors.primary} />
            <Badge variant="count" count={2} color={theme.colors.error} />
            <Badge variant="count" count={3} color={theme.colors.success} />
            <Badge variant="dot" color="#FF9500" />
          </View>
        </Box>
      </View>

      {/* Buttons/Pressables */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Pressable
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <ChatPressable
            onPress={() => setPressCount((c) => c + 1)}
            style={[styles.demoButton, { backgroundColor: theme.colors.primary }]}
          >
            <Text style={styles.buttonText}>Press me! ({pressCount})</Text>
          </ChatPressable>

          <ChatPressable
            onPress={() => {}}
            disabled
            style={[styles.demoButton, { backgroundColor: theme.colors.textSecondary }]}
          >
            <Text style={styles.buttonText}>Disabled Button</Text>
          </ChatPressable>

          <ChatPressable
            onPress={() => {}}
            loading
            style={[styles.demoButton, { backgroundColor: theme.colors.primary }]}
          >
            <Text style={styles.buttonText}>Loading...</Text>
          </ChatPressable>
        </Box>
      </View>

      {/* Spinners */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Spinners
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.spinnerRow}>
            <View style={styles.spinnerItem}>
              <Spinner size="sm" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Small</Text>
            </View>
            <View style={styles.spinnerItem}>
              <Spinner size="md" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Medium</Text>
            </View>
            <View style={styles.spinnerItem}>
              <Spinner size="lg" />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Large</Text>
            </View>
            <View style={styles.spinnerItem}>
              <Spinner size="md" color={theme.colors.error} />
              <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>Custom</Text>
            </View>
          </View>
        </Box>
      </View>

      {/* Message Status */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Message Status
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.statusRow}>
            <MessageStatus status="sending" timestamp={new Date()} />
            <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>Sending</Text>
          </View>
          <View style={styles.statusRow}>
            <MessageStatus status="sent" timestamp={new Date()} />
            <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>Sent</Text>
          </View>
          <View style={styles.statusRow}>
            <MessageStatus status="delivered" timestamp={new Date()} />
            <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>Delivered</Text>
          </View>
          <View style={styles.statusRow}>
            <MessageStatus status="read" timestamp={new Date()} />
            <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>Read</Text>
          </View>
          <View style={styles.statusRow}>
            <MessageStatus status="failed" timestamp={new Date()} />
            <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>Failed</Text>
          </View>
        </Box>
      </View>

      {/* Code Block */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Code Block
        </Text>

        <CodeBlock
          code={`function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 Fibonacci numbers
const fibs = Array.from({ length: 10 }, (_, i) =>
  fibonacci(i)
);

console.log(fibs);
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`}
          language="typescript"
          showLineNumbers
        />
      </View>

      {/* Date Separator */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Date Separators
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <DateSeparator date={new Date()} />
          <View style={styles.spacer} />
          <DateSeparator date={new Date(Date.now() - 24 * 60 * 60 * 1000)} />
          <View style={styles.spacer} />
          <DateSeparator date={new Date('2024-01-15')} />
        </Box>
      </View>

      {/* Icons */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Icons
        </Text>

        <Box style={[styles.demoBox, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.iconRow}>
            <Icon name="check" size={24} color={theme.colors.success} />
            <Icon name="close" size={24} color={theme.colors.error} />
            <Icon name="send" size={24} color={theme.colors.primary} />
            <Icon name="attachment" size={24} color={theme.colors.text} />
            <Icon name="image" size={24} color={theme.colors.text} />
          </View>
        </Box>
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  demoBox: {
    padding: 16,
    borderRadius: 12,
  },
  textDemo: {
    marginBottom: 8,
  },
  subLabel: {
    fontSize: 12,
    marginTop: 16,
    marginBottom: 8,
  },
  avatarRow: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-end',
  },
  avatarItem: {
    alignItems: 'center',
  },
  avatarLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  demoButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  spinnerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  spinnerItem: {
    alignItems: 'center',
    gap: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  statusLabel: {
    fontSize: 14,
  },
  spacer: {
    height: 16,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});
