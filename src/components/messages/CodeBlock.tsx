/**
 * CodeBlock Component
 *
 * Syntax highlighted code block with copy functionality
 */

import React, { memo, useState, useCallback } from 'react';
import { ScrollView, StyleSheet, Alert, Clipboard } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { Pressable } from '../base/Pressable';
import { Icon } from '../base/Icon';
import { Badge } from '../base/Badge';
import { messageStyles } from './styles';

export interface CodeBlockProps {
  /** Code content */
  code: string;
  /** Programming language for syntax highlighting */
  language?: string;
  /** Whether to show line numbers */
  showLineNumbers?: boolean;
  /** Custom copy handler */
  onCopy?: (code: string) => void;
}

/**
 * Note: This is a placeholder for syntax highlighting.
 * In production, use a library like react-syntax-highlighter or prism
 * to provide proper syntax highlighting based on the language.
 */

export const CodeBlock = memo<CodeBlockProps>(
  ({ code, language, showLineNumbers = false, onCopy }) => {
    const { theme } = useTheme();
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
      if (onCopy) {
        onCopy(code);
      } else {
        // Default copy behavior
        try {
          await Clipboard.setString(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (error) {
          Alert.alert('Error', 'Failed to copy code');
        }
      }
    }, [code, onCopy]);

    const lines = code.split('\n');

    return (
      <Box style={[messageStyles.codeBlock, { backgroundColor: theme.colors.surface }]}>
        {/* Header with language badge and copy button */}
        <Box
          style={[
            messageStyles.codeHeader,
            { borderBottomWidth: 1, borderBottomColor: theme.colors.border },
          ]}
        >
          {language && (
            <Badge variant="neutral" size="sm">
              {language}
            </Badge>
          )}
          <Pressable
            onPress={handleCopy}
            style={styles.copyButton}
            accessibilityLabel="Copy code"
            accessibilityHint="Copies the code to clipboard"
          >
            <Icon
              name={copied ? 'checkmark' : 'copy'}
              size="sm"
              color="textSecondary"
            />
            <Text size="xs" color="textSecondary" style={styles.copyText}>
              {copied ? 'Copied!' : 'Copy'}
            </Text>
          </Pressable>
        </Box>

        {/* Code content */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={messageStyles.codeContent}
        >
          <Box>
            {lines.map((line, index) => (
              <Box key={index} style={styles.line}>
                {showLineNumbers && (
                  <Text
                    size="sm"
                    color="textSecondary"
                    style={styles.lineNumber}
                  >
                    {(index + 1).toString().padStart(3, ' ')}
                  </Text>
                )}
                <Text
                  size="sm"
                  style={[
                    styles.codeText,
                    { fontFamily: 'monospace', color: theme.colors.text },
                  ]}
                  selectable
                >
                  {line || ' '}
                </Text>
              </Box>
            ))}
          </Box>
        </ScrollView>
      </Box>
    );
  }
);

CodeBlock.displayName = 'CodeBlock';

const styles = StyleSheet.create({
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  copyText: {
    marginLeft: 4,
  },
  line: {
    flexDirection: 'row',
    minHeight: 20,
  },
  lineNumber: {
    marginRight: 12,
    opacity: 0.5,
    fontFamily: 'monospace',
    minWidth: 30,
    textAlign: 'right',
  },
  codeText: {
    lineHeight: 20,
  },
});
