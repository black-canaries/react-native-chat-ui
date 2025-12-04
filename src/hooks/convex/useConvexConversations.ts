/**
 * useConvexConversations Hook
 *
 * Hook for listing and managing conversations with Convex
 */

import { useState, useCallback, useMemo } from 'react';
import type { Conversation } from '../../types/conversation';

/**
 * Generic Convex function reference type
 */
export type ConvexFunctionReference = any;

/**
 * Configuration for conversations hook
 */
export interface UseConvexConversationsConfig<TConversation = Conversation> {
  /** Convex query to list conversations */
  listQuery: ConvexFunctionReference;
  /** Query arguments for filtering/sorting */
  queryArgs?: Record<string, any>;
  /** Convex mutation to create conversation */
  createMutation?: ConvexFunctionReference;
  /** Convex mutation to delete conversation */
  deleteMutation?: ConvexFunctionReference;
  /** Convex mutation to update conversation */
  updateMutation?: ConvexFunctionReference;
  /** Optional: Transform conversation from Convex format */
  transformConversation?: (conversation: any) => TConversation;
  /** Optional: Error handler */
  onError?: (error: Error) => void;
}

/**
 * Conversations state
 */
export interface ConvexConversationsState<TConversation = Conversation> {
  /** List of conversations */
  conversations: readonly TConversation[];
  /** Whether conversations are loading */
  isLoading: boolean;
  /** Error state */
  error: Error | null;
}

/**
 * Conversation actions
 */
export interface ConvexConversationsActions {
  /** Create a new conversation */
  createConversation: (params: {
    title?: string;
    type?: 'direct' | 'group' | 'ai';
    metadata?: Record<string, any>;
  }) => Promise<string | null>;
  /** Delete a conversation */
  deleteConversation: (conversationId: string) => Promise<void>;
  /** Update conversation metadata */
  updateConversation: (
    conversationId: string,
    updates: {
      title?: string;
      metadata?: Record<string, any>;
    }
  ) => Promise<void>;
  /** Refresh conversations list */
  refresh: () => void;
}

/**
 * Hook for listing and managing conversations
 *
 * Provides a generic interface for conversation management with Convex.
 * Consumers pass their own Convex function references.
 *
 * @example
 * ```tsx
 * import { useQuery, useMutation } from 'convex/react';
 * import { api } from '../convex/_generated/api';
 *
 * function ConversationsList() {
 *   const {
 *     conversations,
 *     isLoading,
 *     createConversation,
 *     deleteConversation,
 *   } = useConvexConversations({
 *     listQuery: useQuery(api.conversations.list, {}),
 *     createMutation: useMutation(api.conversations.create),
 *     deleteMutation: useMutation(api.conversations.delete),
 *   });
 *
 *   const handleNewChat = async () => {
 *     const id = await createConversation({ type: 'ai' });
 *     // Navigate to new conversation
 *   };
 *
 *   return (
 *     <FlatList
 *       data={conversations}
 *       renderItem={({ item }) => (
 *         <ConversationItem
 *           conversation={item}
 *           onDelete={() => deleteConversation(item.id)}
 *         />
 *       )}
 *     />
 *   );
 * }
 * ```
 */
export function useConvexConversations<TConversation = Conversation>(
  config: UseConvexConversationsConfig<TConversation>
): ConvexConversationsState<TConversation> & ConvexConversationsActions {
  const {
    listQuery,
    createMutation,
    deleteMutation,
    updateMutation,
    transformConversation,
    onError,
  } = config;

  const [error, setError] = useState<Error | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Parse conversations from query result
  const conversations = useMemo(() => {
    // If query returns array directly
    if (Array.isArray(listQuery)) {
      return listQuery.map((conv) =>
        transformConversation ? transformConversation(conv) : conv
      ) as TConversation[];
    }

    // If query returns undefined (loading)
    if (listQuery === undefined) {
      return [];
    }

    // If query returns object with conversations property
    if (listQuery && 'conversations' in listQuery) {
      const convs = (listQuery as any).conversations;
      return (convs || []).map((conv: any) =>
        transformConversation ? transformConversation(conv) : conv
      ) as TConversation[];
    }

    return [];
  }, [listQuery, transformConversation, refreshKey]);

  // Create conversation
  const createConversation = useCallback(
    async (params: {
      title?: string;
      type?: 'direct' | 'group' | 'ai';
      metadata?: Record<string, any>;
    }): Promise<string | null> => {
      try {
        setError(null);

        if (!createMutation) {
          throw new Error('createMutation not provided');
        }

        // Call Convex mutation
        // NOTE: Return type depends on consumer's mutation
        let result: any;
        if (typeof createMutation === 'function') {
          result = await createMutation(params);
        }

        // Extract conversation ID from result
        // Common patterns: string, { id: string }, { conversationId: string }
        if (typeof result === 'string') {
          return result;
        }
        if (result && typeof result === 'object') {
          return result.id || result.conversationId || null;
        }

        return null;
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to create conversation');
        setError(error);
        if (onError) {
          onError(error);
        }
        return null;
      }
    },
    [createMutation, onError]
  );

  // Delete conversation
  const deleteConversation = useCallback(
    async (conversationId: string): Promise<void> => {
      try {
        setError(null);

        if (!deleteMutation) {
          throw new Error('deleteMutation not provided');
        }

        // Call Convex mutation
        if (typeof deleteMutation === 'function') {
          await deleteMutation({ conversationId });
        }
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to delete conversation');
        setError(error);
        if (onError) {
          onError(error);
        }
        throw error;
      }
    },
    [deleteMutation, onError]
  );

  // Update conversation
  const updateConversation = useCallback(
    async (
      conversationId: string,
      updates: {
        title?: string;
        metadata?: Record<string, any>;
      }
    ): Promise<void> => {
      try {
        setError(null);

        if (!updateMutation) {
          throw new Error('updateMutation not provided');
        }

        // Call Convex mutation
        if (typeof updateMutation === 'function') {
          await updateMutation({ conversationId, ...updates });
        }
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to update conversation');
        setError(error);
        if (onError) {
          onError(error);
        }
        throw error;
      }
    },
    [updateMutation, onError]
  );

  // Refresh conversations
  const refresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  return {
    // State
    conversations,
    isLoading: listQuery === undefined,
    error,
    // Actions
    createConversation,
    deleteConversation,
    updateConversation,
    refresh,
  };
}

/**
 * Hook for a single conversation
 *
 * @example
 * ```tsx
 * function ConversationDetail({ conversationId }) {
 *   const { conversation, isLoading } = useConvexConversation({
 *     getQuery: useQuery(api.conversations.get, { conversationId }),
 *   });
 *
 *   if (isLoading) return <Loading />;
 *   if (!conversation) return <NotFound />;
 *
 *   return <ConversationView conversation={conversation} />;
 * }
 * ```
 */
export function useConvexConversation<TConversation = Conversation>(config: {
  getQuery: ConvexFunctionReference;
  transformConversation?: (conversation: any) => TConversation;
}): {
  conversation: TConversation | null;
  isLoading: boolean;
} {
  const { getQuery, transformConversation } = config;

  const conversation = useMemo(() => {
    if (getQuery === undefined) {
      return null;
    }

    if (!getQuery) {
      return null;
    }

    return transformConversation ? transformConversation(getQuery) : (getQuery as TConversation);
  }, [getQuery, transformConversation]);

  return {
    conversation,
    isLoading: getQuery === undefined,
  };
}
