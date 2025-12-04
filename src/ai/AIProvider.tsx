/**
 * AIProvider Component
 *
 * React context provider for AI configuration
 */

import React, { createContext, useMemo, type ReactNode } from 'react';
import type { ProviderConfig } from './types';

export interface AIProviderProps {
  /** AI provider configuration */
  provider: ProviderConfig;
  /** Default model to use (must be in provider's supported models) */
  defaultModel?: string;
  /** Children components */
  children: ReactNode;
}

export interface AIContextValue {
  /** Current provider configuration */
  provider: ProviderConfig;
  /** Currently selected model */
  currentModel: string;
  /** Check if provider supports a capability */
  supportsCapability: (capability: keyof Pick<ProviderConfig, 'supportsStreaming' | 'supportsTools' | 'supportsVision'>) => boolean;
  /** Check if a model is supported by current provider */
  isModelSupported: (model: string) => boolean;
}

const AIContext = createContext<AIContextValue | undefined>(undefined);

/**
 * AI configuration provider
 *
 * Provides AI provider configuration to descendant components.
 * Does NOT handle API calls - that's the responsibility of Convex backend.
 *
 * @example
 * ```tsx
 * import { AIProvider, AnthropicProvider } from 'react-native-chat-ui';
 *
 * function App() {
 *   return (
 *     <AIProvider provider={AnthropicProvider} defaultModel="claude-sonnet-4-20250514">
 *       <Chat />
 *     </AIProvider>
 *   );
 * }
 * ```
 */
export function AIProvider({
  provider,
  defaultModel,
  children,
}: AIProviderProps) {
  const currentModel = useMemo(() => {
    if (defaultModel) {
      // Validate that the default model is supported
      if (!provider.supportedModels.includes(defaultModel)) {
        console.warn(
          `Model "${defaultModel}" is not in provider's supported models. Using provider default: ${provider.defaultModel}`
        );
        return provider.defaultModel;
      }
      return defaultModel;
    }
    return provider.defaultModel;
  }, [provider, defaultModel]);

  const value = useMemo<AIContextValue>(
    () => ({
      provider,
      currentModel,
      supportsCapability: (capability) => {
        switch (capability) {
          case 'supportsStreaming':
            return provider.supportsStreaming;
          case 'supportsTools':
            return provider.supportsTools;
          case 'supportsVision':
            return provider.supportsVision;
          default:
            return false;
        }
      },
      isModelSupported: (model) => provider.supportedModels.includes(model),
    }),
    [provider, currentModel]
  );

  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export { AIContext };
