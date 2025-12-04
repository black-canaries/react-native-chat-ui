import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, lightTheme, darkTheme } from 'react-native-chat-ui';
import { useColorScheme } from 'react-native';

import '../global.css';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider theme={theme}>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.colors.surface,
            },
            headerTintColor: theme.colors.text,
            headerTitleStyle: {
              fontWeight: '600',
            },
            contentStyle: {
              backgroundColor: theme.colors.background,
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Chat UI Examples',
            }}
          />
          <Stack.Screen
            name="basic-chat"
            options={{
              title: 'Basic Chat',
            }}
          />
          <Stack.Screen
            name="ai-chat"
            options={{
              title: 'AI Chat',
            }}
          />
          <Stack.Screen
            name="streaming-demo"
            options={{
              title: 'Streaming Demo',
            }}
          />
          <Stack.Screen
            name="cards-demo"
            options={{
              title: 'Generative UI Cards',
            }}
          />
          <Stack.Screen
            name="components-demo"
            options={{
              title: 'Components',
            }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
