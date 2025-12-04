/**
 * useConvexAgentStatus Hook
 *
 * Hook for tracking Convex Agent status and progress
 */

import { useMemo } from 'react';

/**
 * Generic Convex function reference type
 */
export type ConvexFunctionReference = any;

/**
 * Agent status types
 */
export type AgentStatus =
  | 'idle'
  | 'thinking'
  | 'processing'
  | 'executing_tool'
  | 'streaming'
  | 'complete'
  | 'error';

/**
 * Agent action types
 */
export interface AgentAction {
  /** Action type (e.g., 'tool_call', 'search', 'generate') */
  type: string;
  /** Human-readable description */
  description: string;
  /** Optional status */
  status?: 'pending' | 'running' | 'completed' | 'failed';
  /** Optional metadata */
  metadata?: Record<string, any>;
}

/**
 * Agent status information
 */
export interface AgentStatusInfo {
  /** Current status */
  status: AgentStatus;
  /** Current action being performed */
  currentAction?: AgentAction;
  /** Progress percentage (0-100) */
  progress?: number;
  /** Status message */
  message?: string;
  /** Timestamp of last update */
  lastUpdate?: Date;
  /** Error information if status is error */
  error?: {
    message: string;
    code?: string;
  };
}

/**
 * Configuration for agent status hook
 */
export interface UseConvexAgentStatusConfig {
  /** Conversation ID to track */
  conversationId: string;
  /** Convex query for agent status */
  statusQuery: ConvexFunctionReference;
  /** Optional: Transform status data */
  transformStatus?: (status: any) => AgentStatusInfo;
}

/**
 * Hook for tracking Convex Agent status
 *
 * Monitors the status and progress of a Convex Agent workflow,
 * including current actions and completion state.
 *
 * @example
 * ```tsx
 * import { useQuery } from 'convex/react';
 * import { api } from '../convex/_generated/api';
 *
 * function AgentStatusBar({ conversationId }) {
 *   const { status, currentAction, progress } = useConvexAgentStatus({
 *     conversationId,
 *     statusQuery: useQuery(api.agents.getStatus, { conversationId }),
 *   });
 *
 *   if (status === 'idle' || status === 'complete') {
 *     return null;
 *   }
 *
 *   return (
 *     <Box>
 *       <Text>{currentAction?.description || 'Processing...'}</Text>
 *       {progress !== undefined && (
 *         <ProgressBar value={progress} />
 *       )}
 *     </Box>
 *   );
 * }
 * ```
 */
export function useConvexAgentStatus(
  config: UseConvexAgentStatusConfig
): AgentStatusInfo {
  const { statusQuery, transformStatus } = config;

  const statusInfo = useMemo((): AgentStatusInfo => {
    // Handle loading state
    if (statusQuery === undefined) {
      return {
        status: 'idle',
      };
    }

    // Handle null/no status
    if (!statusQuery) {
      return {
        status: 'idle',
      };
    }

    // Apply custom transform if provided
    if (transformStatus) {
      return transformStatus(statusQuery);
    }

    // Default parsing of status object
    if (typeof statusQuery === 'object') {
      return {
        status: (statusQuery as any).status || 'idle',
        currentAction: (statusQuery as any).currentAction,
        progress: (statusQuery as any).progress,
        message: (statusQuery as any).message,
        lastUpdate: (statusQuery as any).lastUpdate
          ? new Date((statusQuery as any).lastUpdate)
          : undefined,
        error: (statusQuery as any).error,
      };
    }

    return {
      status: 'idle',
    };
  }, [statusQuery, transformStatus]);

  return statusInfo;
}

/**
 * Hook to check if agent is busy
 *
 * @example
 * ```tsx
 * function ChatInput({ conversationId }) {
 *   const isBusy = useAgentBusy({
 *     conversationId,
 *     statusQuery: useQuery(api.agents.getStatus, { conversationId }),
 *   });
 *
 *   return (
 *     <Input
 *       disabled={isBusy}
 *       placeholder={isBusy ? 'Agent is working...' : 'Type a message'}
 *     />
 *   );
 * }
 * ```
 */
export function useAgentBusy(
  config: UseConvexAgentStatusConfig
): boolean {
  const { status } = useConvexAgentStatus(config);

  return (
    status === 'thinking' ||
    status === 'processing' ||
    status === 'executing_tool' ||
    status === 'streaming'
  );
}

/**
 * Hook to get current agent action description
 *
 * @example
 * ```tsx
 * function AgentActivity({ conversationId }) {
 *   const activity = useAgentActivity({
 *     conversationId,
 *     statusQuery: useQuery(api.agents.getStatus, { conversationId }),
 *   });
 *
 *   if (!activity) return null;
 *
 *   return (
 *     <Box>
 *       <Spinner />
 *       <Text>{activity}</Text>
 *     </Box>
 *   );
 * }
 * ```
 */
export function useAgentActivity(
  config: UseConvexAgentStatusConfig
): string | null {
  const { status, currentAction, message } = useConvexAgentStatus(config);

  if (status === 'idle' || status === 'complete') {
    return null;
  }

  if (currentAction?.description) {
    return currentAction.description;
  }

  if (message) {
    return message;
  }

  // Default messages based on status
  switch (status) {
    case 'thinking':
      return 'Thinking...';
    case 'processing':
      return 'Processing...';
    case 'executing_tool':
      return 'Executing tool...';
    case 'streaming':
      return 'Generating response...';
    case 'error':
      return 'Error occurred';
    default:
      return 'Working...';
  }
}
