/**
 * AI Provider Configurations
 *
 * Pre-configured AI provider instances for common providers
 */

import type { ProviderConfig } from './types';

/**
 * OpenAI provider configuration
 */
export const OpenAIProvider: ProviderConfig = {
  id: 'openai',
  name: 'OpenAI',
  supportedModels: [
    'gpt-4o',
    'gpt-4o-mini',
    'gpt-4-turbo',
    'gpt-4',
    'gpt-3.5-turbo',
    'o1-preview',
    'o1-mini',
  ] as const,
  supportsStreaming: true,
  supportsTools: true,
  supportsVision: true,
  defaultModel: 'gpt-4o',
};

/**
 * Anthropic provider configuration
 */
export const AnthropicProvider: ProviderConfig = {
  id: 'anthropic',
  name: 'Anthropic',
  supportedModels: [
    'claude-opus-4-20250514',
    'claude-sonnet-4-20250514',
    'claude-3-5-sonnet-20241022',
    'claude-3-5-haiku-20241022',
    'claude-3-opus-20240229',
    'claude-3-sonnet-20240229',
    'claude-3-haiku-20240307',
  ] as const,
  supportsStreaming: true,
  supportsTools: true,
  supportsVision: true,
  defaultModel: 'claude-sonnet-4-20250514',
};

/**
 * Factory function to create a custom provider configuration
 */
export function createCustomProvider(config: {
  name: string;
  supportedModels: readonly string[];
  supportsStreaming?: boolean;
  supportsTools?: boolean;
  supportsVision?: boolean;
  defaultModel?: string;
}): ProviderConfig {
  return {
    id: 'custom',
    name: config.name,
    supportedModels: config.supportedModels,
    supportsStreaming: config.supportsStreaming ?? false,
    supportsTools: config.supportsTools ?? false,
    supportsVision: config.supportsVision ?? false,
    defaultModel: config.defaultModel ?? config.supportedModels[0],
  };
}

/**
 * Get provider configuration by ID
 */
export function getProviderById(
  id: 'openai' | 'anthropic'
): ProviderConfig {
  switch (id) {
    case 'openai':
      return OpenAIProvider;
    case 'anthropic':
      return AnthropicProvider;
    default:
      throw new Error(`Unknown provider: ${id}`);
  }
}

/**
 * All built-in providers
 */
export const BUILT_IN_PROVIDERS = [
  OpenAIProvider,
  AnthropicProvider,
] as const;
