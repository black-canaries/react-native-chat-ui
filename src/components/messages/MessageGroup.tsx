/**
 * MessageGroup Component
 *
 * Groups consecutive messages from the same sender
 */

import React, { memo, ReactNode } from 'react';
import type { Message } from '../../types/message';
import { Box } from '../base/Box';
import { messageStyles } from './styles';

export interface MessageGroupProps {
  /** Messages in this group (from same sender) */
  messages: readonly Message[];
  /** Custom render function for individual messages */
  renderMessage: (message: Message, index: number, showAvatar: boolean) => ReactNode;
}

/**
 * Check if messages are from the same sender
 */
const isSameSender = (msg1: Message, msg2: Message): boolean => {
  const sender1 = msg1.sender;
  const sender2 = msg2.sender;

  if (sender1.type !== sender2.type) {
    return false;
  }

  switch (sender1.type) {
    case 'user':
      return (
        sender2.type === 'user' && sender1.userId === sender2.userId
      );
    case 'ai':
      return (
        sender2.type === 'ai' && sender1.agentId === sender2.agentId
      );
    case 'system':
      return sender2.type === 'system';
    default:
      return false;
  }
};

/**
 * Group consecutive messages from same sender
 */
export const groupMessages = (
  messages: readonly Message[]
): Array<readonly Message[]> => {
  if (messages.length === 0) {
    return [];
  }

  const groups: Array<readonly Message[]> = [];
  let currentGroup: Message[] = [messages[0]];

  for (let i = 1; i < messages.length; i++) {
    const currentMessage = messages[i];
    const previousMessage = messages[i - 1];

    // Check if messages should be grouped
    const shouldGroup =
      isSameSender(currentMessage, previousMessage) &&
      // System messages are never grouped
      currentMessage.type !== 'system';

    if (shouldGroup) {
      currentGroup.push(currentMessage);
    } else {
      groups.push(currentGroup);
      currentGroup = [currentMessage];
    }
  }

  // Add the last group
  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }

  return groups;
};

export const MessageGroup = memo<MessageGroupProps>(
  ({ messages, renderMessage }) => {
    if (messages.length === 0) {
      return null;
    }

    return (
      <Box style={messageStyles.messageGroup}>
        {messages.map((message, index) => {
          // Show avatar only on the last message of the group
          const showAvatar = index === messages.length - 1;
          return (
            <Box key={message.id}>
              {renderMessage(message, index, showAvatar)}
            </Box>
          );
        })}
      </Box>
    );
  }
);

MessageGroup.displayName = 'MessageGroup';
