/**
 * SystemMessage Component
 *
 * System notification messages with different variants
 */

import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import type { SystemMessage as SystemMessageType } from '../../types/message';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { Icon } from '../base/Icon';
import { messageStyles } from './styles';

export interface SystemMessageProps {
  /** System message content */
  content: string;
  /** System message type */
  systemType: SystemMessageType['systemType'];
}

const getSystemVariant = (
  systemType: SystemMessageType['systemType']
): 'info' | 'warning' | 'error' => {
  switch (systemType) {
    case 'error':
      return 'error';
    case 'user_joined':
    case 'user_left':
    case 'conversation_created':
    case 'conversation_renamed':
      return 'info';
    default:
      return 'info';
  }
};

const getSystemIcon = (systemType: SystemMessageType['systemType']): string => {
  switch (systemType) {
    case 'user_joined':
      return 'person-add';
    case 'user_left':
      return 'person-remove';
    case 'conversation_created':
      return 'chatbubble';
    case 'conversation_renamed':
      return 'pencil';
    case 'error':
      return 'alert-circle';
    case 'info':
    default:
      return 'information-circle';
  }
};

const getVariantColors = (
  variant: 'info' | 'warning' | 'error',
  theme: ReturnType<typeof useTheme>['theme']
): { bg: string; text: string; icon: string } => {
  switch (variant) {
    case 'error':
      return {
        bg: `${theme.colors.error}20`, // 20% opacity
        text: theme.colors.error,
        icon: theme.colors.error,
      };
    case 'warning':
      return {
        bg: `${theme.colors.secondary}20`,
        text: theme.colors.text,
        icon: theme.colors.secondary,
      };
    case 'info':
    default:
      return {
        bg: theme.colors.surface,
        text: theme.colors.textSecondary,
        icon: theme.colors.textSecondary,
      };
  }
};

export const SystemMessage = memo<SystemMessageProps>(
  ({ content, systemType }) => {
    const { theme } = useTheme();
    const variant = getSystemVariant(systemType);
    const icon = getSystemIcon(systemType);
    const colors = getVariantColors(variant, theme);

    return (
      <Box
        style={[
          messageStyles.systemMessage,
          { backgroundColor: colors.bg },
        ]}
        accessibilityRole="alert"
        accessibilityLabel={`System message: ${content}`}
      >
        <Box style={styles.container}>
          <Icon
            name={icon}
            size="sm"
            customColor={colors.icon}
            style={styles.icon}
          />
          <Text
            size="sm"
            style={[
              messageStyles.systemMessageText,
              { color: colors.text },
            ]}
          >
            {content}
          </Text>
        </Box>
      </Box>
    );
  }
);

SystemMessage.displayName = 'SystemMessage';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    opacity: 0.7,
  },
});
