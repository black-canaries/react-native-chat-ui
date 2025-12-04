/**
 * AI Provider Types
 *
 * Type definitions for AI provider abstraction layer
 */

import type { AIProvider as AIProviderType } from '../types/ai';

/**
 * AI provider configuration object
 */
export interface ProviderConfig {
  /** Unique provider identifier */
  readonly id: AIProviderType;
  /** Human-readable provider name */
  readonly name: string;
  /** List of supported model names */
  readonly supportedModels: readonly string[];
  /** Whether provider supports streaming responses */
  readonly supportsStreaming: boolean;
  /** Whether provider supports tool calling */
  readonly supportsTools: boolean;
  /** Whether provider supports vision/image inputs */
  readonly supportsVision: boolean;
  /** Default model for this provider */
  readonly defaultModel: string;
}

/**
 * AI capability check result
 */
export interface ProviderCapabilities {
  readonly streaming: boolean;
  readonly tools: boolean;
  readonly vision: boolean;
  readonly supportedModels: readonly string[];
}

/**
 * Model selection options
 */
export interface ModelSelectionOptions {
  /** Filter models by capability requirements */
  requireStreaming?: boolean;
  requireTools?: boolean;
  requireVision?: boolean;
}

// Backward compatibility exports
export type AIProviderConfig = ProviderConfig;
export type AICapabilities = ProviderCapabilities;
