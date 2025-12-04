/**
 * Convex Integration Hooks
 *
 * Generic hooks for integrating with Convex backend
 */

export {
  useConvexChat,
} from './useConvexChat';
export type {
  ConvexFunctionReference,
  UseConvexChatConfig,
  ConvexChatState,
  ConvexChatActions,
} from './useConvexChat';

export {
  useConvexConversations,
  useConvexConversation,
} from './useConvexConversations';
export type {
  UseConvexConversationsConfig,
  ConvexConversationsState,
  ConvexConversationsActions,
} from './useConvexConversations';

export {
  useConvexAgentStatus,
  useAgentBusy,
  useAgentActivity,
} from './useConvexAgentStatus';
export type {
  UseConvexAgentStatusConfig,
  AgentStatusInfo,
  AgentStatus,
  AgentAction,
} from './useConvexAgentStatus';
