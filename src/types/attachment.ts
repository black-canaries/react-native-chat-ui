import { z } from 'zod';

/**
 * Attachment type
 */
export type AttachmentType = 'image' | 'video' | 'audio' | 'file';

/**
 * Attachment interface
 */
export interface Attachment {
  readonly id: string;
  readonly type: AttachmentType;
  readonly uri: string;
  readonly name?: string;
  readonly size?: number;
  readonly mimeType?: string;
  readonly thumbnailUri?: string;
  readonly width?: number;
  readonly height?: number;
  readonly duration?: number; // For video/audio in seconds
}

// Zod schemas for runtime validation
export const AttachmentTypeSchema = z.enum(['image', 'video', 'audio', 'file']);

export const AttachmentSchema = z.object({
  id: z.string(),
  type: AttachmentTypeSchema,
  uri: z.string(),
  name: z.string().optional(),
  size: z.number().optional(),
  mimeType: z.string().optional(),
  thumbnailUri: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  duration: z.number().optional(),
});

// Type guards
export function isAttachment(value: unknown): value is Attachment {
  return AttachmentSchema.safeParse(value).success;
}

export function isImageAttachment(attachment: Attachment): boolean {
  return attachment.type === 'image';
}

export function isVideoAttachment(attachment: Attachment): boolean {
  return attachment.type === 'video';
}

export function isAudioAttachment(attachment: Attachment): boolean {
  return attachment.type === 'audio';
}

export function isFileAttachment(attachment: Attachment): boolean {
  return attachment.type === 'file';
}
