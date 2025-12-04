/**
 * MarkdownMessage Component
 *
 * Full markdown rendering with custom rules for chat context
 */

import React, { memo, useMemo } from 'react';
import Markdown, { type MarkdownProps } from 'react-native-markdown-display';
import { Linking, Alert } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { CodeBlock } from './CodeBlock';

export interface MarkdownMessageProps {
  /** Markdown content */
  content: string;
  /** Text color from theme */
  textColor?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  /** Custom link press handler */
  onLinkPress?: (url: string) => void;
  /** Custom code copy handler */
  onCodeCopy?: (code: string) => void;
}

export const MarkdownMessage = memo<MarkdownMessageProps>(
  ({ content, textColor = 'text', onLinkPress, onCodeCopy }) => {
    const { theme } = useTheme();

    // Markdown styles matching theme
    const markdownStyles = useMemo(
      () => ({
        body: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.md,
          fontFamily: theme.typography.fontFamily,
          lineHeight: 20,
        },
        heading1: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.xl,
          fontWeight: theme.typography.weights.bold,
          marginTop: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        },
        heading2: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.lg,
          fontWeight: theme.typography.weights.bold,
          marginTop: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        },
        heading3: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.md,
          fontWeight: theme.typography.weights.semibold,
          marginTop: theme.spacing.sm,
          marginBottom: theme.spacing.xs,
        },
        heading4: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.md,
          fontWeight: theme.typography.weights.semibold,
          marginTop: theme.spacing.sm,
          marginBottom: theme.spacing.xs,
        },
        heading5: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.semibold,
        },
        heading6: {
          color: theme.colors[textColor],
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.medium,
        },
        strong: {
          fontWeight: theme.typography.weights.bold,
        },
        em: {
          fontStyle: 'italic' as const,
        },
        link: {
          color: theme.colors.primary,
          textDecorationLine: 'underline' as const,
        },
        blockquote: {
          backgroundColor: theme.colors.surface,
          borderLeftColor: theme.colors.primary,
          borderLeftWidth: 3,
          paddingLeft: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          marginVertical: theme.spacing.sm,
        },
        code_inline: {
          backgroundColor: theme.colors.surface,
          color: theme.colors.primary,
          fontFamily: 'monospace',
          fontSize: theme.typography.sizes.sm,
          paddingHorizontal: 4,
          paddingVertical: 2,
          borderRadius: theme.borderRadius.sm,
        },
        code_block: {
          backgroundColor: theme.colors.surface,
          fontFamily: 'monospace',
          fontSize: theme.typography.sizes.sm,
          padding: theme.spacing.md,
          borderRadius: theme.borderRadius.md,
          marginVertical: theme.spacing.sm,
        },
        fence: {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          marginVertical: theme.spacing.sm,
        },
        list_item: {
          flexDirection: 'row' as const,
          marginVertical: theme.spacing.xs,
        },
        bullet_list: {
          marginVertical: theme.spacing.sm,
        },
        ordered_list: {
          marginVertical: theme.spacing.sm,
        },
        paragraph: {
          marginVertical: theme.spacing.xs,
        },
        table: {
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.md,
          marginVertical: theme.spacing.sm,
        },
        thead: {
          backgroundColor: theme.colors.surface,
        },
        th: {
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: theme.spacing.sm,
          fontWeight: theme.typography.weights.semibold,
        },
        td: {
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: theme.spacing.sm,
        },
        hr: {
          backgroundColor: theme.colors.border,
          height: 1,
          marginVertical: theme.spacing.md,
        },
        image: {
          borderRadius: theme.borderRadius.md,
          marginVertical: theme.spacing.sm,
        },
      }),
      [theme, textColor]
    );

    // Custom rules for rendering
    const rules = useMemo<MarkdownProps['rules']>(
      () => ({
        // Custom code block renderer
        fence: (node) => {
          // Extract language and code from the node
          const code = typeof node.content === 'string' ? node.content : '';
          const language = node.attributes?.className?.replace('language-', '') || '';

          return (
            <CodeBlock
              key={node.key}
              code={code}
              language={language}
              onCopy={onCodeCopy}
            />
          );
        },

        // Custom link handler
        link: (node) => {
          const href = node.attributes?.href || '';

          return (
            <Markdown
              key={node.key}
              onLinkPress={(url) => {
                if (onLinkPress) {
                  onLinkPress(url);
                } else {
                  // Default behavior
                  Linking.canOpenURL(url).then((supported) => {
                    if (supported) {
                      Linking.openURL(url);
                    } else {
                      Alert.alert('Error', 'Cannot open this URL');
                    }
                  });
                }
                return false; // Prevent default
              }}
            >
              {`[${node.content || ''}](${href})`}
            </Markdown>
          );
        },
      }),
      [onLinkPress, onCodeCopy]
    );

    return (
      <Markdown
        style={markdownStyles}
        rules={rules}
        mergeStyle
      >
        {content}
      </Markdown>
    );
  }
);

MarkdownMessage.displayName = 'MarkdownMessage';
