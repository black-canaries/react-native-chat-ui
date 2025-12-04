<objective>
Build the message display components including full markdown rendering support for `react-native-chat-ui`.

This is prompt 3 of 6. It depends on types (001) and base components (002).
</objective>

<context>
Building on the theme system and base components, this prompt creates:
- Message bubble components for different message types
- Full markdown rendering with code syntax highlighting
- Message status indicators
- Typing indicators
- Image message display with expo-image

The message components are the core visual elements users interact with.

Read @CLAUDE.md for project conventions.
Examine @src/types/message.ts for message type definitions.
Examine @src/components/base/index.ts for available base components.
</context>

<requirements>
<message_components>
Create message components in src/components/messages/:

1. **MessageBubble** (MessageBubble.tsx):
   - Container for all message types
   - Props: message, isOwn, showAvatar, showTimestamp
   - Different styling for user vs AI vs system messages
   - Swipe actions (reply, delete) with Reanimated gestures
   - Long press for context menu

2. **TextMessage** (TextMessage.tsx):
   - Plain text message rendering
   - Selectable text
   - Link detection and handling
   - Props: content, onLinkPress

3. **MarkdownMessage** (MarkdownMessage.tsx):
   - Full markdown rendering using react-native-markdown-display
   - Custom rules for chat context
   - Props: content, onLinkPress, onCodeCopy
   - Supported markdown:
     - Headers (h1-h6)
     - Bold, italic, strikethrough
     - Links (inline and reference)
     - Ordered and unordered lists
     - Blockquotes
     - Code blocks with syntax highlighting
     - Inline code
     - Tables
     - Images (inline)
     - Horizontal rules

4. **CodeBlock** (CodeBlock.tsx):
   - Syntax highlighted code blocks
   - Props: code, language, showLineNumbers
   - Copy button with feedback
   - Language badge
   - Horizontal scroll for long lines
   - Use a syntax highlighting library (react-native-syntax-highlighter or similar)

5. **ImageMessage** (ImageMessage.tsx):
   - Image display using expo-image
   - Props: source, caption, onPress
   - Loading placeholder
   - Error state
   - Tap to view full screen
   - Blurhash placeholder support

6. **AIMessage** (AIMessage.tsx):
   - AI response message with streaming support
   - Props: message, isStreaming, toolCalls
   - Typing cursor animation during streaming
   - Tool call indicators (inline)
   - "Regenerate" action

7. **SystemMessage** (SystemMessage.tsx):
   - System notification messages
   - Props: content, variant ('info' | 'warning' | 'error')
   - Centered, subtle styling
   - Icon based on variant

8. **MessageStatus** (MessageStatus.tsx):
   - Status indicator (sending, sent, delivered, read, failed)
   - Props: status, timestamp
   - Animated transitions between states
   - Checkmark icons for status
</message_components>

<message_grouping>
Create message grouping utilities in src/components/messages/:

1. **MessageGroup** (MessageGroup.tsx):
   - Groups consecutive messages from same sender
   - Shows avatar only on first message
   - Tighter spacing within groups
   - Props: messages, renderMessage

2. **DateSeparator** (DateSeparator.tsx):
   - Date divider between message groups
   - Props: date
   - Formats: "Today", "Yesterday", "Dec 1, 2025"
</message_grouping>

<typing_indicator>
1. **TypingIndicator** (TypingIndicator.tsx):
   - Animated dots indicator
   - Props: users (array of typing users), variant ('dots' | 'text')
   - Dots: Three bouncing dots animation with Reanimated
   - Text: "John is typing..." with animated ellipsis
</typing_indicator>
</requirements>

<implementation>
<file_structure>
```
src/components/messages/
├── index.ts
├── MessageBubble.tsx
├── TextMessage.tsx
├── MarkdownMessage.tsx
├── CodeBlock.tsx
├── ImageMessage.tsx
├── AIMessage.tsx
├── SystemMessage.tsx
├── MessageStatus.tsx
├── MessageGroup.tsx
├── DateSeparator.tsx
├── TypingIndicator.tsx
└── styles.ts          # Shared message styles
```
</file_structure>

<markdown_configuration>
Configure react-native-markdown-display with custom styles:
- Match theme colors
- Appropriate font sizes for mobile
- Proper padding and margins
- Custom renderers for:
  - Code blocks (use CodeBlock component)
  - Links (handle onPress)
  - Images (use ImageMessage)
</markdown_configuration>

<animations>
Use Reanimated for:
- Message entering animation (fade + slide up)
- Message exiting animation (fade out)
- Typing indicator dots bounce
- Status icon transitions
- Streaming cursor blink
</animations>

<performance>
- Memoize message components with React.memo
- Use useCallback for event handlers
- Avoid inline styles in render
- Consider virtualization hints for FlatList/FlashList
</performance>

<accessibility>
- Messages should be announced by screen readers
- Timestamps should have accessible labels
- Images need alt text / accessibility labels
- Code blocks should be navigable
- Status should be announced on change
</accessibility>
</implementation>

<output>
Create all message component files:
- `./src/components/messages/*.tsx` - All message components
- `./src/components/messages/styles.ts` - Shared styles
- `./src/components/messages/index.ts` - Exports
- Update `./src/components/index.ts` - Include message exports
</output>

<verification>
Before completing:
- [ ] TypeScript compiles without errors
- [ ] TextMessage renders plain text correctly
- [ ] MarkdownMessage renders all supported markdown elements
- [ ] CodeBlock shows syntax highlighting
- [ ] ImageMessage loads images with expo-image
- [ ] AIMessage shows streaming state with cursor
- [ ] TypingIndicator animates smoothly
- [ ] All components use theme colors
- [ ] Animations are smooth (60fps)
</verification>

<success_criteria>
- All message types render correctly
- Markdown renders with proper styling
- Code blocks have syntax highlighting and copy functionality
- Images load with placeholders and error states
- AI messages support streaming with visual feedback
- Animations are performant
- Components are accessible
- Theme integration is complete
</success_criteria>
