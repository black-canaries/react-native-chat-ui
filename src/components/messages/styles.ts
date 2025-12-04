/**
 * Shared Message Styles
 */

import { StyleSheet } from 'react-native';

export const messageStyles = StyleSheet.create({
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  ownMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  messageContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  messageText: {
    lineHeight: 20,
  },
  timestamp: {
    marginTop: 4,
    opacity: 0.7,
  },
  avatarContainer: {
    marginRight: 8,
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusIcon: {
    marginLeft: 4,
  },
  codeBlock: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  codeContent: {
    padding: 12,
  },
  systemMessage: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    maxWidth: '70%',
  },
  systemMessageText: {
    textAlign: 'center',
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dateSeparator: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginVertical: 16,
  },
  messageGroup: {
    gap: 2,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageCaption: {
    marginTop: 8,
  },
  aiMessageContainer: {
    gap: 8,
  },
  toolCallIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  streamingCursor: {
    width: 2,
    height: 16,
    marginLeft: 2,
  },
});
