/**
 * ToolCallIndicator Component
 *
 * Inline indicator showing tool being called with status
 */

import React, { memo, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Box } from '../../components/base/Box';
import { Text } from '../../components/base/Text';
import { Icon } from '../../components/base/Icon';
import { Pressable } from '../../components/base/Pressable';
import type { ToolCall, ToolExecutionState } from '../../types/tool';

export interface ToolCallIndicatorProps {
  /** Tool call data */
  toolCall: ToolCall;
  /** Current execution status */
  status?: ToolExecutionState;
  /** Whether to show parameters */
  showParameters?: boolean;
  /** Whether indicator is expandable */
  expandable?: boolean;
}

/**
 * Animated spinner for running state
 */
const Spinner = memo(() => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: 1000 }), -1, false);
  }, [rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Icon name="sync" size="sm" color="primary" />
    </Animated.View>
  );
});

Spinner.displayName = 'Spinner';

/**
 * Status icon based on execution state
 */
const StatusIcon = memo<{ status: ToolExecutionState }>(({ status }) => {
  switch (status) {
    case 'pending':
      return <Icon name="time" size="sm" color="textSecondary" />;
    case 'running':
      return <Spinner />;
    case 'completed':
      return <Icon name="checkmark-circle" size="sm" color="success" />;
    case 'failed':
      return <Icon name="alert-circle" size="sm" color="error" />;
  }
});

StatusIcon.displayName = 'StatusIcon';

/**
 * Format duration in milliseconds to human readable
 */
function formatDuration(startTime: Date, endTime?: Date): string {
  const end = endTime || new Date();
  const duration = end.getTime() - startTime.getTime();

  if (duration < 1000) {
    return `${duration}ms`;
  }

  const seconds = Math.floor(duration / 1000);
  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

/**
 * ToolCallIndicator Component
 *
 * Displays an inline indicator showing a tool being called,
 * its execution status, and optionally its parameters.
 *
 * @example
 * ```tsx
 * function MessageTools({ message }) {
 *   return (
 *     <>
 *       {message.toolCalls?.map(toolCall => (
 *         <ToolCallIndicator
 *           key={toolCall.id}
 *           toolCall={toolCall}
 *           status={toolCall.status}
 *           expandable
 *         />
 *       ))}
 *     </>
 *   );
 * }
 * ```
 */
export const ToolCallIndicator = memo<ToolCallIndicatorProps>(
  ({ toolCall, status, showParameters = false, expandable = true }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [endTime, setEndTime] = useState<Date>();

    const executionStatus = status || toolCall.status;

    // Update end time when status changes to completed or failed
    useEffect(() => {
      if (executionStatus === 'completed' || executionStatus === 'failed') {
        setEndTime(new Date());
      }
    }, [executionStatus]);

    const canExpand = expandable && Object.keys(toolCall.arguments).length > 0;
    const shouldShowParams = showParameters || isExpanded;

    const duration = formatDuration(toolCall.timestamp, endTime);

    return (
      <Box style={styles.container}>
        <Pressable
          onPress={canExpand ? () => setIsExpanded(!isExpanded) : undefined}
          style={[
            styles.header,
            !canExpand && styles.headerNonExpandable,
          ]}
          disabled={!canExpand}
          accessibilityLabel={`Tool call: ${toolCall.name}`}
          accessibilityHint={canExpand ? 'Tap to expand parameters' : undefined}
        >
          <StatusIcon status={executionStatus} />
          <Box style={styles.headerContent}>
            <Text size="sm" weight="medium" color="text">
              {toolCall.name}
            </Text>
            <Text size="xs" color="textSecondary">
              {executionStatus === 'running' ? 'Running' : duration}
            </Text>
          </Box>
          {canExpand && (
            <Icon
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              size="sm"
              color="textSecondary"
            />
          )}
        </Pressable>

        {/* Parameters (expandable) */}
        {shouldShowParams && (
          <Box style={styles.parametersContainer}>
            <Text size="xs" color="textSecondary" weight="medium">
              Parameters:
            </Text>
            <Box style={styles.parametersContent}>
              <Text size="xs" color="textSecondary" style={styles.parametersJson}>
                {JSON.stringify(toolCall.arguments, null, 2)}
              </Text>
            </Box>
          </Box>
        )}
      </Box>
    );
  }
);

ToolCallIndicator.displayName = 'ToolCallIndicator';

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  headerNonExpandable: {
    opacity: 1,
  },
  headerContent: {
    flex: 1,
    gap: 2,
  },
  parametersContainer: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    gap: 6,
  },
  parametersContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 4,
    padding: 8,
  },
  parametersJson: {
    fontFamily: 'monospace',
  },
});
