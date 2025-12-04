import { z } from 'zod';

/**
 * Tool execution state
 */
export type ToolExecutionState = 'pending' | 'running' | 'completed' | 'failed';

/**
 * JSON Schema for tool parameters
 */
export interface ToolParameterSchema {
  readonly type: 'object' | 'string' | 'number' | 'boolean' | 'array';
  readonly properties?: Record<string, ToolParameterSchema>;
  readonly items?: ToolParameterSchema;
  readonly required?: readonly string[];
  readonly description?: string;
}

/**
 * Tool definition
 */
export interface Tool {
  readonly name: string;
  readonly description: string;
  readonly parameters: ToolParameterSchema;
  readonly handler?: ToolHandler;
}

/**
 * Tool handler function type
 */
export type ToolHandler = (
  args: Record<string, unknown>
) => Promise<ToolResult> | ToolResult;

/**
 * Tool call from AI
 */
export interface ToolCall {
  readonly id: string;
  readonly name: string;
  readonly arguments: Record<string, unknown>;
  readonly status: ToolExecutionState;
  readonly timestamp: Date;
}

/**
 * Tool execution result
 */
export interface ToolResult {
  readonly callId: string;
  readonly result?: unknown;
  readonly error?: {
    readonly message: string;
    readonly code?: string;
    readonly details?: Record<string, unknown>;
  };
  readonly timestamp: Date;
}

/**
 * Tool call with result
 */
export interface CompletedToolCall extends ToolCall {
  readonly status: 'completed' | 'failed';
  readonly result: ToolResult;
}

// Zod schemas for runtime validation
export const ToolExecutionStateSchema = z.enum([
  'pending',
  'running',
  'completed',
  'failed',
]);

// Using z.any() for the recursive schema to avoid TypeScript circular reference issues
export const ToolParameterSchemaSchema: z.ZodType<ToolParameterSchema> = z.lazy(
  () =>
    z.object({
      type: z.enum(['object', 'string', 'number', 'boolean', 'array']),
      properties: z.record(z.lazy(() => ToolParameterSchemaSchema)).optional(),
      items: z.lazy(() => ToolParameterSchemaSchema).optional(),
      required: z.array(z.string()).optional(),
      description: z.string().optional(),
    })
) as z.ZodType<ToolParameterSchema>;

export const ToolSchema = z.object({
  name: z.string(),
  description: z.string(),
  parameters: ToolParameterSchemaSchema,
  handler: z.function().optional(),
});

export const ToolCallSchema = z.object({
  id: z.string(),
  name: z.string(),
  arguments: z.record(z.unknown()),
  status: ToolExecutionStateSchema,
  timestamp: z.date(),
});

export const ToolResultSchema = z.object({
  callId: z.string(),
  result: z.unknown().optional(),
  error: z
    .object({
      message: z.string(),
      code: z.string().optional(),
      details: z.record(z.unknown()).optional(),
    })
    .optional(),
  timestamp: z.date(),
});

export const CompletedToolCallSchema = ToolCallSchema.extend({
  status: z.enum(['completed', 'failed']),
  result: ToolResultSchema,
});

// Type guards
export function isTool(value: unknown): value is Tool {
  return ToolSchema.safeParse(value).success;
}

export function isToolCall(value: unknown): value is ToolCall {
  return ToolCallSchema.safeParse(value).success;
}

export function isToolResult(value: unknown): value is ToolResult {
  return ToolResultSchema.safeParse(value).success;
}

export function isCompletedToolCall(
  toolCall: ToolCall
): toolCall is CompletedToolCall {
  return toolCall.status === 'completed' || toolCall.status === 'failed';
}

export function hasError(result: ToolResult): boolean {
  return result.error !== undefined;
}
