/**
 * ChatInput Component
 *
 * Main input component for composing and sending messages
 */

import React, { useState, useCallback, type ReactNode } from 'react';
import { View, StyleSheet, Keyboard } from 'react-native';
import type { Attachment } from '../../types';
import { useTheme } from '../../providers/ThemeProvider';
import { TextInputArea } from './TextInputArea';
import { SendButton } from './SendButton';
import { AttachmentButton } from './AttachmentButton';
import { AttachmentPreview } from './AttachmentPreview';
import { ImagePicker } from './ImagePicker';

export interface ChatInputProps {
  /** Callback when message is sent */
  onSend: (content: string, attachments?: Attachment[]) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Maximum character length */
  maxLength?: number;
  /** Whether to allow image attachments */
  allowImages?: boolean;
  /** Maximum number of attachments */
  maxAttachments?: number;
  /** Callback when attachment button is pressed (overrides default) */
  onAttachmentPress?: () => void;
  /** Custom actions to display on the left side */
  leftActions?: ReactNode;
  /** Custom actions to display on the right side (before send button) */
  rightActions?: ReactNode;
  /** Whether to auto-focus the input */
  autoFocus?: boolean;
  /** Whether to submit on Enter key (for physical keyboards) */
  submitOnEnter?: boolean;
  /** Custom test ID for testing */
  testID?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  placeholder = 'Type a message...',
  disabled = false,
  maxLength,
  allowImages = true,
  maxAttachments = 5,
  onAttachmentPress,
  leftActions,
  rightActions,
  autoFocus = false,
  submitOnEnter = false,
  testID = 'chat-input',
}) => {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const canSend = (text.trim().length > 0 || attachments.length > 0) && !disabled;

  const handleSend = useCallback(async () => {
    if (!canSend || isSending) return;

    const messageText = text.trim();
    const messageAttachments = attachments.length > 0 ? attachments : undefined;

    // Clear input immediately for better UX
    setText('');
    setAttachments([]);
    Keyboard.dismiss();

    // Set sending state
    setIsSending(true);

    try {
      await onSend(messageText, messageAttachments);
    } catch (error) {
      console.error('Error sending message:', error);
      // Optionally restore the message on error
      setText(messageText);
      if (messageAttachments) {
        setAttachments(messageAttachments);
      }
    } finally {
      setIsSending(false);
    }
  }, [text, attachments, canSend, isSending, onSend]);

  const handleTextChange = useCallback((newText: string) => {
    setText(newText);
  }, []);

  const handleAttachmentPress = useCallback(() => {
    if (onAttachmentPress) {
      onAttachmentPress();
    } else {
      setIsImagePickerVisible(true);
    }
  }, [onAttachmentPress]);

  const handleImagesSelected = useCallback(
    (newAttachments: Attachment[]) => {
      const totalAttachments = attachments.length + newAttachments.length;
      if (totalAttachments > maxAttachments) {
        const remaining = maxAttachments - attachments.length;
        setAttachments([...attachments, ...newAttachments.slice(0, remaining)]);
      } else {
        setAttachments([...attachments, ...newAttachments]);
      }
    },
    [attachments, maxAttachments]
  );

  const handleRemoveAttachment = useCallback((attachmentId: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
  }, []);

  const handleKeyPress = useCallback(
    (e: any) => {
      if (
        submitOnEnter &&
        e.nativeEvent.key === 'Enter' &&
        !e.nativeEvent.shiftKey
      ) {
        e.preventDefault();
        handleSend();
      }
    },
    [submitOnEnter, handleSend]
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      testID={testID}
    >
      <AttachmentPreview
        attachments={attachments}
        onRemove={handleRemoveAttachment}
      />

      <View style={styles.inputRow}>
        {leftActions}

        {allowImages && !onAttachmentPress && (
          <AttachmentButton
            onPress={handleAttachmentPress}
            disabled={disabled || attachments.length >= maxAttachments}
          />
        )}

        <TextInputArea
          value={text}
          onChange={handleTextChange}
          placeholder={placeholder}
          maxLength={maxLength}
          editable={!disabled}
          autoFocus={autoFocus}
          onKeyPress={handleKeyPress}
        />

        {rightActions}

        <SendButton
          onPress={handleSend}
          disabled={!canSend}
          loading={isSending}
        />
      </View>

      {allowImages && !onAttachmentPress && (
        <ImagePicker
          visible={isImagePickerVisible}
          onClose={() => setIsImagePickerVisible(false)}
          onSelect={handleImagesSelected}
          maxCount={maxAttachments - attachments.length}
        />
      )}
    </View>
  );
};

ChatInput.displayName = 'ChatInput';

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
});
