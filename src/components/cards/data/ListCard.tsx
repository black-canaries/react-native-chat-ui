/**
 * ListCard Component
 *
 * Formatted list display with rich list items
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Pressable } from '../../base/Pressable';
import { Icon } from '../../base/Icon';
import type { ListCard as ListCardData } from '../../../types/generative-ui';

export interface ListCardProps {
  card: ListCardData;
  className?: string;
}

export const ListCard = memo<ListCardProps>(({ card, className }) => {
  const { theme } = useTheme();

  return (
    <CardContainer variant="elevated" className={className}>
      {/* Title */}
      {card.title && (
        <Text
          style={{
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
          }}
        >
          {card.title}
        </Text>
      )}

      {/* List items */}
      <View style={styles.list}>
        {card.items.map((item, index) => {
          const isLastItem = index === card.items.length - 1;
          const ItemWrapper = item.action ? Pressable : View;

          return (
            <ItemWrapper
              key={item.id}
              onPress={item.action}
              style={[
                styles.item,
                {
                  paddingVertical: theme.spacing.sm,
                  borderBottomWidth: isLastItem ? 0 : 1,
                  borderBottomColor: theme.colors.border,
                },
              ]}
              accessibilityRole={item.action ? 'button' : undefined}
              accessibilityLabel={item.title}
            >
              <View style={styles.itemContent}>
                {/* Icon */}
                {item.icon && (
                  <Icon
                    name={item.icon}
                    size="md"
                    customColor={theme.colors.primary}
                    style={styles.itemIcon}
                  />
                )}

                {/* Text content */}
                <View style={styles.itemText}>
                  <Text
                    style={{
                      fontSize: theme.typography.sizes.md,
                      fontWeight: theme.typography.weights.semibold,
                      color: theme.colors.text,
                    }}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  {item.subtitle && (
                    <Text
                      style={{
                        fontSize: theme.typography.sizes.sm,
                        color: theme.colors.textSecondary,
                        marginTop: 2,
                      }}
                      numberOfLines={2}
                    >
                      {item.subtitle}
                    </Text>
                  )}
                </View>

                {/* Trailing icon for actionable items */}
                {item.action && (
                  <Icon
                    name="chevron-right"
                    size="sm"
                    customColor={theme.colors.textSecondary}
                  />
                )}
              </View>
            </ItemWrapper>
          );
        })}
      </View>
    </CardContainer>
  );
});

ListCard.displayName = 'ListCard';

const styles = StyleSheet.create({
  list: {
    // Gap handled by border bottom
  },
  item: {
    // Styles handled inline with theme
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    marginRight: 12,
  },
  itemText: {
    flex: 1,
  },
});
