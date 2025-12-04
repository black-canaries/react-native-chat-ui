/**
 * Hooks
 *
 * Custom hooks for react-native-chat-ui
 */

// Convex integration hooks
export {
  useConvexChat,
  useConvexConversations,
  useConvexConversation,
  useConvexAgentStatus,
  useAgentBusy,
  useAgentActivity,
} from './convex';

export type {
  ConvexFunctionReference,
  UseConvexChatConfig,
  ConvexChatState,
  ConvexChatActions,
  UseConvexConversationsConfig,
  ConvexConversationsState,
  ConvexConversationsActions,
  UseConvexAgentStatusConfig,
  AgentStatusInfo,
  AgentStatus,
  AgentAction,
} from './convex';
