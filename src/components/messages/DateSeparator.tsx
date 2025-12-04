/**
 * DateSeparator Component
 *
 * Date divider between message groups
 */

import React, { memo } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { messageStyles } from './styles';

export interface DateSeparatorProps {
  /** Date to display */
  date: Date;
}

/**
 * Format date for display
 * - "Today" for today
 * - "Yesterday" for yesterday
 * - "Mon, Jan 1" for this year
 * - "Jan 1, 2024" for other years
 */
const formatDate = (date: Date): string => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const messageDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  // Check if same day as today
  if (messageDate.getTime() === today.getTime()) {
    return 'Today';
  }

  // Check if same day as yesterday
  if (messageDate.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  }

  // Within current year
  if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  // Other years
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const DateSeparator = memo<DateSeparatorProps>(({ date }) => {
  const { theme } = useTheme();

  const formattedDate = formatDate(date);

  return (
    <Box
      style={[
        messageStyles.dateSeparator,
        { backgroundColor: theme.colors.surface },
      ]}
      accessibilityLabel={`Date separator: ${formattedDate}`}
    >
      <Text size="xs" color="textSecondary" weight="medium">
        {formattedDate}
      </Text>
    </Box>
  );
});

DateSeparator.displayName = 'DateSeparator';
