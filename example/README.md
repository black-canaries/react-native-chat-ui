# react-native-chat-ui Example App

This is an example Expo app that demonstrates all features of `react-native-chat-ui`.

## Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- iOS Simulator (macOS) or Android Emulator
- Expo Go app on physical device (optional)

## Getting Started

### 1. Install dependencies in the main package

First, make sure the main package dependencies are installed:

```bash
# From the root directory
cd ..
npm install
npm run build
```

### 2. Install example app dependencies

```bash
# From the example directory
npm install
```

### 3. Add placeholder assets

Create placeholder images for Expo (or copy real images):

```bash
# Create simple placeholder images
# You can replace these with your own images
touch assets/icon.png
touch assets/splash.png
touch assets/adaptive-icon.png
touch assets/favicon.png
```

Or download sample images:
```bash
curl -o assets/icon.png "https://via.placeholder.com/1024x1024/007AFF/FFFFFF?text=Chat"
curl -o assets/splash.png "https://via.placeholder.com/1284x2778/007AFF/FFFFFF?text=ChatUI"
curl -o assets/adaptive-icon.png "https://via.placeholder.com/1024x1024/007AFF/FFFFFF?text=Chat"
curl -o assets/favicon.png "https://via.placeholder.com/32x32/007AFF/FFFFFF?text=C"
```

### 4. Start the development server

```bash
# Start Expo
npm start

# Or start directly on a platform
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web browser
```

## Example Screens

### 1. Basic Chat (`/basic-chat`)
Simple chat interface demonstrating:
- Text messages
- Image messages
- System messages
- Message status indicators
- Typing indicators
- Pull-to-refresh

### 2. AI Chat (`/ai-chat`)
AI assistant chat featuring:
- Markdown rendering
- Code blocks with syntax highlighting
- Streaming messages
- AI typing indicator

### 3. Streaming Demo (`/streaming-demo`)
Isolated streaming components:
- StreamingMessage component
- StreamingIndicator (thinking state)
- TypingIndicator variants
- Error states and retry

### 4. Generative UI Cards (`/cards-demo`)
All card components:
- **Info Cards**: InfoCard, AlertCard, QuoteCard
- **Form Cards**: FormCard, SelectCard, RatingCard
- **Data Cards**: TableCard, ListCard, ChartCard, ProgressCard
- **Actions**: ActionButton, QuickReplyGroup

### 5. Components Showcase (`/components-demo`)
Base UI components:
- Typography (Text variants)
- Avatars (sizes, variants, fallbacks)
- Badges (count, dot)
- Pressables (states)
- Spinners (sizes, colors)
- Message Status
- Code Block
- Date Separator
- Icons

## Project Structure

```
example/
├── app/
│   ├── _layout.tsx          # Root layout with providers
│   ├── index.tsx            # Home screen with examples list
│   ├── basic-chat.tsx       # Basic chat example
│   ├── ai-chat.tsx          # AI chat with streaming
│   ├── streaming-demo.tsx   # Streaming components demo
│   ├── cards-demo.tsx       # Generative UI cards
│   └── components-demo.tsx  # Base components showcase
├── utils/
│   └── mockData.ts          # Mock data and utilities
├── assets/                  # App icons and images
├── app.json                 # Expo config
├── babel.config.js          # Babel config
├── metro.config.js          # Metro bundler config
├── tailwind.config.js       # Tailwind/NativeWind config
└── tsconfig.json            # TypeScript config
```

## Customization

### Theming

The example uses the built-in light/dark theme based on system preference. You can customize:

```tsx
// app/_layout.tsx
import { ThemeProvider, lightTheme, darkTheme } from 'react-native-chat-ui';

const customTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: '#FF6B6B',
    userMessageBg: '#FF6B6B',
  },
};

<ThemeProvider theme={customTheme}>
  {/* ... */}
</ThemeProvider>
```

### Adding Real Data

Replace mock data with real API calls:

```tsx
// Use Convex for real-time chat
import { useConvexChat } from 'react-native-chat-ui';

const { messages, sendMessage, isLoading } = useConvexChat({
  conversationId,
  messagesQuery: api.messages.list,
  sendMessageMutation: api.messages.send,
});
```

## Troubleshooting

### Metro bundler errors
```bash
# Clear cache and restart
npx expo start -c
```

### Module resolution issues
```bash
# Rebuild the main package
cd ..
npm run build
cd example
npm start
```

### iOS build issues
```bash
cd ios
pod install
cd ..
npm run ios
```

## Learn More

- [react-native-chat-ui Documentation](../README.md)
- [Expo Documentation](https://docs.expo.dev/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [Reanimated Documentation](https://docs.swmansion.com/react-native-reanimated/)
