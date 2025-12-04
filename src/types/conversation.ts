import { z } from 'zod';
import type { Message } from './message';
import type { Participant } from './user';

/**
 * Conversation metadata
 */
export interface ConversationMetadata {
  readonly title?: string;
  readonly description?: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly lastMessageAt?: Date;
  readonly archived?: boolean;
  readonly pinned?: boolean;
  readonly tags?: readonly string[];
  readonly customData?: Record<string, unknown>;
}

/**
 * Conversation type
 */
export type ConversationType = 'direct' | 'group' | 'ai' | 'channel';

/**
 * Base conversation interface
 */
export interface Conversation<TMetadata = Record<string, unknown>> {
  readonly id: string;
  readonly type: ConversationType;
  readonly participants: readonly Participant[];
  readonly messages: readonly Message<TMetadata>[];
  readonly metadata: ConversationMetadata;
  readonly unreadCount?: number;
}

/**
 * Thread/reply chain
 */
export interface Thread<TMetadata = Record<string, unknown>> {
  readonly id: string;
  readonly parentMessageId: string;
  readonly conversationId: string;
  readonly messages: readonly Message<TMetadata>[];
  readonly participants: readonly Participant[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/**
 * Conversation summary for list views
 */
export interface ConversationSummary {
  readonly id: string;
  readonly type: ConversationType;
  readonly title: string;
  readonly lastMessage?: {
    readonly content: string;
    readonly timestamp: Date;
    readonly senderName: string;
  };
  readonly unreadCount: number;
  readonly participantCount: number;
  readonly avatars: readonly string[];
  readonly pinned: boolean;
  readonly archived: boolean;
  readonly updatedAt: Date;
}

/**
 * Conversation filter options
 */
export interface ConversationFilter {
  readonly type?: ConversationType | readonly ConversationType[];
  readonly archived?: boolean;
  readonly pinned?: boolean;
  readonly hasUnread?: boolean;
  readonly participantId?: string;
  readonly tags?: readonly string[];
  readonly searchQuery?: string;
}

/**
 * Conversation sort options
 */
export type ConversationSortField =
  | 'updatedAt'
  | 'createdAt'
  | 'lastMessageAt'
  | 'title'
  | 'unreadCount';

export type ConversationSortOrder = 'asc' | 'desc';

export interface ConversationSort {
  readonly field: ConversationSortField;
  readonly order: ConversationSortOrder;
}

// Zod schemas for runtime validation
export const ConversationMetadataSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  lastMessageAt: z.date().optional(),
  archived: z.boolean().optional(),
  pinned: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  customData: z.record(z.unknown()).optional(),
});

export const ConversationTypeSchema = z.enum(['direct', 'group', 'ai', 'channel']);

export const ConversationSchema = z.object({
  id: z.string(),
  type: ConversationTypeSchema,
  participants: z.array(z.any()), // Will be refined with ParticipantSchema
  messages: z.array(z.any()), // Will be refined with MessageSchema
  metadata: ConversationMetadataSchema,
  unreadCount: z.number().nonnegative().optional(),
});

export const ThreadSchema = z.object({
  id: z.string(),
  parentMessageId: z.string(),
  conversationId: z.string(),
  messages: z.array(z.any()), // Will be refined with MessageSchema
  participants: z.array(z.any()), // Will be refined with ParticipantSchema
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const ConversationSummarySchema = z.object({
  id: z.string(),
  type: ConversationTypeSchema,
  title: z.string(),
  lastMessage: z
    .object({
      content: z.string(),
      timestamp: z.date(),
      senderName: z.string(),
    })
    .optional(),
  unreadCount: z.number().nonnegative(),
  participantCount: z.number().nonnegative(),
  avatars: z.array(z.string()),
  pinned: z.boolean(),
  archived: z.boolean(),
  updatedAt: z.date(),
});

export const ConversationFilterSchema = z.object({
  type: z.union([ConversationTypeSchema, z.array(ConversationTypeSchema)]).optional(),
  archived: z.boolean().optional(),
  pinned: z.boolean().optional(),
  hasUnread: z.boolean().optional(),
  participantId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  searchQuery: z.string().optional(),
});

export const ConversationSortFieldSchema = z.enum([
  'updatedAt',
  'createdAt',
  'lastMessageAt',
  'title',
  'unreadCount',
]);

export const ConversationSortOrderSchema = z.enum(['asc', 'desc']);

export const ConversationSortSchema = z.object({
  field: ConversationSortFieldSchema,
  order: ConversationSortOrderSchema,
});

// Type guards
export function isConversation(value: unknown): value is Conversation {
  return ConversationSchema.safeParse(value).success;
}

export function isThread(value: unknown): value is Thread {
  return ThreadSchema.safeParse(value).success;
}

export function isConversationSummary(value: unknown): value is ConversationSummary {
  return ConversationSummarySchema.safeParse(value).success;
}

export function isDirectConversation(conversation: Conversation): boolean {
  return conversation.type === 'direct';
}

export function isGroupConversation(conversation: Conversation): boolean {
  return conversation.type === 'group';
}

export function isAIConversation(conversation: Conversation): boolean {
  return conversation.type === 'ai';
}

export function hasUnreadMessages(conversation: Conversation): boolean {
  return (conversation.unreadCount ?? 0) > 0;
}
