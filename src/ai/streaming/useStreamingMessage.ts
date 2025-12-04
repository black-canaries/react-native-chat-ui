/**
 * useStreamingMessage Hook
 *
 * Hook for managing streaming message state with buffering
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import type { StreamState } from '../../types/ai';

export interface StreamingMessageState {
  /** Current accumulated content */
  content: string;
  /** Whether currently streaming */
  isStreaming: boolean;
  /** Whether stream is complete */
  isComplete: boolean;
  /** Error that occurred during streaming */
  error?: {
    message: string;
    code?: string;
  };
}

export interface StreamUpdate {
  /** New content delta */
  delta?: string;
  /** Full content (replaces current) */
  content?: string;
  /** Stream state */
  state: StreamState;
  /** Error information */
  error?: {
    message: string;
    code?: string;
  };
}

/**
 * Hook for streaming message state with buffering
 *
 * Buffers rapid updates to prevent render thrashing and provides
 * smooth streaming experience.
 *
 * @param subscription - Generic subscription object that provides stream updates
 * @returns Streaming message state
 *
 * @example
 * ```tsx
 * function AIResponse({ conversationId }) {
 *   const streamData = useConvexSubscription(
 *     api.chat.streamMessage,
 *     { conversationId }
 *   );
 *
 *   const { content, isStreaming, isComplete, error } = useStreamingMessage(streamData);
 *
 *   return (
 *     <StreamingMessage
 *       content={content}
 *       isComplete={isComplete}
 *       error={error}
 *     />
 *   );
 * }
 * ```
 */
export function useStreamingMessage(
  update: StreamUpdate | null | undefined
): StreamingMessageState {
  const [state, setState] = useState<StreamingMessageState>({
    content: '',
    isStreaming: false,
    isComplete: false,
    error: undefined,
  });

  // Buffer for rapid updates
  const bufferRef = useRef<string>('');
  const flushTimeoutRef = useRef<NodeJS.Timeout>();

  // Flush buffered content to state
  const flush = useCallback(() => {
    if (bufferRef.current) {
      setState((prev) => ({
        ...prev,
        content: prev.content + bufferRef.current,
      }));
      bufferRef.current = '';
    }
  }, []);

  // Process stream updates
  useEffect(() => {
    if (!update) return;

    const { delta, content, state: streamState, error } = update;

    // Handle error state
    if (streamState === 'error') {
      // Flush any buffered content before showing error
      flush();

      setState((prev) => ({
        ...prev,
        isStreaming: false,
        isComplete: false,
        error: error || {
          message: 'An error occurred during streaming',
        },
      }));
      return;
    }

    // Handle complete state
    if (streamState === 'complete') {
      // Flush any remaining buffered content
      flush();

      setState((prev) => ({
        ...prev,
        isStreaming: false,
        isComplete: true,
        error: undefined,
      }));
      return;
    }

    // Handle streaming state
    if (streamState === 'streaming') {
      setState((prev) => ({
        ...prev,
        isStreaming: true,
        isComplete: false,
        error: undefined,
      }));

      // Handle full content replacement
      if (content !== undefined) {
        bufferRef.current = '';
        setState((prev) => ({
          ...prev,
          content,
        }));
        return;
      }

      // Handle delta update
      if (delta) {
        bufferRef.current += delta;

        // Clear existing timeout
        if (flushTimeoutRef.current) {
          clearTimeout(flushTimeoutRef.current);
        }

        // Buffer updates for ~16ms (one frame) to prevent render thrashing
        flushTimeoutRef.current = setTimeout(() => {
          flush();
        }, 16);
      }
    }
  }, [update, flush]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (flushTimeoutRef.current) {
        clearTimeout(flushTimeoutRef.current);
      }
    };
  }, []);

  return state;
}

/**
 * Simple version without buffering for less frequent updates
 *
 * @param update - Stream update
 * @returns Streaming message state
 */
export function useStreamingMessageSimple(
  update: StreamUpdate | null | undefined
): StreamingMessageState {
  const [state, setState] = useState<StreamingMessageState>({
    content: '',
    isStreaming: false,
    isComplete: false,
    error: undefined,
  });

  useEffect(() => {
    if (!update) return;

    const { delta, content, state: streamState, error } = update;

    setState((prev) => {
      let newContent = prev.content;

      if (content !== undefined) {
        newContent = content;
      } else if (delta) {
        newContent = prev.content + delta;
      }

      return {
        content: newContent,
        isStreaming: streamState === 'streaming',
        isComplete: streamState === 'complete',
        error: streamState === 'error' ? error : undefined,
      };
    });
  }, [update]);

  return state;
}
