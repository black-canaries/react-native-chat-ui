/**
 * AIMessageWithCards Component
 *
 * AI message that includes generative UI cards
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { AIMessage } from '../../messages/AIMessage';
import { GenerativeUIRenderer, type GenerativeUIContent } from './GenerativeUIRenderer';
import type { AIMessage as AIMessageType } from '../../../types/message';

export interface AIMessageWithCardsProps {
  /** The AI message */
  message: AIMessageType;
  /** Generative UI content */
  content: GenerativeUIContent;
  /** Callback when a card action is triggered */
  onCardAction?: (action: string, data?: any) => void;
  /** Custom card renderers */
  customRenderers?: Partial<Record<string, (card: any) => React.ReactNode>>;
  /** Whether message is currently streaming */
  isStreaming?: boolean;
  /** Regenerate button callback */
  onRegenerate?: () => void;
  /** Link press handler */
  onLinkPress?: (url: string) => void;
  /** Code copy handler */
  onCodeCopy?: (code: string) => void;
  className?: string;
}

/**
 * AIMessageWithCards
 *
 * Combines an AI message with rich generative UI cards.
 * Useful for AI responses that include interactive elements.
 *
 * @example
 * ```tsx
 * <AIMessageWithCards
 *   message={aiMessage}
 *   content={{
 *     cards: [infoCard, formCard],
 *     quickReplies: [{ id: '1', text: 'Continue' }]
 *   }}
 *   onCardAction={(action, data) => {
 *     console.log('Card action:', action, data);
 *   }}
 * />
 * ```
 */
export const AIMessageWithCards = memo<AIMessageWithCardsProps>(
  ({
    message,
    content,
    onCardAction,
    customRenderers,
    isStreaming,
    onRegenerate,
    onLinkPress,
    onCodeCopy,
    className,
  }) => {
    const { theme } = useTheme();

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={styles.container}
      >
        {/* AI Message */}
        <AIMessage
          message={message}
          isStreaming={isStreaming}
          onRegenerate={onRegenerate}
          onLinkPress={onLinkPress}
          onCodeCopy={onCodeCopy}
        />

        {/* Generative UI Content */}
        {(content.cards?.length || content.quickReplies?.length) && (
          <View
            style={[
              styles.cardsContainer,
              {
                marginTop: theme.spacing.sm,
                marginLeft: 48, // Align with AI message avatar
              },
            ]}
          >
            <GenerativeUIRenderer
              content={content}
              onAction={onCardAction}
              customRenderers={customRenderers}
            />
          </View>
        )}
      </View>
    );
  }
);

AIMessageWithCards.displayName = 'AIMessageWithCards';

const styles = StyleSheet.create({
  container: {
    // Styles handled inline with theme
  },
  cardsContainer: {
    // Styles handled inline with theme
  },
});
