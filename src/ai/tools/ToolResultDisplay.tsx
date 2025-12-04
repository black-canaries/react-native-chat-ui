/**
 * ToolResultDisplay Component
 *
 * Displays the result of a tool call execution
 */

import React, { memo, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Box } from '../../components/base/Box';
import { Text } from '../../components/base/Text';
import { Icon } from '../../components/base/Icon';
import { Pressable } from '../../components/base/Pressable';
import type { ToolResult } from '../../types/tool';

export interface ToolResultDisplayProps {
  /** Tool execution result */
  toolResult: ToolResult;
  /** Whether result is initially collapsed */
  collapsed?: boolean;
  /** Maximum height for result display */
  maxHeight?: number;
}

/**
 * Format result data for display
 */
function formatResult(result: unknown): string {
  if (result === null || result === undefined) {
    return 'No result';
  }

  if (typeof result === 'string') {
    return result;
  }

  if (typeof result === 'number' || typeof result === 'boolean') {
    return String(result);
  }

  // JSON stringify with pretty print
  try {
    return JSON.stringify(result, null, 2);
  } catch {
    return String(result);
  }
}

/**
 * Check if result is likely JSON
 */
function isJsonResult(result: unknown): boolean {
  return (
    typeof result === 'object' &&
    result !== null &&
    !(typeof result === 'string')
  );
}

/**
 * ToolResultDisplay Component
 *
 * Displays the result of a tool call with optional collapsing
 * for long results. Supports both success and error states.
 *
 * @example
 * ```tsx
 * function ToolCallWithResult({ toolCall, result }) {
 *   return (
 *     <Box>
 *       <ToolCallIndicator toolCall={toolCall} />
 *       {result && (
 *         <ToolResultDisplay
 *           toolResult={result}
 *           collapsed
 *         />
 *       )}
 *     </Box>
 *   );
 * }
 * ```
 */
export const ToolResultDisplay = memo<ToolResultDisplayProps>(
  ({ toolResult, collapsed = false, maxHeight = 300 }) => {
    const [isCollapsed, setIsCollapsed] = useState(collapsed);
    const hasError = !!toolResult.error;

    const displayContent = hasError
      ? toolResult.error!.message
      : formatResult(toolResult.result);

    const isJson = !hasError && isJsonResult(toolResult.result);
    const isLongContent = displayContent.length > 500;

    return (
      <Box style={styles.container}>
        {/* Header */}
        <Pressable
          onPress={
            isLongContent ? () => setIsCollapsed(!isCollapsed) : undefined
          }
          style={styles.header}
          disabled={!isLongContent}
          accessibilityLabel="Tool result"
          accessibilityHint={
            isLongContent
              ? `Tap to ${isCollapsed ? 'expand' : 'collapse'} result`
              : undefined
          }
        >
          <Icon
            name={hasError ? 'close-circle' : 'checkmark-circle'}
            size="sm"
            color={hasError ? 'error' : 'success'}
          />
          <Text
            size="sm"
            weight="medium"
            color={hasError ? 'error' : 'success'}
          >
            {hasError ? 'Error' : 'Result'}
          </Text>
          {isLongContent && (
            <Icon
              name={isCollapsed ? 'chevron-down' : 'chevron-up'}
              size="sm"
              color="textSecondary"
            />
          )}
        </Pressable>

        {/* Error details */}
        {hasError && toolResult.error!.code && (
          <Text size="xs" color="textSecondary" style={styles.errorCode}>
            Code: {toolResult.error!.code}
          </Text>
        )}

        {/* Result content */}
        {!isCollapsed && (
          <Box
            style={[
              styles.content,
              hasError && styles.errorContent,
              { maxHeight: isLongContent ? maxHeight : undefined },
            ]}
          >
            <Text
              size="sm"
              color={hasError ? 'error' : 'text'}
              style={isJson && styles.jsonText}
            >
              {displayContent}
            </Text>
          </Box>
        )}

        {/* Error details */}
        {hasError && toolResult.error!.details && !isCollapsed && (
          <Box style={styles.errorDetails}>
            <Text size="xs" color="textSecondary" weight="medium">
              Details:
            </Text>
            <Text size="xs" color="textSecondary" style={styles.jsonText}>
              {JSON.stringify(toolResult.error!.details, null, 2)}
            </Text>
          </Box>
        )}

        {/* Timestamp */}
        <Text size="xs" color="textSecondary" style={styles.timestamp}>
          {toolResult.timestamp.toLocaleTimeString()}
        </Text>
      </Box>
    );
  }
);

ToolResultDisplay.displayName = 'ToolResultDisplay';

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    padding: 12,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  content: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 4,
    padding: 12,
    overflow: 'scroll',
  },
  errorContent: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  jsonText: {
    fontFamily: 'monospace',
  },
  errorCode: {
    fontFamily: 'monospace',
    marginTop: -4,
  },
  errorDetails: {
    gap: 4,
  },
  timestamp: {
    fontStyle: 'italic',
    marginTop: 4,
  },
});
