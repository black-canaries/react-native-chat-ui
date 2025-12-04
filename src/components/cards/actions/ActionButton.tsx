/**
 * ActionButton Component
 *
 * Button within cards with various visual styles
 */

import React, { memo, useCallback } from 'react';
import { StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { Pressable } from '../../base/Pressable';
import { Text } from '../../base/Text';
import { Icon } from '../../base/Icon';
import type { ButtonVariant } from '../../../types/generative-ui';

export interface CardActionButtonProps {
  label: string;
  onPress: () => void | Promise<void>;
  variant?: ButtonVariant;
  icon?: string;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  style?: any;
}

export const CardActionButton = memo<CardActionButtonProps>(
  ({
    label,
    onPress,
    variant = 'primary',
    icon,
    disabled = false,
    loading = false,
    fullWidth = false,
    className,
    style,
  }) => {
    const { theme } = useTheme();

    const getVariantStyle = () => {
      switch (variant) {
        case 'primary':
          return {
            container: {
              backgroundColor: theme.colors.primary,
            },
            text: {
              color: theme.colors.onPrimary,
            },
          };
        case 'secondary':
          return {
            container: {
              backgroundColor: theme.colors.secondary,
            },
            text: {
              color: theme.colors.onPrimary,
            },
          };
        case 'outline':
          return {
            container: {
              backgroundColor: 'transparent',
              borderWidth: 1,
              borderColor: theme.colors.border,
            },
            text: {
              color: theme.colors.text,
            },
          };
        case 'ghost':
          return {
            container: {
              backgroundColor: 'transparent',
            },
            text: {
              color: theme.colors.primary,
            },
          };
        case 'danger':
          return {
            container: {
              backgroundColor: theme.colors.error,
            },
            text: {
              color: theme.colors.onPrimary,
            },
          };
        default:
          return {
            container: {
              backgroundColor: theme.colors.primary,
            },
            text: {
              color: theme.colors.onPrimary,
            },
          };
      }
    };

    const variantStyle = getVariantStyle();

    const handlePress = useCallback(async () => {
      if (disabled || loading) return;
      await onPress();
    }, [onPress, disabled, loading]);

    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled || loading}
        animation="scale"
        haptic
        className={className}
        style={[
          styles.container,
          {
            borderRadius: theme.borderRadius.md,
            paddingVertical: theme.spacing.sm,
            paddingHorizontal: theme.spacing.md,
          },
          variantStyle.container,
          fullWidth && styles.fullWidth,
          style,
        ]}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: disabled || loading, busy: loading }}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variantStyle.text.color}
            style={styles.loader}
          />
        ) : (
          <>
            {icon && (
              <Icon
                name={icon}
                size="sm"
                customColor={variantStyle.text.color}
                style={styles.icon}
              />
            )}
            <Text
              style={[
                styles.label,
                {
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.semibold,
                },
                variantStyle.text,
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </>
        )}
      </Pressable>
    );
  }
);

CardActionButton.displayName = 'CardActionButton';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  fullWidth: {
    width: '100%',
  },
  icon: {
    marginRight: 6,
  },
  label: {
    textAlign: 'center',
  },
  loader: {
    marginVertical: 2,
  },
});
