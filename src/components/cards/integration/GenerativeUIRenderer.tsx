/**
 * GenerativeUIRenderer Component
 *
 * Renders generative UI content from AI with mixed markdown and cards
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardRenderer } from '../CardRenderer';
import { QuickReplyGroup, type QuickReplyOption } from '../actions/QuickReplyGroup';
import type { RichCard } from '../../../types/generative-ui';

export interface GenerativeUIContent {
  /** Rich cards to display */
  cards?: readonly RichCard[];
  /** Quick reply options */
  quickReplies?: readonly QuickReplyOption[];
  /** Markdown content (if mixed with cards) */
  markdown?: string;
}

export interface GenerativeUIRendererProps {
  content: GenerativeUIContent;
  /** Callback when a card action is triggered */
  onAction?: (action: string, data?: any) => void;
  /** Custom card renderers */
  customRenderers?: Partial<Record<string, (card: any) => React.ReactNode>>;
  className?: string;
}

/**
 * GenerativeUIRenderer
 *
 * Renders generative UI content from AI including:
 * - Rich cards
 * - Quick replies
 * - Mixed markdown and card content
 *
 * @example
 * ```tsx
 * <GenerativeUIRenderer
 *   content={{
 *     cards: [infoCard, formCard],
 *     quickReplies: [{ id: '1', text: 'Yes' }, { id: '2', text: 'No' }]
 *   }}
 *   onAction={(action, data) => console.log(action, data)}
 * />
 * ```
 */
export const GenerativeUIRenderer = memo<GenerativeUIRendererProps>(
  ({ content, onAction, customRenderers, className }) => {
    const { theme } = useTheme();

    const handleQuickReply = (reply: QuickReplyOption) => {
      onAction?.('quick_reply', reply);
    };

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={styles.container}
      >
        {/* Cards */}
        {content.cards && content.cards.length > 0 && (
          <View style={[styles.cards, { gap: theme.spacing.md }]}>
            {content.cards.map((card) => (
              <CardRenderer
                key={card.id}
                card={card}
                customRenderers={customRenderers}
              />
            ))}
          </View>
        )}

        {/* Quick Replies */}
        {content.quickReplies && content.quickReplies.length > 0 && (
          <QuickReplyGroup
            replies={content.quickReplies}
            onSelect={handleQuickReply}
            style={
              content.cards && content.cards.length > 0
                ? { marginTop: theme.spacing.md }
                : undefined
            }
          />
        )}
      </View>
    );
  }
);

GenerativeUIRenderer.displayName = 'GenerativeUIRenderer';

const styles = StyleSheet.create({
  container: {
    // Styles handled inline with theme
  },
  cards: {
    // Gap handled inline with theme
  },
});
