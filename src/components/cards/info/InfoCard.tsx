/**
 * InfoCard Component
 *
 * General information display card
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Icon } from '../../base/Icon';
import { ActionButtonGroup } from '../actions/ActionButtonGroup';
import type { InfoCard as InfoCardData } from '../../../types/generative-ui';

export interface InfoCardProps {
  card: InfoCardData;
  className?: string;
}

export const InfoCard = memo<InfoCardProps>(({ card, className }) => {
  const { theme } = useTheme();

  return (
    <CardContainer variant="elevated" className={className}>
      {/* Header with icon and title */}
      <View style={styles.header}>
        {card.icon && (
          <Icon
            name={card.icon}
            size="lg"
            customColor={card.iconColor || theme.colors.primary}
            style={styles.icon}
          />
        )}
        <Text
          style={{
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
            flex: 1,
          }}
        >
          {card.title}
        </Text>
      </View>

      {/* Description */}
      {card.description && (
        <Text
          style={{
            fontSize: theme.typography.sizes.md,
            color: theme.colors.textSecondary,
            marginTop: theme.spacing.sm,
            lineHeight: theme.typography.sizes.md * 1.5,
          }}
        >
          {card.description}
        </Text>
      )}

      {/* Metadata */}
      {card.metadata && Object.keys(card.metadata).length > 0 && (
        <View
          style={[
            styles.metadata,
            {
              marginTop: theme.spacing.md,
              paddingTop: theme.spacing.md,
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
            },
          ]}
        >
          {Object.entries(card.metadata).map(([key, value]) => (
            <View key={key} style={styles.metadataRow}>
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  color: theme.colors.textSecondary,
                  flex: 1,
                }}
              >
                {key}
              </Text>
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.text,
                  flex: 2,
                }}
                numberOfLines={2}
              >
                {String(value)}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Actions */}
      {card.actions && card.actions.length > 0 && (
        <View style={{ marginTop: theme.spacing.md }}>
          <ActionButtonGroup actions={card.actions} layout="horizontal" />
        </View>
      )}
    </CardContainer>
  );
});

InfoCard.displayName = 'InfoCard';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 12,
  },
  metadata: {
    gap: 8,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
});
