/**
 * AlertCard Component
 *
 * Alert/notification card with color-coded variants
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Icon } from '../../base/Icon';
import { Pressable } from '../../base/Pressable';
import { ActionButtonGroup } from '../actions/ActionButtonGroup';
import type { ActionButton } from '../../../types/generative-ui';

export type AlertVariant = 'info' | 'warning' | 'error' | 'success';

export interface AlertCardProps {
  title: string;
  message: string;
  variant?: AlertVariant;
  actions?: readonly ActionButton[];
  onDismiss?: () => void;
  dismissible?: boolean;
  className?: string;
}

export const AlertCard = memo<AlertCardProps>(
  ({
    title,
    message,
    variant = 'info',
    actions,
    onDismiss,
    dismissible = true,
    className,
  }) => {
    const { theme } = useTheme();

    const getVariantConfig = () => {
      switch (variant) {
        case 'error':
          return {
            color: theme.colors.error,
            icon: 'alert-circle',
          };
        case 'warning':
          return {
            color: '#FF9500', // Orange for warning
            icon: 'warning',
          };
        case 'success':
          return {
            color: theme.colors.success,
            icon: 'checkmark-circle',
          };
        case 'info':
        default:
          return {
            color: theme.colors.primary,
            icon: 'information-circle',
          };
      }
    };

    const variantConfig = getVariantConfig();

    return (
      <CardContainer variant="outlined" className={className}>
        <View
          style={[
            styles.container,
            { borderLeftWidth: 4, borderLeftColor: variantConfig.color },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Icon
              name={variantConfig.icon}
              size="md"
              customColor={variantConfig.color}
              style={styles.icon}
            />
            <Text
              style={{
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.bold,
                color: theme.colors.text,
                flex: 1,
              }}
            >
              {title}
            </Text>
            {dismissible && onDismiss && (
              <Pressable
                onPress={onDismiss}
                style={styles.dismissButton}
                accessibilityLabel="Dismiss alert"
                accessibilityRole="button"
              >
                <Icon
                  name="close"
                  size="sm"
                  customColor={theme.colors.textSecondary}
                />
              </Pressable>
            )}
          </View>

          {/* Message */}
          <Text
            style={{
              fontSize: theme.typography.sizes.sm,
              color: theme.colors.textSecondary,
              marginTop: theme.spacing.sm,
              lineHeight: theme.typography.sizes.sm * 1.5,
            }}
          >
            {message}
          </Text>

          {/* Actions */}
          {actions && actions.length > 0 && (
            <View style={{ marginTop: theme.spacing.md }}>
              <ActionButtonGroup actions={actions} layout="horizontal" />
            </View>
          )}
        </View>
      </CardContainer>
    );
  }
);

AlertCard.displayName = 'AlertCard';

const styles = StyleSheet.create({
  container: {
    paddingLeft: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 8,
  },
  dismissButton: {
    padding: 4,
  },
});
