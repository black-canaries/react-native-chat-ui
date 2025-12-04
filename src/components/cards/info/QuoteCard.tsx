/**
 * QuoteCard Component
 *
 * Blockquote-style card for citations and quotes
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';

export interface QuoteCardProps {
  quote: string;
  attribution?: string;
  source?: string;
  className?: string;
}

export const QuoteCard = memo<QuoteCardProps>(
  ({ quote, attribution, source, className }) => {
    const { theme } = useTheme();

    return (
      <CardContainer variant="outlined" className={className}>
        <View
          style={[
            styles.container,
            {
              borderLeftWidth: 4,
              borderLeftColor: theme.colors.primary,
              paddingLeft: theme.spacing.md,
            },
          ]}
        >
          {/* Quote mark */}
          <Text
            style={{
              fontSize: 48,
              lineHeight: 48,
              color: theme.colors.primary,
              opacity: 0.3,
              fontWeight: theme.typography.weights.bold,
              marginBottom: -12,
            }}
          >
            "
          </Text>

          {/* Quote text */}
          <Text
            style={{
              fontSize: theme.typography.sizes.md,
              fontStyle: 'italic',
              color: theme.colors.text,
              lineHeight: theme.typography.sizes.md * 1.6,
              marginBottom: theme.spacing.md,
            }}
          >
            {quote}
          </Text>

          {/* Attribution and source */}
          {(attribution || source) && (
            <View style={styles.attribution}>
              {attribution && (
                <Text
                  style={{
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.semibold,
                    color: theme.colors.text,
                  }}
                >
                  {attribution}
                </Text>
              )}
              {source && (
                <Text
                  style={{
                    fontSize: theme.typography.sizes.sm,
                    color: theme.colors.textSecondary,
                    marginTop: 2,
                  }}
                >
                  {source}
                </Text>
              )}
            </View>
          )}
        </View>
      </CardContainer>
    );
  }
);

QuoteCard.displayName = 'QuoteCard';

const styles = StyleSheet.create({
  container: {
    // Additional styles handled inline with theme
  },
  attribution: {
    alignItems: 'flex-end',
  },
});
