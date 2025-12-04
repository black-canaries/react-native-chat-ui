import { z } from 'zod';
import type { ToolCall } from './tool';

/**
 * Message status
 */
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

/**
 * Message sender type discriminator
 */
export type MessageSenderType = 'user' | 'ai' | 'system';

/**
 * Message sender discriminated union
 */
export type MessageSender =
  | { type: 'user'; userId: string; userName: string; avatar?: string }
  | { type: 'ai'; agentId: string; agentName: string; avatar?: string }
  | { type: 'system' };

/**
 * Base message interface with generic metadata
 */
export interface BaseMessage<TMetadata = Record<string, unknown>> {
  readonly id: string;
  readonly conversationId: string;
  readonly sender: MessageSender;
  readonly timestamp: Date;
  readonly status: MessageStatus;
  readonly metadata?: TMetadata;
}

/**
 * Plain text message
 */
export interface TextMessage<TMetadata = Record<string, unknown>>
  extends BaseMessage<TMetadata> {
  readonly type: 'text';
  readonly content: string;
}

/**
 * Image message with attachment
 */
export interface ImageMessage<TMetadata = Record<string, unknown>>
  extends BaseMessage<TMetadata> {
  readonly type: 'image';
  readonly imageUrl: string;
  readonly thumbnailUrl?: string;
  readonly width?: number;
  readonly height?: number;
  readonly caption?: string;
}

/**
 * AI streaming state
 */
export type StreamState = 'idle' | 'streaming' | 'complete' | 'error';

/**
 * AI response message with streaming and tool calling support
 */
export interface AIMessage<TMetadata = Record<string, unknown>>
  extends BaseMessage<TMetadata> {
  readonly type: 'ai';
  readonly content: string;
  readonly streamState: StreamState;
  readonly toolCalls?: readonly ToolCall[];
  readonly model?: string;
  readonly finishReason?: 'stop' | 'length' | 'tool_calls' | 'content_filter';
}

/**
 * System notification message
 */
export interface SystemMessage<TMetadata = Record<string, unknown>>
  extends BaseMessage<TMetadata> {
  readonly type: 'system';
  readonly content: string;
  readonly systemType:
    | 'user_joined'
    | 'user_left'
    | 'conversation_created'
    | 'conversation_renamed'
    | 'error'
    | 'info';
}

/**
 * Union type of all message types
 */
export type Message<TMetadata = Record<string, unknown>> =
  | TextMessage<TMetadata>
  | ImageMessage<TMetadata>
  | AIMessage<TMetadata>
  | SystemMessage<TMetadata>;

// Zod schemas for runtime validation
export const MessageStatusSchema = z.enum([
  'sending',
  'sent',
  'delivered',
  'read',
  'failed',
]);

export const MessageSenderSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('user'),
    userId: z.string(),
    userName: z.string(),
    avatar: z.string().optional(),
  }),
  z.object({
    type: z.literal('ai'),
    agentId: z.string(),
    agentName: z.string(),
    avatar: z.string().optional(),
  }),
  z.object({
    type: z.literal('system'),
  }),
]);

const BaseMessageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  sender: MessageSenderSchema,
  timestamp: z.date(),
  status: MessageStatusSchema,
  metadata: z.record(z.unknown()).optional(),
});

export const TextMessageSchema = BaseMessageSchema.extend({
  type: z.literal('text'),
  content: z.string(),
});

export const ImageMessageSchema = BaseMessageSchema.extend({
  type: z.literal('image'),
  imageUrl: z.string().url(),
  thumbnailUrl: z.string().url().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  caption: z.string().optional(),
});

export const StreamStateSchema = z.enum(['idle', 'streaming', 'complete', 'error']);

export const AIMessageSchema = BaseMessageSchema.extend({
  type: z.literal('ai'),
  content: z.string(),
  streamState: StreamStateSchema,
  toolCalls: z.array(z.any()).optional(), // Will be refined with ToolCallSchema
  model: z.string().optional(),
  finishReason: z
    .enum(['stop', 'length', 'tool_calls', 'content_filter'])
    .optional(),
});

export const SystemMessageSchema = BaseMessageSchema.extend({
  type: z.literal('system'),
  content: z.string(),
  systemType: z.enum([
    'user_joined',
    'user_left',
    'conversation_created',
    'conversation_renamed',
    'error',
    'info',
  ]),
});

export const MessageSchema = z.discriminatedUnion('type', [
  TextMessageSchema,
  ImageMessageSchema,
  AIMessageSchema,
  SystemMessageSchema,
]);

// Type guards
export function isTextMessage(message: Message): message is TextMessage {
  return message.type === 'text';
}

export function isImageMessage(message: Message): message is ImageMessage {
  return message.type === 'image';
}

export function isAIMessage(message: Message): message is AIMessage {
  return message.type === 'ai';
}

export function isSystemMessage(message: Message): message is SystemMessage {
  return message.type === 'system';
}

export function isUserSender(
  sender: MessageSender
): sender is Extract<MessageSender, { type: 'user' }> {
  return sender.type === 'user';
}

export function isAISender(
  sender: MessageSender
): sender is Extract<MessageSender, { type: 'ai' }> {
  return sender.type === 'ai';
}

export function isSystemSender(
  sender: MessageSender
): sender is Extract<MessageSender, { type: 'system' }> {
  return sender.type === 'system';
}
