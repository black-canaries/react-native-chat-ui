<objective>
Build the AI integration layer with streaming support and tool execution for `react-native-chat-ui`.

This is prompt 5 of 6. It depends on all previous prompts and creates the AI-specific functionality.
</objective>

<context>
This prompt creates the AI integration layer that makes the chat kit "AI-native":
- Model-agnostic AI provider abstraction
- Streaming response handling via Convex Agent patterns
- Tool calling and execution framework
- Integration with Convex Agents, Workflows, and RAG

The AI layer should work seamlessly with the chat components while remaining backend-agnostic.

Read @CLAUDE.md for project conventions.
Examine @src/types/ai.ts and @src/types/tool.ts for AI type definitions.
Research the Convex Agent package streaming recommendations before implementing.
</context>

<research>
Before implementing, thoroughly research:
1. Convex Agent package documentation for streaming patterns
2. How Convex Agents handle tool calling
3. Convex real-time subscription patterns for chat
4. Best practices for streaming AI responses to React Native

Use the WebSearch tool to find current Convex Agent documentation.
</research>

<requirements>
<ai_provider_abstraction>
Create the AI provider layer in src/ai/:

1. **AIProvider Interface** (types.ts):
   ```typescript
   interface AIProvider {
     id: string;
     name: string;
     // These are type definitions, actual calls go through Convex
     supportedModels: string[];
     supportsStreaming: boolean;
     supportsTools: boolean;
     supportsVision: boolean;
   }

   // Pre-configured providers
   const OpenAIProvider: AIProvider;
   const AnthropicProvider: AIProvider;
   ```

2. **AIContext** (AIProvider.tsx):
   - React context for AI configuration
   - Props:
     ```typescript
     interface AIProviderProps {
       provider: AIProvider;
       defaultModel?: string;
       children: ReactNode;
     }
     ```
   - Provides current AI config to components
   - Does NOT handle API calls (that's Convex's job)

3. **useAI Hook** (useAI.ts):
   - Access AI configuration and utilities
   - Returns: provider info, model selection, capability checks
</ai_provider_abstraction>

<streaming_support>
Create streaming infrastructure in src/ai/streaming/:

1. **StreamingMessage** (StreamingMessage.tsx):
   - Displays a message that's being streamed
   - Props:
     ```typescript
     interface StreamingMessageProps {
       content: string;  // Current content (updates as stream progresses)
       isComplete: boolean;
       error?: Error;
       onRetry?: () => void;
     }
     ```
   - Animated cursor at end while streaming
   - Smooth text appearance (not jarring jumps)
   - Error state with retry option

2. **useStreamingMessage Hook** (useStreamingMessage.ts):
   - Subscribes to a Convex streaming message
   - Props: messageId, conversationId
   - Returns: { content, isStreaming, isComplete, error }
   - Uses Convex real-time subscriptions

3. **StreamingIndicator** (StreamingIndicator.tsx):
   - Visual indicator that AI is generating
   - Different from typing indicator (shows "Generating response...")
   - Props: model (optional, shows "Claude is thinking...")
</streaming_support>

<tool_execution>
Create tool execution components in src/ai/tools/:

1. **ToolCallIndicator** (ToolCallIndicator.tsx):
   - Inline indicator showing tool being called
   - Props:
     ```typescript
     interface ToolCallIndicatorProps {
       toolCall: ToolCall;
       status: 'pending' | 'running' | 'completed' | 'failed';
     }
     ```
   - Shows: tool name, status, duration
   - Expandable to show parameters (optional)
   - Animated spinner while running

2. **ToolResultDisplay** (ToolResultDisplay.tsx):
   - Displays the result of a tool call
   - Props: toolResult, collapsed
   - Formatted JSON or custom rendering
   - Collapsible for long results

3. **ToolCallList** (ToolCallList.tsx):
   - List of tool calls within a message
   - Props: toolCalls
   - Grouped, sequential display
   - Shows timing information

4. **useToolExecution Hook** (useToolExecution.ts):
   - Hook for managing tool execution state
   - Props: messageId
   - Returns: { toolCalls, isExecuting, results }
   - Subscribes to Convex for real-time updates
