/**
 * useAI Hook
 *
 * Hook to access AI provider configuration
 */

import { useContext } from 'react';
import { AIContext } from './AIProvider';
import type { ProviderCapabilities, ModelSelectionOptions } from './types';

/**
 * Hook to access AI configuration
 *
 * @returns AI context value with provider info and capabilities
 * @throws Error if used outside AIProvider
 *
 * @example
 * ```tsx
 * function ChatHeader() {
 *   const { provider, currentModel, supportsCapability } = useAI();
 *
 *   return (
 *     <View>
 *       <Text>{provider.name} - {currentModel}</Text>
 *       {supportsCapability('supportsTools') && (
 *         <Text>Tools enabled</Text>
 *       )}
 *     </View>
 *   );
 * }
 * ```
 */
export function useAI() {
  const context = useContext(AIContext);

  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }

  return context;
}

/**
 * Hook to get AI capabilities
 *
 * @returns Current provider's capabilities
 *
 * @example
 * ```tsx
 * function ToolsPanel() {
 *   const capabilities = useAICapabilities();
 *
 *   if (!capabilities.tools) {
 *     return <Text>Tools not supported</Text>;
 *   }
 *
 *   return <ToolsList />;
 * }
 * ```
 */
export function useAICapabilities(): ProviderCapabilities {
  const { provider } = useAI();

  return {
    streaming: provider.supportsStreaming,
    tools: provider.supportsTools,
    vision: provider.supportsVision,
    supportedModels: provider.supportedModels,
  };
}

/**
 * Hook to get available models based on capability requirements
 *
 * @param options - Model selection criteria
 * @returns Array of model names that meet the requirements
 *
 * @example
 * ```tsx
 * function ModelSelector() {
 *   const modelsWithTools = useAvailableModels({ requireTools: true });
 *
 *   return (
 *     <Select>
 *       {modelsWithTools.map(model => (
 *         <Option key={model} value={model}>{model}</Option>
 *       ))}
 *     </Select>
 *   );
 * }
 * ```
 */
export function useAvailableModels(
  options: ModelSelectionOptions = {}
): readonly string[] {
  const { provider } = useAI();

  // If no filters, return all supported models
  if (
    !options.requireStreaming &&
    !options.requireTools &&
    !options.requireVision
  ) {
    return provider.supportedModels;
  }

  // Check if provider meets all requirements
  const meetsRequirements =
    (!options.requireStreaming || provider.supportsStreaming) &&
    (!options.requireTools || provider.supportsTools) &&
    (!options.requireVision || provider.supportsVision);

  // If provider doesn't meet requirements, return empty array
  if (!meetsRequirements) {
    return [];
  }

  // All models from this provider meet the requirements
  return provider.supportedModels;
}
