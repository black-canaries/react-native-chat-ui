/**
 * MessageStatus Component
 *
 * Status indicator for message delivery and read states
 */

import React, { memo, useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import type { MessageStatus as MessageStatusType } from '../../types/message';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { Icon } from '../base/Icon';
import { messageStyles } from './styles';

export interface MessageStatusProps {
  /** Message status */
  status: MessageStatusType;
  /** Optional timestamp to display */
  timestamp?: Date;
  /** Whether to show timestamp */
  showTimestamp?: boolean;
}

const getStatusIcon = (status: MessageStatusType): string => {
  switch (status) {
    case 'sending':
      return 'clock';
    case 'sent':
      return 'checkmark';
    case 'delivered':
      return 'checkmark-done';
    case 'read':
      return 'checkmark-done';
    case 'failed':
      return 'close-circle';
    default:
      return 'checkmark';
  }
};

const getStatusColor = (
  status: MessageStatusType,
  theme: ReturnType<typeof useTheme>['theme']
): string => {
  switch (status) {
    case 'failed':
      return theme.colors.error;
    case 'read':
      return theme.colors.primary;
    default:
      return theme.colors.textSecondary;
  }
};

const formatTimestamp = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 60) {
    return 'Just now';
  } else if (minutes < 60) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ago`;
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  }
};

export const MessageStatus = memo<MessageStatusProps>(
  ({ status, timestamp, showTimestamp = true }) => {
    const { theme } = useTheme();
    const scale = useSharedValue(1);
    const opacity = useSharedValue(1);

    // Animate on status change
    useEffect(() => {
      scale.value = withSequence(
        withTiming(1.2, { duration: 150 }),
        withTiming(1, { duration: 150 })
      );
    }, [status]);

    // Pulse animation for sending state
    useEffect(() => {
      if (status === 'sending') {
        opacity.value = withSequence(
          withTiming(0.5, { duration: 800 }),
          withTiming(1, { duration: 800 })
        );
      } else {
        opacity.value = withTiming(1, { duration: 200 });
      }
    }, [status]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    }));

    const statusColor = getStatusColor(status, theme);
    const statusIcon = getStatusIcon(status);

    return (
      <Box style={messageStyles.statusContainer}>
        {showTimestamp && timestamp && (
          <Text size="xs" color="textSecondary" style={messageStyles.timestamp}>
            {formatTimestamp(timestamp)}
          </Text>
        )}
        <Animated.View style={[animatedStyle, messageStyles.statusIcon]}>
          <Icon
            name={statusIcon}
            size="sm"
            customColor={statusColor}
            accessibilityLabel={`Message ${status}`}
          />
        </Animated.View>
      </Box>
    );
  }
);

MessageStatus.displayName = 'MessageStatus';
