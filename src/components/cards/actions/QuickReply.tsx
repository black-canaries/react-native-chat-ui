/**
 * QuickReply Component
 *
 * Suggested reply chip button
 */

import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { Pressable } from '../../base/Pressable';
import { Text } from '../../base/Text';

export interface QuickReplyProps {
  text: string;
  onPress: () => void;
  className?: string;
}

export const QuickReply = memo<QuickReplyProps>(({ text, onPress, className }) => {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      animation="scale"
      haptic
      className={className}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.full,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Quick reply: ${text}`}
    >
      <Text
        style={{
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.medium,
          color: theme.colors.primary,
        }}
        numberOfLines={1}
      >
        {text}
      </Text>
    </Pressable>
  );
});

QuickReply.displayName = 'QuickReply';

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    flexShrink: 0,
  },
});
