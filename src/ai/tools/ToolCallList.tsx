/**
 * ToolCallList Component
 *
 * List of tool calls within a message with timing information
 */

import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { Box } from '../../components/base/Box';
import { Text } from '../../components/base/Text';
import type { ToolCall, ToolResult } from '../../types/tool';
import { ToolCallIndicator } from './ToolCallIndicator';
import { ToolResultDisplay } from './ToolResultDisplay';

export interface ToolCallListProps {
  /** Array of tool calls */
  toolCalls: readonly ToolCall[];
  /** Map of tool call IDs to their results */
  results?: ReadonlyMap<string, ToolResult>;
  /** Whether to show timing information */
  showTiming?: boolean;
  /** Whether tool call indicators are expandable */
  expandable?: boolean;
}

/**
 * Group tool calls by status
 */
function groupToolCallsByStatus(toolCalls: readonly ToolCall[]) {
  const groups = {
    pending: [] as ToolCall[],
    running: [] as ToolCall[],
    completed: [] as ToolCall[],
    failed: [] as ToolCall[],
  };

  toolCalls.forEach((toolCall) => {
    groups[toolCall.status].push(toolCall);
  });

  return groups;
}

/**
 * Calculate total execution time
 */
function calculateTotalTime(toolCalls: readonly ToolCall[]): number {
  if (toolCalls.length === 0) return 0;

  const sortedCalls = [...toolCalls].sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
  );

  const firstCall = sortedCalls[0];
  const lastCall = sortedCalls[sortedCalls.length - 1];

  return lastCall.timestamp.getTime() - firstCall.timestamp.getTime();
}

/**
 * Format timing in milliseconds
 */
function formatTiming(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`;
  }

  const seconds = Math.floor(ms / 1000);
  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

/**
 * ToolCallList Component
 *
 * Displays a list of tool calls in a grouped, sequential format
 * with optional timing information and results.
 *
 * @example
 * ```tsx
 * function MessageWithTools({ message, toolResults }) {
 *   if (!message.toolCalls || message.toolCalls.length === 0) {
 *     return <MessageContent content={message.content} />;
 *   }
 *
 *   return (
 *     <Box>
 *       <ToolCallList
 *         toolCalls={message.toolCalls}
 *         results={toolResults}
 *         showTiming
 *       />
 *       <MessageContent content={message.content} />
 *     </Box>
 *   );
 * }
 * ```
 */
export const ToolCallList = memo<ToolCallListProps>(
  ({ toolCalls, results, showTiming = true, expandable = true }) => {
    if (toolCalls.length === 0) {
      return null;
    }

    const groups = groupToolCallsByStatus(toolCalls);
    const totalTime = calculateTotalTime(toolCalls);
    const hasAnyCompleted =
      groups.completed.length > 0 || groups.failed.length > 0;

    return (
      <Box style={styles.container}>
        {/* Header with timing */}
        {showTiming && hasAnyCompleted && (
          <Box style={styles.header}>
            <Text size="sm" color="textSecondary" weight="medium">
              Tool Calls ({toolCalls.length})
            </Text>
            <Text size="xs" color="textSecondary">
              Total time: {formatTiming(totalTime)}
            </Text>
          </Box>
        )}

        {/* Running calls */}
        {groups.running.length > 0 && (
          <Box style={styles.section}>
            <Text size="xs" color="textSecondary" weight="medium">
              Running ({groups.running.length})
            </Text>
            <Box style={styles.toolCallsGroup}>
              {groups.running.map((toolCall) => (
                <ToolCallIndicator
                  key={toolCall.id}
                  toolCall={toolCall}
                  expandable={expandable}
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Pending calls */}
        {groups.pending.length > 0 && (
          <Box style={styles.section}>
            <Text size="xs" color="textSecondary" weight="medium">
              Pending ({groups.pending.length})
            </Text>
            <Box style={styles.toolCallsGroup}>
              {groups.pending.map((toolCall) => (
                <ToolCallIndicator
                  key={toolCall.id}
                  toolCall={toolCall}
                  expandable={expandable}
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Completed calls with results */}
        {groups.completed.length > 0 && (
          <Box style={styles.section}>
            <Text size="xs" color="success" weight="medium">
              Completed ({groups.completed.length})
            </Text>
            <Box style={styles.toolCallsGroup}>
              {groups.completed.map((toolCall) => {
                const result = results?.get(toolCall.id);
                return (
                  <Box key={toolCall.id} style={styles.toolCallWithResult}>
                    <ToolCallIndicator
                      toolCall={toolCall}
                      expandable={expandable}
                    />
                    {result && <ToolResultDisplay toolResult={result} collapsed />}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* Failed calls with errors */}
        {groups.failed.length > 0 && (
          <Box style={styles.section}>
            <Text size="xs" color="error" weight="medium">
              Failed ({groups.failed.length})
            </Text>
            <Box style={styles.toolCallsGroup}>
              {groups.failed.map((toolCall) => {
                const result = results?.get(toolCall.id);
                return (
                  <Box key={toolCall.id} style={styles.toolCallWithResult}>
                    <ToolCallIndicator
                      toolCall={toolCall}
                      expandable={expandable}
                    />
                    {result && <ToolResultDisplay toolResult={result} />}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </Box>
    );
  }
);

ToolCallList.displayName = 'ToolCallList';

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  section: {
    gap: 8,
  },
  toolCallsGroup: {
    gap: 8,
  },
  toolCallWithResult: {
    gap: 8,
  },
});
