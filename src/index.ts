/**
 * react-native-chat-ui
 *
 * Production-ready React Native chat component library with AI agent support
 *
 * @packageDocumentation
 */

// Export all types
export * from './types';

// Export theme system
export * from './theme';

// Export providers
export * from './providers';

// Export components
export * from './components';

// Export AI integration (with explicit re-exports to avoid conflicts)
export {
  // Provider types and configurations
  type ProviderConfig,
  type ProviderCapabilities,
  type ModelSelectionOptions,
  type AIProviderConfig,
  type AICapabilities,
  OpenAIProvider,
  AnthropicProvider,
  createCustomProvider,
  getProviderById,
  BUILT_IN_PROVIDERS,

  // AI Provider context
  AIProvider,
  AIContext,
  type AIProviderProps,
  type AIContextValue,

  // AI hooks
  useAI,
  useAICapabilities,
  useAvailableModels,

  // Streaming components and hooks
  StreamingMessage,
  StreamingIndicator,
  useStreamingMessage,
  useStreamingMessageSimple,
  type StreamingMessageProps,
  type StreamingIndicatorProps,
  type StreamingMessageState,
  type StreamUpdate,

  // Tool execution components and hooks
  ToolCallIndicator,
  ToolResultDisplay,
  ToolCallList,
  useToolExecution,
  useSingleToolExecution,
  useToolCallsByStatus,
  type ToolCallIndicatorProps,
  type ToolResultDisplayProps,
  type ToolCallListProps,
  type ToolExecutionHookState,
  type ToolExecutionUpdate,
} from './ai';

// Export hooks
export * from './hooks';

/**
 * Library version
 */
export const VERSION = '0.1.0';

/**
 * Library name
 */
export const LIBRARY_NAME = 'react-native-chat-ui';
