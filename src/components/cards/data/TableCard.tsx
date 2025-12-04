/**
 * TableCard Component
 *
 * Tabular data display with optional sorting
 */

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Pressable } from '../../base/Pressable';
import { Icon } from '../../base/Icon';
import type { TableCard as TableCardData } from '../../../types/generative-ui';

export interface TableCardProps {
  card: TableCardData;
  className?: string;
}

type SortDirection = 'asc' | 'desc' | null;

export const TableCard = memo<TableCardProps>(({ card, className }) => {
  const { theme } = useTheme();
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [expanded, setExpanded] = useState(false);

  const maxRowsToShow = card.pageSize || 10;
  const hasMoreRows = card.rows.length > maxRowsToShow;

  const handleSort = useCallback(
    (columnId: string) => {
      if (!card.sortable) return;

      const column = card.columns.find((col) => col.id === columnId);
      if (!column?.sortable) return;

      if (sortColumn === columnId) {
        // Cycle through: asc -> desc -> null
        if (sortDirection === 'asc') {
          setSortDirection('desc');
        } else if (sortDirection === 'desc') {
          setSortDirection(null);
          setSortColumn(null);
        }
      } else {
        setSortColumn(columnId);
        setSortDirection('asc');
      }
    },
    [card.sortable, sortColumn, sortDirection, card.columns]
  );

  const sortedRows = useMemo(() => {
    if (!sortColumn || !sortDirection) {
      return card.rows;
    }

    const column = card.columns.find((col) => col.id === sortColumn);
    if (!column) return card.rows;

    return [...card.rows].sort((a, b) => {
      const aVal = a[column.accessor];
      const bVal = b[column.accessor];

      if (aVal === bVal) return 0;

      const comparison =
        typeof aVal === 'string' && typeof bVal === 'string'
          ? aVal.localeCompare(bVal)
          : aVal < bVal
          ? -1
          : 1;

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [card.rows, card.columns, sortColumn, sortDirection]);

  const displayedRows = expanded ? sortedRows : sortedRows.slice(0, maxRowsToShow);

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

      {/* Table */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View
            style={[
              styles.row,
              styles.headerRow,
              {
                backgroundColor: theme.colors.surfaceVariant,
                borderBottomWidth: 2,
                borderBottomColor: theme.colors.border,
              },
            ]}
          >
            {card.columns.map((column) => (
              <Pressable
                key={column.id}
                onPress={() => handleSort(column.id)}
                disabled={!card.sortable || !column.sortable}
                style={[
                  styles.cell,
                  styles.headerCell,
                  { minWidth: column.width || 120 } as any,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Sort by ${column.header}`}
              >
                <Text
                  style={{
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.bold,
                    color: theme.colors.text,
                  }}
                >
                  {column.header}
                </Text>
                {card.sortable && column.sortable && sortColumn === column.id && (
                  <Icon
                    name={sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'}
                    size="sm"
                    customColor={theme.colors.primary}
                    style={styles.sortIcon}
                  />
                )}
              </Pressable>
            ))}
          </View>

          {/* Rows */}
          {displayedRows.map((row, index) => (
            <View
              key={index}
              style={[
                styles.row,
                {
                  backgroundColor:
                    index % 2 === 0 ? 'transparent' : theme.colors.surface,
                  borderBottomWidth: 1,
                  borderBottomColor: theme.colors.border,
                },
              ]}
            >
              {card.columns.map((column) => (
                <View
                  key={column.id}
                  style={[styles.cell, { minWidth: column.width || 120 } as any]}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.sizes.sm,
                      color: theme.colors.text,
                    }}
                    numberOfLines={2}
                  >
                    {String(row[column.accessor] ?? '')}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Expand/Collapse button */}
      {hasMoreRows && (
        <Pressable
          onPress={() => setExpanded(!expanded)}
          style={[
            styles.expandButton,
            {
              marginTop: theme.spacing.md,
              paddingVertical: theme.spacing.sm,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Show less' : 'Show more'}
        >
          <Text
            style={{
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              color: theme.colors.primary,
              textAlign: 'center',
            }}
          >
            {expanded
              ? 'Show Less'
              : `Show ${card.rows.length - maxRowsToShow} More`}
          </Text>
        </Pressable>
      )}
    </CardContainer>
  );
});

TableCard.displayName = 'TableCard';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  headerRow: {
    // Additional styles handled inline
  },
  cell: {
    padding: 12,
    justifyContent: 'center',
  },
  headerCell: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortIcon: {
    marginLeft: 4,
  },
  expandButton: {
    alignItems: 'center',
  },
});
