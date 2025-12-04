/**
 * useToolExecution Hook
 *
 * Hook for managing tool execution state
 */

import { useEffect, useState, useCallback } from 'react';
import type { ToolCall, ToolResult } from '../../types/tool';

export interface ToolExecutionHookState {
  /** All tool calls */
  toolCalls: readonly ToolCall[];
  /** Whether any tool is currently executing */
  isExecuting: boolean;
  /** Map of tool call IDs to their results */
  results: ReadonlyMap<string, ToolResult>;
  /** Total execution time in milliseconds */
  totalExecutionTime: number;
}

export interface ToolExecutionUpdate {
  /** Updated tool calls */
  toolCalls?: readonly ToolCall[];
  /** New or updated tool results */
  results?: readonly ToolResult[];
}

/**
 * Hook for managing tool execution state
 *
 * Provides state management for tool calls and their results,
 * including execution status tracking and timing.
 *
 * @param update - Tool execution update from subscription
 * @returns Tool execution state
 *
 * @example
 * ```tsx
 * function MessageWithTools({ messageId }) {
 *   const toolUpdate = useConvexSubscription(
 *     api.tools.watchToolExecution,
 *     { messageId }
 *   );
 *
 *   const { toolCalls, isExecuting, results } = useToolExecution(toolUpdate);
 *
 *   return (
 *     <Box>
 *       <ToolCallList
 *         toolCalls={toolCalls}
 *         results={results}
 *       />
 *       {isExecuting && <Text>Executing tools...</Text>}
 *     </Box>
 *   );
 * }
 * ```
 */
export function useToolExecution(
  update: ToolExecutionUpdate | null | undefined
): ToolExecutionHookState {
  const [toolCalls, setToolCalls] = useState<readonly ToolCall[]>([]);
  const [results, setResults] = useState<ReadonlyMap<string, ToolResult>>(
    new Map()
  );
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);

  // Process updates
  useEffect(() => {
    if (!update) return;

    // Update tool calls
    if (update.toolCalls) {
      setToolCalls(update.toolCalls);

      // Track start time (first tool call)
      if (update.toolCalls.length > 0 && !startTime) {
        setStartTime(new Date());
      }

      // Check if all tools are completed or failed
      const allComplete = update.toolCalls.every(
        (tc) => tc.status === 'completed' || tc.status === 'failed'
      );

      if (allComplete && !endTime) {
        setEndTime(new Date());
      }
    }

    // Update results
    if (update.results) {
      setResults((prev) => {
        const newMap = new Map(prev);
        update.results!.forEach((result) => {
          newMap.set(result.callId, result);
        });
        return newMap;
      });
    }
  }, [update, startTime, endTime]);

  // Calculate if any tool is executing
  const isExecuting = toolCalls.some(
    (tc) => tc.status === 'pending' || tc.status === 'running'
  );

  // Calculate total execution time
  const totalExecutionTime =
    startTime && endTime
      ? endTime.getTime() - startTime.getTime()
      : startTime
        ? Date.now() - startTime.getTime()
        : 0;

  return {
    toolCalls,
    isExecuting,
    results,
    totalExecutionTime,
  };
}

/**
 * Hook to track a single tool call
 *
 * @param toolCallId - ID of tool call to track
 * @param update - Tool execution update
 * @returns Single tool call and its result
 */
export function useSingleToolExecution(
  toolCallId: string,
  update: ToolExecutionUpdate | null | undefined
): {
  toolCall: ToolCall | null;
  result: ToolResult | null;
  isExecuting: boolean;
} {
  const [toolCall, setToolCall] = useState<ToolCall | null>(null);
  const [result, setResult] = useState<ToolResult | null>(null);

  useEffect(() => {
    if (!update) return;

    // Find matching tool call
    if (update.toolCalls) {
      const foundCall = update.toolCalls.find((tc) => tc.id === toolCallId);
      if (foundCall) {
        setToolCall(foundCall);
      }
    }

    // Find matching result
    if (update.results) {
      const foundResult = update.results.find((r) => r.callId === toolCallId);
      if (foundResult) {
        setResult(foundResult);
      }
    }
  }, [update, toolCallId]);

  const isExecuting =
    toolCall?.status === 'pending' || toolCall?.status === 'running';

  return {
    toolCall,
    result,
    isExecuting,
  };
}

/**
 * Hook to filter tool calls by status
 *
 * @param state - Tool execution state
 * @param status - Status to filter by
 * @returns Filtered tool calls
 */
export function useToolCallsByStatus(
  state: ToolExecutionHookState,
  status: ToolCall['status']
): readonly ToolCall[] {
  return useCallback(() => {
    return state.toolCalls.filter((tc) => tc.status === status);
  }, [state.toolCalls, status])();
}
