/**
 * react-native-chat-ui Type Definitions
 *
 * Production-ready React Native chat component library with AI agent support
 */

// Message types
export type {
  Message,
  TextMessage,
  ImageMessage,
  AIMessage,
  SystemMessage,
  MessageStatus,
  MessageSender,
  MessageSenderType,
  BaseMessage,
  StreamState,
} from './message';

export {
  MessageStatusSchema,
  MessageSenderSchema,
  TextMessageSchema,
  ImageMessageSchema,
  AIMessageSchema,
  SystemMessageSchema,
  MessageSchema,
  StreamStateSchema,
  isTextMessage,
  isImageMessage,
  isAIMessage,
  isSystemMessage,
  isUserSender,
  isAISender,
  isSystemSender,
} from './message';

// Conversation types
export type {
  Conversation,
  Thread,
  ConversationMetadata,
  ConversationType,
  ConversationSummary,
  ConversationFilter,
  ConversationSort,
  ConversationSortField,
  ConversationSortOrder,
} from './conversation';

export {
  ConversationMetadataSchema,
  ConversationTypeSchema,
  ConversationSchema,
  ThreadSchema,
  ConversationSummarySchema,
  ConversationFilterSchema,
  ConversationSortSchema,
  ConversationSortFieldSchema,
  ConversationSortOrderSchema,
  isConversation,
  isThread,
  isConversationSummary,
  isDirectConversation,
  isGroupConversation,
  isAIConversation,
  hasUnreadMessages,
} from './conversation';

// User types
export type {
  User,
  Participant,
  PresenceState,
  UserRole,
  TypingIndicator,
} from './user';

export {
  UserSchema,
  ParticipantSchema,
  PresenceStateSchema,
  UserRoleSchema,
  TypingIndicatorSchema,
  isUser,
  isParticipant,
} from './user';

// AI types
export type {
  AIProvider,
  AIConfig,
  OpenAIConfig,
  AnthropicConfig,
  CustomAIConfig,
  AIResponse,
  AIChatRequest,
  AIStreamChunk,
  TokenUsage,
  FinishReason,
} from './ai';

export {
  AIProviderSchema,
  AIConfigSchema,
  OpenAIConfigSchema,
  AnthropicConfigSchema,
  CustomAIConfigSchema,
  AIResponseSchema,
  AIChatRequestSchema,
  AIStreamChunkSchema,
  TokenUsageSchema,
  FinishReasonSchema,
  isOpenAIConfig,
  isAnthropicConfig,
  isCustomAIConfig,
  isAIResponse,
} from './ai';

// Tool types
export type {
  Tool,
  ToolCall,
  ToolResult,
  ToolExecutionState,
  ToolParameterSchema,
  ToolHandler,
  CompletedToolCall,
} from './tool';

export {
  ToolSchema,
  ToolCallSchema,
  ToolResultSchema,
  ToolExecutionStateSchema,
  ToolParameterSchemaSchema,
  CompletedToolCallSchema,
  isTool,
  isToolCall,
  isToolResult,
  isCompletedToolCall,
  hasError,
} from './tool';

// Generative UI types
export type {
  RichCard,
  InfoCard,
  FormCard,
  TableCard,
  ChartCard,
  GalleryCard,
  ListCard,
  ActionButton,
  ButtonVariant,
  CardAction,
  FormField,
  TableColumn,
  ChartType,
  ChartDataPoint,
  ChartOptions,
  ListItem,
} from './generative-ui';

export {
  RichCardSchema,
  InfoCardSchema,
  FormCardSchema,
  TableCardSchema,
  ChartCardSchema,
  GalleryCardSchema,
  ListCardSchema,
  ActionButtonSchema,
  ButtonVariantSchema,
  FormFieldSchema,
  TableColumnSchema,
  ChartTypeSchema,
  ChartDataPointSchema,
  ChartOptionsSchema,
  ListItemSchema,
  isInfoCard,
  isFormCard,
  isTableCard,
  isChartCard,
  isGalleryCard,
  isListCard,
  isRichCard,
} from './generative-ui';

// Attachment types
export type {
  Attachment,
  AttachmentType,
} from './attachment';

export {
  AttachmentSchema,
  AttachmentTypeSchema,
  isAttachment,
  isImageAttachment,
  isVideoAttachment,
  isAudioAttachment,
  isFileAttachment,
} from './attachment';
