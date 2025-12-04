# react-native-chat-ui

Production-ready React Native chat component library with AI agent support.

## Features

- Works in both Expo and bare React Native projects
- Styled with NativeWind/Tailwind CSS
- Real-time updates with Convex integration
- AI agent interactions with tool calling
- Generative UI support for rich cards
- Model-agnostic (OpenAI, Anthropic, custom providers)
- Full TypeScript support
- Smooth animations with Reanimated
- Optimized performance with FlashList

## Installation

```bash
npm install react-native-chat-ui
# or
yarn add react-native-chat-ui
# or
pnpm add react-native-chat-ui
```

### Peer Dependencies

This library requires the following peer dependencies:

```bash
npm install react react-native nativewind convex
```

## Quick Start

```tsx
import {
  ChatContainer,
  ThemeProvider,
  AIProvider,
  OpenAIProvider,
} from 'react-native-chat-ui';

function ChatScreen() {
  return (
    <ThemeProvider mode="light">
      <AIProvider provider={OpenAIProvider} apiKey="your-api-key">
        <ChatContainer
          conversationId="conv-123"
          currentUserId="user-123"
          onSendMessage={(message) => console.log(message)}
        />
      </AIProvider>
    </ThemeProvider>
  );
}
```

## Generative UI

The library includes a comprehensive set of rich card components for creating interactive AI-powered UIs:

### Card Components

**Info Cards:**
- `InfoCardComponent` - General information display with metadata
- `AlertCard` - Colored alerts (info, warning, error, success)
- `QuoteCard` - Blockquote-style citations

**Form Cards:**
- `FormCardComponent` - Interactive forms with validation
- `SelectCard` - Single/multi-select options
- `RatingCard` - Star ratings with animation

**Data Display:**
- `TableCardComponent` - Sortable tables with pagination
- `ListCardComponent` - Rich list items with icons
- `ChartCardComponent` - Simple data visualizations
- `ProgressCard` - Progress bars and multi-step indicators

**Actions:**
- `CardActionButton` - Styled action buttons
- `ActionButtonGroup` - Button layouts (horizontal, vertical, grid)
- `QuickReply` - Suggestion chips
- `QuickReplyGroup` - Scrolling quick replies

### Using Generative UI

```tsx
import {
  GenerativeUIRenderer,
  AIMessageWithCards,
} from 'react-native-chat-ui';

// Render cards from AI
<GenerativeUIRenderer
  content={{
    cards: [
      {
        type: 'info',
        id: '1',
        title: 'Flight Booked',
        description: 'Your flight to NYC is confirmed',
        icon: 'airplane',
        actions: [
          {
            id: 'view',
            label: 'View Details',
            action: () => console.log('View'),
            variant: 'primary',
          },
        ],
      },
    ],
    quickReplies: [
      { id: '1', text: 'Add to calendar' },
      { id: '2', text: 'Share itinerary' },
    ],
  }}
  onAction={(action, data) => console.log(action, data)}
/>

// Combine AI message with cards
<AIMessageWithCards
  message={aiMessage}
  content={{
    cards: [formCard, chartCard],
    quickReplies: replies,
  }}
  onCardAction={handleCardAction}
/>
```

### Custom Card Renderers

Extend the card system with custom components:

```tsx
<CardRenderer
  card={myCard}
  customRenderers={{
    myCustomType: (card) => <MyCustomCard card={card} />,
  }}
/>
```

## AI Integration

### Providers

Built-in support for:
- OpenAI (GPT-4, GPT-3.5)
- Anthropic (Claude)
- Custom providers via adapter pattern

```tsx
import { AIProvider, AnthropicProvider } from 'react-native-chat-ui';

<AIProvider
  provider={AnthropicProvider}
  apiKey={process.env.ANTHROPIC_API_KEY}
  config={{
    model: 'claude-3-sonnet-20240229',
    temperature: 0.7,
  }}
>
  {children}
</AIProvider>
```

### Streaming Messages

```tsx
import { StreamingMessage, useStreamingMessage } from 'react-native-chat-ui';

function ChatMessage({ messageId }) {
  const { content, isStreaming } = useStreamingMessage(messageId);

  return <StreamingMessage content={content} isStreaming={isStreaming} />;
}
```

### Tool Calling

```tsx
import { ToolCallIndicator, ToolResultDisplay } from 'react-native-chat-ui';

// Display tool execution
<ToolCallIndicator
  toolCall={{
    id: 'call-1',
    name: 'search_flights',
    status: 'running',
    parameters: { from: 'SFO', to: 'JFK' },
  }}
/>

// Show tool results
<ToolResultDisplay
  result={{
    id: 'call-1',
    success: true,
    data: flightResults,
  }}
/>
```

## Convex Integration

Real-time data synchronization with Convex:

```tsx
import { useConvexMessages, useConvexTyping } from 'react-native-chat-ui';

function ChatWithConvex() {
  const messages = useConvexMessages('conv-123');
  const { typingUsers, setTyping } = useConvexTyping('conv-123');

  return (
    <ChatContainer
      conversationId="conv-123"
      messages={messages}
      typingUsers={typingUsers}
      onTyping={() => setTyping(true)}
    />
  );
}
```

## Theming

Fully customizable theme system:

```tsx
import { ThemeProvider, createCustomTheme } from 'react-native-chat-ui';

const myTheme = createCustomTheme({
  colors: {
    primary: '#007AFF',
    background: '#FFFFFF',
    userMessageBg: '#007AFF',
    aiMessageBg: '#F2F2F7',
  },
  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
  },
});

<ThemeProvider theme={myTheme}>
  {children}
</ThemeProvider>
```

## Components

### Core Components

- `ChatContainer` - Main chat interface with message list and input
- `MessageList` - Virtualized message list with FlashList
- `ChatInput` - Text input with attachments and send button
- `MessageBubble` - Message container with theming
- `AIMessage` - AI response with markdown and tool calls
- `TypingIndicator` - Animated typing dots

### Message Types

- `TextMessage` - Plain text messages
- `ImageMessage` - Image attachments
- `MarkdownMessage` - Formatted text with markdown
- `SystemMessage` - System notifications

### Input Components

- `TextInputArea` - Multi-line text input
- `AttachmentButton` - Media picker button
- `AttachmentPreview` - Preview selected files
- `SendButton` - Send message button with states
- `ImagePicker` - Native image selection

## TypeScript

Full type safety with comprehensive type definitions:

```tsx
import type {
  Message,
  Conversation,
  AIConfig,
  RichCard,
  ToolCall,
} from 'react-native-chat-ui';
```

## Development

```bash
# Install dependencies
pnpm install

# Type checking
pnpm typecheck

# Run tests
pnpm test

# Build
pnpm build
```

## License

MIT