</tool_execution>

<convex_integration>
Create Convex-specific hooks in src/hooks/convex/:

1. **useConvexChat** (useConvexChat.ts):
   - Main hook for Convex-backed chat
   - Props:
     ```typescript
     interface UseConvexChatOptions {
       conversationId: Id<"conversations">;
       onMessageSent?: (message: Message) => void;
       onAIResponse?: (message: AIMessage) => void;
       onToolCall?: (toolCall: ToolCall) => void;
     }
     ```
   - Returns:
     ```typescript
     {
       messages: Message[];
       sendMessage: (content: string, attachments?: Attachment[]) => Promise<void>;
       isLoading: boolean;
       isAIStreaming: boolean;
       currentStreamContent: string;
       toolCalls: ToolCall[];
       error: Error | null;
     }
     ```

2. **useConvexConversations** (useConvexConversations.ts):
   - Hook for listing/managing conversations
   - Returns: conversations[], createConversation(), deleteConversation()

3. **useConvexAgentStatus** (useConvexAgentStatus.ts):
   - Hook for agent status (is agent thinking, executing tools, etc.)
   - Props: conversationId
   - Returns: { status, currentAction, progress }

Note: These hooks define the INTERFACE. Actual Convex queries/mutations
should be implemented in the consuming app's convex/ folder, not in this package.
The hooks will accept query/mutation references as props.
</convex_integration>
</requirements>

<implementation>
<file_structure>
```
src/
├── ai/
│   ├── index.ts
│   ├── types.ts
│   ├── providers.ts         # Pre-configured AI providers
│   ├── AIProvider.tsx       # Context provider
│   ├── useAI.ts
│   ├── streaming/
│   │   ├── index.ts
│   │   ├── StreamingMessage.tsx
│   │   ├── useStreamingMessage.ts
│   │   └── StreamingIndicator.tsx
│   └── tools/
│       ├── index.ts
│       ├── ToolCallIndicator.tsx
│       ├── ToolResultDisplay.tsx
│       ├── ToolCallList.tsx
│       └── useToolExecution.ts
├── hooks/
│   ├── index.ts
│   └── convex/
│       ├── index.ts
│       ├── useConvexChat.ts
│       ├── useConvexConversations.ts
│       └── useConvexAgentStatus.ts
```
</file_structure>

<streaming_patterns>
Follow Convex Agent recommended patterns:
- Use Convex subscriptions for real-time message updates
- Handle partial content updates efficiently
- Buffer rapid updates to avoid render thrashing
- Proper cleanup on unmount
</streaming_patterns>

<error_handling>
- Network errors: Show retry option
- Streaming interruption: Partial content preserved
- Tool execution failure: Clear error display with retry
- Rate limiting: Informative message to user
</error_handling>

<type_safety>
- All Convex operations should be fully typed
- Use generic hooks that accept Convex function references
- Provide utility types for users to extend
</type_safety>
</implementation>

<output>
Create all AI integration files:
- `./src/ai/types.ts` - AI type definitions
- `./src/ai/providers.ts` - Pre-configured providers
- `./src/ai/AIProvider.tsx` - Context provider
- `./src/ai/useAI.ts` - AI hook
- `./src/ai/streaming/*.tsx` - Streaming components
- `./src/ai/tools/*.tsx` - Tool components
- `./src/hooks/convex/*.ts` - Convex hooks
- Update exports in all index.ts files
</output>

<verification>
Before completing:
- [ ] TypeScript compiles without errors
- [ ] AIProvider context works correctly
- [ ] StreamingMessage displays streaming content
- [ ] ToolCallIndicator shows all tool states
- [ ] useConvexChat hook interface is complete
- [ ] All hooks are properly typed
- [ ] Error states are handled gracefully
- [ ] Components integrate with existing chat components
</verification>

<success_criteria>
- AI provider abstraction is model-agnostic
- Streaming components handle real-time updates smoothly
- Tool execution UI is informative and non-intrusive
- Convex hooks provide clean interface for integration
- Error handling is comprehensive
- Types are fully exported for consumers
- Documentation explains how to connect to Convex backend
</success_criteria>
