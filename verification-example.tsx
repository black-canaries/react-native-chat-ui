/**
 * Verification Example - Theme System and Components
 *
 * This file demonstrates that the theme system and base components
 * are working correctly. This is NOT part of the package - it's just
 * for verification purposes.
 */

import React from 'react';
import { View } from 'react-native';
import {
  ThemeProvider,
  useTheme,
  Box,
  Text,
  Pressable,
  Avatar,
  Icon,
  Spinner,
  Badge,
  SafeAreaWrapper,
  AnimatedContainer,
} from './src/index';

// Example component using the theme
const ExampleComponent = () => {
  const { theme, mode, toggleMode } = useTheme();

  return (
    <SafeAreaWrapper>
      <Box p="md" bg="background">
        <Text variant="heading">React Native Chat UI</Text>
        <Text color="textSecondary">Current theme: {mode}</Text>

        <Pressable onPress={toggleMode}>
          <Box
            p="md"
            bg="primary"
            rounded="md"
            style={{ marginTop: theme.spacing.md }}
          >
            <Text style={{ color: theme.colors.userMessageText }}>
              Toggle Theme
            </Text>
          </Box>
        </Pressable>

        <Box
          style={{
            flexDirection: 'row',
            gap: theme.spacing.sm,
            marginTop: theme.spacing.lg,
          }}
        >
          <Avatar name="John Doe" size="md" />
          <Avatar name="AI Assistant" size="md" />
        </Box>

        <AnimatedContainer entering="fade" exiting="fade">
          <Box
            p="md"
            bg="surface"
            rounded="lg"
            style={{ marginTop: theme.spacing.md }}
          >
            <Text>Message content</Text>
          </Box>
        </AnimatedContainer>

        <Box
          style={{
            flexDirection: 'row',
            gap: theme.spacing.sm,
            marginTop: theme.spacing.md,
            alignItems: 'center',
          }}
        >
          <Spinner size="md" />
          <Badge count={5} />
          <Icon name="send" size="md" />
        </Box>
      </Box>
    </SafeAreaWrapper>
  );
};

// Root App with ThemeProvider
const App = () => {
  return (
    <ThemeProvider initialMode="light">
      <ExampleComponent />
    </ThemeProvider>
  );
};

export default App;
