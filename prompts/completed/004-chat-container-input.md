<objective>
Build the main chat container and input components for `react-native-chat-ui`.

This is prompt 4 of 6. It depends on types (001), base components (002), and message components (003).
</objective>

<context>
This prompt creates the primary user-facing chat interface:
- The main ChatContainer that orchestrates everything
- Message list with FlashList/FlatList virtualization
- Chat input with text, image attachments, and send functionality
- Keyboard handling with react-native-keyboard-controller

These are the "complete" components that users import to build chat UIs.

Read @CLAUDE.md for project conventions.
Examine @src/types/*.ts for type definitions.
Examine @src/components/messages/index.ts for message components.
</context>

<requirements>
<chat_container>
Create the main chat components in src/components/chat/:

1. **ChatContainer** (ChatContainer.tsx):
   - Main wrapper component for the entire chat UI
   - Props:
     ```typescript
     interface ChatContainerProps {
       messages: Message[];
       onSendMessage: (content: string, attachments?: Attachment[]) => void;
       onLoadMore?: () => void;
       isLoading?: boolean;
       isAITyping?: boolean;
       currentUser: User;
       typingUsers?: User[];
       // Customization
       renderMessage?: (message: Message) => ReactNode;
       renderInput?: () => ReactNode;
       renderEmpty?: () => ReactNode;
       renderHeader?: () => ReactNode;
       // Behavior
       inverted?: boolean;  // Default true (newest at bottom)
       keyboardBehavior?: 'padding' | 'position' | 'height';
     }
     ```
   - Manages scroll position, keyboard, message grouping
   - Handles pull-to-refresh for loading more messages
   - Shows typing indicator when appropriate

2. **MessageList** (MessageList.tsx):
   - Virtualized message list
   - Props:
     ```typescript
     interface MessageListProps {
       messages: Message[];
       renderMessage: (message: Message, index: number) => ReactNode;
       onEndReached?: () => void;
       onEndReachedThreshold?: number;
       inverted?: boolean;
       ListEmptyComponent?: ReactNode;
       ListHeaderComponent?: ReactNode;
       ListFooterComponent?: ReactNode;
       estimatedItemSize?: number;
       useFlashList?: boolean;  // Default true, falls back to FlatList
     }
     ```
   - Uses @shopify/flash-list by default with FlatList fallback
   - Maintains scroll position when new messages arrive
   - "Jump to bottom" button when scrolled up
   - Optimized for large message lists

3. **ScrollToBottomButton** (ScrollToBottomButton.tsx):
   - Floating button to scroll to newest messages
   - Props: onPress, unreadCount, visible
   - Animated appearance/disappearance
   - Shows unread count badge
</chat_container>

<chat_input>
Create input components in src/components/input/:

1. **ChatInput** (ChatInput.tsx):
   - Main input component
   - Props:
     ```typescript
     interface ChatInputProps {
       onSend: (content: string, attachments?: Attachment[]) => void;
       placeholder?: string;
       disabled?: boolean;
       maxLength?: number;
       // Attachments
       allowImages?: boolean;
       maxAttachments?: number;
       // Actions
       onAttachmentPress?: () => void;
       leftActions?: ReactNode;
       rightActions?: ReactNode;
       // Behavior
       autoFocus?: boolean;
       submitOnEnter?: boolean;  // For web/physical keyboards
     }
     ```
   - Multi-line text input with auto-grow
   - Send button (disabled when empty)
   - Attachment button
   - Character count (optional)

2. **TextInputArea** (TextInputArea.tsx):
   - The actual text input with auto-sizing
   - Props: value, onChange, placeholder, maxHeight, minHeight
   - Grows up to maxHeight, then scrolls
   - Smooth height animation with Reanimated

3. **AttachmentButton** (AttachmentButton.tsx):
   - Button to add attachments
   - Props: onPress, disabled
   - Icon button with press feedback

4. **SendButton** (SendButton.tsx):
   - Send message button
   - Props: onPress, disabled, loading
   - Animated state changes
   - Loading spinner when sending

5. **AttachmentPreview** (AttachmentPreview.tsx):
   - Preview of attached files before sending
   - Props: attachments, onRemove
   - Horizontal scroll for multiple
   - Remove button on each attachment
   - Image thumbnails using expo-image

6. **ImagePicker** (ImagePicker.tsx):
   - Image selection component/modal
   - Props: onSelect, maxCount, allowCamera
   - Uses expo-image-picker
   - Camera and gallery options
   - Multi-select support
</chat_input>

<keyboard_handling>
Implement proper keyboard handling:

1. **KeyboardProvider** (src/providers/KeyboardProvider.tsx):
   - Context for keyboard state
   - Uses react-native-keyboard-controller
   - Provides: keyboardHeight, keyboardVisible, dismiss()

2. Integration in ChatContainer:
   - Smooth keyboard avoidance
   - Input stays visible when keyboard opens
   - Proper insets handling for different devices
</keyboard_handling>
</requirements>

<implementation>
<file_structure>
```
src/
├── components/
│   ├── chat/
│   │   ├── index.ts
│   │   ├── ChatContainer.tsx
│   │   ├── MessageList.tsx
│   │   └── ScrollToBottomButton.tsx
│   ├── input/
│   │   ├── index.ts
│   │   ├── ChatInput.tsx
│   │   ├── TextInputArea.tsx
│   │   ├── AttachmentButton.tsx
│   │   ├── SendButton.tsx
│   │   ├── AttachmentPreview.tsx
│   │   └── ImagePicker.tsx
│   └── index.ts
├── providers/
│   ├── KeyboardProvider.tsx
│   └── index.ts
```
</file_structure>

<scroll_behavior>
- New messages: Auto-scroll if user is at bottom, otherwise show "new message" indicator
- Loading more: Maintain scroll position, no jump
- Keyboard open: Adjust for keyboard, keep input visible
- Inverted list: Handle coordinate transformations correctly
</scroll_behavior>

<optimizations>
- Use FlashList with proper estimatedItemSize
- Memoize message rendering
- Debounce scroll events
- Use getItemType for FlashList optimization
- Avoid re-renders on scroll
</optimizations>

<accessibility>
- Input has proper accessibility labels
- Send button announces state changes
- Scroll to bottom announces action
- Message list is accessible with VoiceOver/TalkBack
- Keyboard dismissal is accessible
</accessibility>
</implementation>

<output>
Create all chat and input component files:
- `./src/components/chat/*.tsx` - Chat container components
- `./src/components/input/*.tsx` - Input components
- `./src/providers/KeyboardProvider.tsx` - Keyboard context
- Update `./src/providers/index.ts` - Export KeyboardProvider
- Update `./src/components/index.ts` - Export all new components
</output>

<verification>
Before completing:
- [ ] TypeScript compiles without errors
- [ ] ChatContainer renders messages correctly
- [ ] MessageList virtualizes with FlashList
- [ ] ChatInput sends messages on button press
- [ ] Image attachments can be added and previewed
- [ ] Keyboard handling works smoothly
- [ ] Scroll to bottom works correctly
- [ ] Pull to refresh loads more messages
- [ ] Performance is good with 1000+ messages
</verification>

<success_criteria>
- ChatContainer provides a complete chat interface
- MessageList handles virtualization efficiently
- ChatInput supports text and image attachments
- Keyboard handling is smooth and reliable
- All interactions are accessible
- Components are highly customizable via props
- Scroll behavior is intuitive
- Performance benchmarks pass
</success_criteria>
