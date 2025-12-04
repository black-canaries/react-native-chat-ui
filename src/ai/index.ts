/**
 * AI Integration Layer
 *
 * Components, hooks, and utilities for AI-powered chat
 */

// Provider types and configurations
export type {
  ProviderConfig,
  ProviderCapabilities,
  ModelSelectionOptions,
  // Backward compatibility
  AIProviderConfig,
  AICapabilities,
} from './types';
export { OpenAIProvider, AnthropicProvider, createCustomProvider, getProviderById, BUILT_IN_PROVIDERS } from './providers';

// AI Provider context
export { AIProvider, AIContext } from './AIProvider';
export type { AIProviderProps, AIContextValue } from './AIProvider';

// AI hooks
export { useAI, useAICapabilities, useAvailableModels } from './useAI';

// Streaming components and hooks
export {
  StreamingMessage,
  StreamingIndicator,
  useStreamingMessage,
  useStreamingMessageSimple,
} from './streaming';
export type {
  StreamingMessageProps,
  StreamingIndicatorProps,
  StreamingMessageState,
  StreamUpdate,
} from './streaming';

// Tool execution components and hooks
export {
  ToolCallIndicator,
  ToolResultDisplay,
  ToolCallList,
  useToolExecution,
  useSingleToolExecution,
  useToolCallsByStatus,
} from './tools';
export type {
  ToolCallIndicatorProps,
  ToolResultDisplayProps,
  ToolCallListProps,
  ToolExecutionHookState,
  ToolExecutionUpdate,
} from './tools';
