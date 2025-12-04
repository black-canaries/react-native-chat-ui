/**
 * ActionButtonGroup Component
 *
 * Group of action buttons with configurable layout
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardActionButton } from './ActionButton';
import type { ActionButton as ActionButtonType } from '../../../types/generative-ui';

export type ButtonLayout = 'horizontal' | 'vertical' | 'grid';

export interface ActionButtonGroupProps {
  actions: readonly ActionButtonType[];
  layout?: ButtonLayout;
  className?: string;
}

export const ActionButtonGroup = memo<ActionButtonGroupProps>(
  ({ actions, layout = 'horizontal', className }) => {
    const { theme } = useTheme();

    if (actions.length === 0) {
      return null;
    }

    const getLayoutStyle = () => {
      switch (layout) {
        case 'vertical':
          return {
            flexDirection: 'column' as const,
            gap: theme.spacing.sm,
          };
        case 'grid':
          return {
            flexDirection: 'row' as const,
            flexWrap: 'wrap' as const,
            gap: theme.spacing.sm,
          };
        case 'horizontal':
        default:
          return {
            flexDirection: 'row' as const,
            gap: theme.spacing.sm,
          };
      }
    };

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[styles.container, getLayoutStyle()]}
      >
        {actions.map((action) => (
          <CardActionButton
            key={action.id}
            label={action.label}
            onPress={action.action}
            variant={action.variant}
            icon={action.icon}
            disabled={action.disabled}
            fullWidth={layout === 'vertical'}
            style={layout === 'grid' && styles.gridButton}
          />
        ))}
      </View>
    );
  }
);

ActionButtonGroup.displayName = 'ActionButtonGroup';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  gridButton: {
    flex: 1,
    minWidth: '45%',
  },
});
