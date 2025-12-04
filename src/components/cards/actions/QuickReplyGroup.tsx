/**
 * QuickReplyGroup Component
 *
 * Horizontal scrolling group of quick reply chips
 */

import React, { memo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { QuickReply } from './QuickReply';

export interface QuickReplyOption {
  id: string;
  text: string;
}

export interface QuickReplyGroupProps {
  replies: readonly QuickReplyOption[];
  onSelect: (reply: QuickReplyOption) => void;
  className?: string;
  style?: any;
}

export const QuickReplyGroup = memo<QuickReplyGroupProps>(
  ({ replies, onSelect, className, style }) => {
    const { theme } = useTheme();

    if (replies.length === 0) {
      return null;
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[styles.scrollView, style]}
        contentContainerStyle={[
          styles.contentContainer,
          { gap: theme.spacing.sm },
        ]}
      >
        {replies.map((reply) => (
          <QuickReply
            key={reply.id}
            text={reply.text}
            onPress={() => onSelect(reply)}
          />
        ))}
      </ScrollView>
    );
  }
);

QuickReplyGroup.displayName = 'QuickReplyGroup';

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
  },
  contentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 2, // Small padding for shadow
  },
});
