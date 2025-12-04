import { z } from 'zod';
import type { Tool } from './tool';

/**
 * Supported AI providers
 */
export type AIProvider = 'openai' | 'anthropic' | 'custom';

/**
 * Stream state for AI responses
 */
export type StreamState = 'idle' | 'streaming' | 'complete' | 'error';

/**
 * OpenAI specific configuration
 */
export interface OpenAIConfig {
  readonly provider: 'openai';
  readonly apiKey: string;
  readonly model: string;
  readonly temperature?: number;
  readonly maxTokens?: number;
  readonly topP?: number;
  readonly frequencyPenalty?: number;
  readonly presencePenalty?: number;
  readonly baseUrl?: string;
}

/**
 * Anthropic specific configuration
 */
export interface AnthropicConfig {
  readonly provider: 'anthropic';
  readonly apiKey: string;
  readonly model: string;
  readonly temperature?: number;
  readonly maxTokens?: number;
  readonly topP?: number;
  readonly topK?: number;
  readonly baseUrl?: string;
}

/**
 * Custom provider configuration
 */
export interface CustomAIConfig {
  readonly provider: 'custom';
  readonly endpoint: string;
  readonly apiKey?: string;
  readonly model?: string;
  readonly headers?: Record<string, string>;
  readonly config?: Record<string, unknown>;
}

/**
 * Union type for all AI provider configs
 */
export type AIConfig = OpenAIConfig | AnthropicConfig | CustomAIConfig;

/**
 * Token usage information
 */
export interface TokenUsage {
  readonly promptTokens: number;
  readonly completionTokens: number;
  readonly totalTokens: number;
}

/**
 * AI response finish reason
 */
export type FinishReason = 'stop' | 'length' | 'tool_calls' | 'content_filter';

/**
 * AI response from provider
 */
export interface AIResponse {
  readonly content: string;
  readonly usage?: TokenUsage;
  readonly finishReason?: FinishReason;
  readonly model?: string;
  readonly toolCalls?: readonly {
    readonly id: string;
    readonly name: string;
    readonly arguments: Record<string, unknown>;
  }[];
}

/**
 * AI chat request
 */
export interface AIChatRequest {
  readonly conversationId: string;
  readonly messages: readonly {
    readonly role: 'system' | 'user' | 'assistant';
    readonly content: string;
  }[];
  readonly tools?: readonly Tool[];
  readonly stream?: boolean;
}

/**
 * AI streaming chunk
 */
export interface AIStreamChunk {
  readonly delta: string;
  readonly finishReason?: FinishReason;
  readonly usage?: Partial<TokenUsage>;
}

// Zod schemas for runtime validation
export const AIProviderSchema = z.enum(['openai', 'anthropic', 'custom']);

export const StreamStateSchema = z.enum(['idle', 'streaming', 'complete', 'error']);

export const OpenAIConfigSchema = z.object({
  provider: z.literal('openai'),
  apiKey: z.string(),
  model: z.string(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().positive().optional(),
  topP: z.number().min(0).max(1).optional(),
  frequencyPenalty: z.number().min(-2).max(2).optional(),
  presencePenalty: z.number().min(-2).max(2).optional(),
  baseUrl: z.string().url().optional(),
});

export const AnthropicConfigSchema = z.object({
  provider: z.literal('anthropic'),
  apiKey: z.string(),
  model: z.string(),
  temperature: z.number().min(0).max(1).optional(),
  maxTokens: z.number().positive().optional(),
  topP: z.number().min(0).max(1).optional(),
  topK: z.number().positive().optional(),
  baseUrl: z.string().url().optional(),
});

export const CustomAIConfigSchema = z.object({
  provider: z.literal('custom'),
  endpoint: z.string().url(),
  apiKey: z.string().optional(),
  model: z.string().optional(),
  headers: z.record(z.string()).optional(),
  config: z.record(z.unknown()).optional(),
});

export const AIConfigSchema = z.discriminatedUnion('provider', [
  OpenAIConfigSchema,
  AnthropicConfigSchema,
  CustomAIConfigSchema,
]);

export const TokenUsageSchema = z.object({
  promptTokens: z.number().nonnegative(),
  completionTokens: z.number().nonnegative(),
  totalTokens: z.number().nonnegative(),
});

export const FinishReasonSchema = z.enum([
  'stop',
  'length',
  'tool_calls',
  'content_filter',
]);

export const AIResponseSchema = z.object({
  content: z.string(),
  usage: TokenUsageSchema.optional(),
  finishReason: FinishReasonSchema.optional(),
  model: z.string().optional(),
  toolCalls: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        arguments: z.record(z.unknown()),
      })
    )
    .optional(),
});

export const AIChatRequestSchema = z.object({
  conversationId: z.string(),
  messages: z.array(
    z.object({
      role: z.enum(['system', 'user', 'assistant']),
      content: z.string(),
    })
  ),
  tools: z.array(z.any()).optional(),
  stream: z.boolean().optional(),
});

export const AIStreamChunkSchema = z.object({
  delta: z.string(),
  finishReason: FinishReasonSchema.optional(),
  usage: TokenUsageSchema.partial().optional(),
});

// Type guards
export function isOpenAIConfig(config: AIConfig): config is OpenAIConfig {
  return config.provider === 'openai';
}

export function isAnthropicConfig(config: AIConfig): config is AnthropicConfig {
  return config.provider === 'anthropic';
}

export function isCustomAIConfig(config: AIConfig): config is CustomAIConfig {
  return config.provider === 'custom';
}

export function isAIResponse(value: unknown): value is AIResponse {
  return AIResponseSchema.safeParse(value).success;
}
