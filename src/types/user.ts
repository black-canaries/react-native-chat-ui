import { z } from 'zod';

/**
 * User presence states
 */
export type PresenceState = 'online' | 'offline' | 'away';

/**
 * User role in the system
 */
export type UserRole = 'user' | 'admin' | 'moderator';

/**
 * Base user type
 */
export interface User {
  readonly id: string;
  readonly name: string;
  readonly avatar?: string;
  readonly role?: UserRole;
  readonly email?: string;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Participant in a conversation with presence and typing state
 */
export interface Participant extends User {
  readonly isTyping: boolean;
  readonly presence: PresenceState;
  readonly lastSeen?: Date;
}

/**
 * Typing indicator data
 */
export interface TypingIndicator {
  readonly userId: string;
  readonly userName: string;
  readonly timestamp: Date;
}

// Zod schemas for runtime validation
export const PresenceStateSchema = z.enum(['online', 'offline', 'away']);

export const UserRoleSchema = z.enum(['user', 'admin', 'moderator']);

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatar: z.string().optional(),
  role: UserRoleSchema.optional(),
  email: z.string().email().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const ParticipantSchema = UserSchema.extend({
  isTyping: z.boolean(),
  presence: PresenceStateSchema,
  lastSeen: z.date().optional(),
});

export const TypingIndicatorSchema = z.object({
  userId: z.string(),
  userName: z.string(),
  timestamp: z.date(),
});

// Type guards
export function isUser(value: unknown): value is User {
  return UserSchema.safeParse(value).success;
}

export function isParticipant(value: unknown): value is Participant {
  return ParticipantSchema.safeParse(value).success;
}
