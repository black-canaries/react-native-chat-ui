/**
 * SelectCard Component
 *
 * Single or multi-select options card
 */

import React, { memo, useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Pressable } from '../../base/Pressable';
import { Icon } from '../../base/Icon';

export interface SelectOption {
  id: string;
  label: string;
  description?: string;
}

export interface SelectCardProps {
  title: string;
  options: readonly SelectOption[];
  multiSelect?: boolean;
  onSelect: (selectedIds: string[]) => void;
  defaultSelected?: string[];
  className?: string;
}

export const SelectCard = memo<SelectCardProps>(
  ({
    title,
    options,
    multiSelect = false,
    onSelect,
    defaultSelected = [],
    className,
  }) => {
    const { theme } = useTheme();
    const [selected, setSelected] = useState<Set<string>>(
      new Set(defaultSelected)
    );

    const handleSelect = useCallback(
      (optionId: string) => {
        const newSelected = new Set(selected);

        if (multiSelect) {
          if (newSelected.has(optionId)) {
            newSelected.delete(optionId);
          } else {
            newSelected.add(optionId);
          }
        } else {
          newSelected.clear();
          newSelected.add(optionId);
        }

        setSelected(newSelected);
        onSelect(Array.from(newSelected));
      },
      [selected, multiSelect, onSelect]
    );

    return (
      <CardContainer variant="elevated" className={className}>
        {/* Title */}
        <Text
          style={{
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
          }}
        >
          {title}
        </Text>

        {/* Options */}
        <View style={styles.options}>
          {options.map((option) => {
            const isSelected = selected.has(option.id);

            return (
              <Pressable
                key={option.id}
                onPress={() => handleSelect(option.id)}
                animation="scale"
                style={[
                  styles.option,
                  {
                    backgroundColor: isSelected
                      ? theme.colors.primary + '15' // 15% opacity
                      : theme.colors.surface,
                    borderColor: isSelected
                      ? theme.colors.primary
                      : theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                  },
                ]}
                accessibilityRole={multiSelect ? 'checkbox' : 'radio'}
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={option.label}
              >
                <View style={styles.optionContent}>
                  {/* Selection indicator */}
                  <View
                    style={[
                      styles.indicator,
                      multiSelect ? styles.checkbox : styles.radio,
                      {
                        borderColor: isSelected
                          ? theme.colors.primary
                          : theme.colors.border,
                        backgroundColor: isSelected
                          ? theme.colors.primary
                          : 'transparent',
                      },
                    ]}
                  >
                    {isSelected && (
                      <Icon
                        name="checkmark"
                        size={16}
                        customColor={theme.colors.onPrimary}
                      />
                    )}
                  </View>

                  {/* Text content */}
                  <View style={styles.textContent}>
                    <Text
                      style={{
                        fontSize: theme.typography.sizes.md,
                        fontWeight: theme.typography.weights.semibold,
                        color: theme.colors.text,
                      }}
                    >
                      {option.label}
                    </Text>
                    {option.description && (
                      <Text
                        style={{
                          fontSize: theme.typography.sizes.sm,
                          color: theme.colors.textSecondary,
                          marginTop: 4,
                        }}
                      >
                        {option.description}
                      </Text>
                    )}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </CardContainer>
    );
  }
);

SelectCard.displayName = 'SelectCard';

const styles = StyleSheet.create({
  options: {
    gap: 12,
  },
  option: {
    borderWidth: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    width: 24,
    height: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkbox: {
    borderRadius: 4,
  },
  radio: {
    borderRadius: 12,
  },
  textContent: {
    flex: 1,
  },
});
