/**
 * useConvexChat Hook
 *
 * Main hook for Convex-backed chat with AI streaming and tool execution
 */

import { useState, useCallback, useMemo } from 'react';
import type { Message } from '../../types/message';
import type { ToolCall } from '../../types/tool';

/**
 * Generic Convex function reference type
 * Consumers will pass their actual Convex function references
 */
export type ConvexFunctionReference = any;

/**
 * Configuration for Convex chat hook
 */
export interface UseConvexChatConfig<TMessage = Message> {
  /** Convex query function to fetch messages */
  messagesQuery: ConvexFunctionReference;
  /** Query arguments (e.g., conversationId) */
  queryArgs: Record<string, any>;
  /** Convex mutation to send message */
  sendMessageMutation: ConvexFunctionReference;
  /** Optional: Convex subscription for streaming updates */
  streamingSubscription?: ConvexFunctionReference;
  /** Optional: Transform messages from Convex format */
  transformMessage?: (message: any) => TMessage;
  /** Optional: Error handler */
  onError?: (error: Error) => void;
}

/**
 * Convex chat state
 */
export interface ConvexChatState<TMessage = Message> {
  /** All messages in conversation */
  messages: readonly TMessage[];
  /** Whether messages are loading */
  isLoading: boolean;
  /** Whether AI is currently streaming */
  isAIStreaming: boolean;
  /** Current streaming content (if any) */
  currentStreamContent: string;
  /** Active tool calls */
  toolCalls: readonly ToolCall[];
  /** Error state */
  error: Error | null;
}

/**
 * Convex chat actions
 */
export interface ConvexChatActions {
  /** Send a new message */
  sendMessage: (content: string, attachments?: any[]) => Promise<void>;
  /** Regenerate last AI message */
  regenerateLastMessage: () => Promise<void>;
  /** Retry failed message */
  retryMessage: (messageId: string) => Promise<void>;
  /** Cancel ongoing stream */
  cancelStream: () => void;
}

/**
 * Main hook for Convex-backed chat
 *
 * This hook provides a GENERIC interface for working with Convex.
 * Consumers pass their own Convex function references.
 *
 * @example
 * ```tsx
 * import { useQuery, useMutation } from 'convex/react';
 * import { api } from '../convex/_generated/api';
 *
 * function Chat({ conversationId }) {
 *   const {
 *     messages,
 *     sendMessage,
 *     isLoading,
 *     isAIStreaming,
 *     currentStreamContent,
 *   } = useConvexChat({
 *     messagesQuery: useQuery(api.chat.getMessages, { conversationId }),
 *     queryArgs: { conversationId },
 *     sendMessageMutation: useMutation(api.chat.sendMessage),
 *     streamingSubscription: useQuery(api.chat.streamResponse, { conversationId }),
 *   });
 *
 *   return (
 *     <ChatContainer
 *       messages={messages}
 *       onSendMessage={sendMessage}
 *       isLoading={isLoading}
 *     />
 *   );
 * }
 * ```
 */
export function useConvexChat<TMessage = Message>(
  config: UseConvexChatConfig<TMessage>
): ConvexChatState<TMessage> & ConvexChatActions {
  const {
    messagesQuery,
    sendMessageMutation,
    streamingSubscription,
    transformMessage,
    onError,
  } = config;

  // Local state for optimistic updates and streaming
  const [optimisticMessages, setOptimisticMessages] = useState<TMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Parse messages from query result
  // NOTE: Actual implementation depends on how consumer's Convex query returns data
  const messages = useMemo(() => {
    // If query returns data directly
    if (Array.isArray(messagesQuery)) {
      return messagesQuery.map((msg) =>
        transformMessage ? transformMessage(msg) : msg
      ) as TMessage[];
    }

    // If query returns undefined (loading)
    if (messagesQuery === undefined) {
      return optimisticMessages;
    }

    // If query returns object with messages property
    if (messagesQuery && 'messages' in messagesQuery) {
      const msgs = (messagesQuery as any).messages;
      return (msgs || []).map((msg: any) =>
        transformMessage ? transformMessage(msg) : msg
      ) as TMessage[];
    }

    return optimisticMessages;
  }, [messagesQuery, optimisticMessages, transformMessage]);

  // Parse streaming state
  const streamingState = useMemo(() => {
    if (!streamingSubscription) {
      return {
        isStreaming: false,
        content: '',
        toolCalls: [] as ToolCall[],
      };
    }

    // Handle streaming subscription data
    if (streamingSubscription && typeof streamingSubscription === 'object') {
      return {
        isStreaming: (streamingSubscription as any).isStreaming ?? false,
        content: (streamingSubscription as any).content ?? '',
        toolCalls: (streamingSubscription as any).toolCalls ?? [],
      };
    }

    return {
      isStreaming: false,
      content: '',
      toolCalls: [] as ToolCall[],
    };
  }, [streamingSubscription]);

  // Send message action
  const sendMessage = useCallback(
    async (content: string, attachments?: any[]) => {
      try {
        setIsLoading(true);
        setError(null);

        // Create optimistic message
        const optimisticMsg = {
          id: `optimistic-${Date.now()}`,
          content,
          sender: { type: 'user' as const },
          timestamp: new Date(),
          status: 'sending' as const,
        } as unknown as TMessage;

        setOptimisticMessages((prev) => [...prev, optimisticMsg]);

        // Call Convex mutation
        // NOTE: Actual implementation depends on consumer's mutation signature
        if (typeof sendMessageMutation === 'function') {
          await sendMessageMutation({
            content,
            attachments,
          });
        }

        // Clear optimistic messages after successful send
        setOptimisticMessages([]);
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to send message');
        setError(error);
        if (onError) {
          onError(error);
        }
        // Remove optimistic message on error
        setOptimisticMessages([]);
      } finally {
        setIsLoading(false);
      }
    },
    [sendMessageMutation, onError]
  );

  // Regenerate last message
  const regenerateLastMessage = useCallback(async () => {
    // Implementation depends on backend
    console.warn('regenerateLastMessage not implemented');
  }, []);

  // Retry failed message
  const retryMessage = useCallback(async (_messageId: string) => {
    // Implementation depends on backend
    console.warn('retryMessage not implemented');
  }, []);

  // Cancel stream
  const cancelStream = useCallback(() => {
    // Implementation depends on backend
    console.warn('cancelStream not implemented');
  }, []);

  return {
    // State
    messages,
    isLoading: isLoading || messagesQuery === undefined,
    isAIStreaming: streamingState.isStreaming,
    currentStreamContent: streamingState.content,
    toolCalls: streamingState.toolCalls,
    error,
    // Actions
    sendMessage,
    regenerateLastMessage,
    retryMessage,
    cancelStream,
  };
}
