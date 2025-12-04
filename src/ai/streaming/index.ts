/**
 * Streaming Components and Hooks
 *
 * Components and hooks for handling AI streaming responses
 */

export { StreamingMessage } from './StreamingMessage';
export type { StreamingMessageProps } from './StreamingMessage';

export {
  useStreamingMessage,
  useStreamingMessageSimple,
} from './useStreamingMessage';
export type {
  StreamingMessageState,
  StreamUpdate,
} from './useStreamingMessage';

export { StreamingIndicator } from './StreamingIndicator';
export type { StreamingIndicatorProps } from './StreamingIndicator';
