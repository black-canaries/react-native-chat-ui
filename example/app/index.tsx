import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from 'react-native-chat-ui';

interface ExampleCardProps {
  href: string;
  title: string;
  description: string;
  icon: string;
}

function ExampleCard({ href, title, description, icon }: ExampleCardProps) {
  const { theme } = useTheme();

  return (
    <Link href={href as any} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
            {title}
          </Text>
          <Text style={[styles.cardDescription, { color: theme.colors.textSecondary }]}>
            {description}
          </Text>
        </View>
        <Text style={[styles.arrow, { color: theme.colors.textSecondary }]}>
          →
        </Text>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  const { theme } = useTheme();

  const examples: ExampleCardProps[] = [
    {
      href: '/basic-chat',
      title: 'Basic Chat',
      description: 'Simple chat with text messages, images, and system notifications',
      icon: '💬',
    },
    {
      href: '/ai-chat',
      title: 'AI Chat',
      description: 'Chat with AI assistant featuring markdown and tool calls',
      icon: '🤖',
    },
    {
      href: '/streaming-demo',
      title: 'Streaming Demo',
      description: 'Real-time streaming text with animated cursor',
      icon: '⚡',
    },
    {
      href: '/cards-demo',
      title: 'Generative UI Cards',
      description: 'Rich cards: forms, tables, charts, and more',
      icon: '🎴',
    },
    {
      href: '/components-demo',
      title: 'Components Showcase',
      description: 'All base components: buttons, badges, avatars, etc.',
      icon: '🧩',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          react-native-chat-ui
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Production-ready chat components with AI support
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Examples
        </Text>
        {examples.map((example) => (
          <ExampleCard key={example.href} {...example} />
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
          Built with Expo • NativeWind • Reanimated
        </Text>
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
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
  },
  arrow: {
    fontSize: 18,
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 12,
  },
});
