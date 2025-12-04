/**
 * TextMessage Component
 *
 * Plain text message with link detection
 */

import React, { memo, useCallback } from 'react';
import { Linking, Alert, StyleSheet } from 'react-native';
import { Text } from '../base/Text';
import { useTheme } from '../../providers/ThemeProvider';
import { messageStyles } from './styles';

export interface TextMessageProps {
  /** Message content */
  content: string;
  /** Text color from theme */
  textColor?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Custom link press handler */
  onLinkPress?: (url: string) => void;
  /** Whether text is selectable */
  selectable?: boolean;
}

// Simple URL detection regex
const URL_REGEX =
  /(?:https?:\/\/)?(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)/gi;

/**
 * Parse text and extract links
 */
const parseTextWithLinks = (
  text: string
): Array<{ type: 'text' | 'link'; content: string }> => {
  const parts: Array<{ type: 'text' | 'link'; content: string }> = [];
  let lastIndex = 0;

  const matches = Array.from(text.matchAll(URL_REGEX));

  matches.forEach((match) => {
    const url = match[0];
    const index = match.index!;

    // Add text before link
    if (index > lastIndex) {
      parts.push({
        type: 'text',
        content: text.substring(lastIndex, index),
      });
    }

    // Add link
    parts.push({
      type: 'link',
      content: url,
    });

    lastIndex = index + url.length;
  });

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push({
      type: 'text',
      content: text.substring(lastIndex),
    });
  }

  // If no links found, return original text
  return parts.length === 0 ? [{ type: 'text', content: text }] : parts;
};

/**
 * Ensure URL has a protocol
 */
const ensureProtocol = (url: string): string => {
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  return url;
};

export const TextMessage = memo<TextMessageProps>(
  ({
    content,
    textColor = 'text',
    onLinkPress,
    selectable = true,
  }) => {

    const handleLinkPress = useCallback(
      async (url: string) => {
        const fullUrl = ensureProtocol(url);

        if (onLinkPress) {
          onLinkPress(fullUrl);
          return;
        }

        // Default behavior: open in browser
        try {
          const supported = await Linking.canOpenURL(fullUrl);
          if (supported) {
            await Linking.openURL(fullUrl);
          } else {
            Alert.alert('Error', 'Cannot open this URL');
          }
        } catch (error) {
          Alert.alert('Error', 'Failed to open URL');
        }
      },
      [onLinkPress]
    );

    const parts = parseTextWithLinks(content);

    return (
      <Text
        color={textColor}
        style={messageStyles.messageText}
        selectable={selectable}
      >
        {parts.map((part, index) => {
          if (part.type === 'link') {
            return (
              <Text
                key={index}
                color="primary"
                style={styles.link}
                onPress={() => handleLinkPress(part.content)}
                accessibilityRole="link"
                accessibilityLabel={`Link to ${part.content}`}
              >
                {part.content}
              </Text>
            );
          }
          return <Text key={index}>{part.content}</Text>;
        })}
      </Text>
    );
  }
);

TextMessage.displayName = 'TextMessage';

const styles = StyleSheet.create({
  link: {
    textDecorationLine: 'underline',
  },
});
