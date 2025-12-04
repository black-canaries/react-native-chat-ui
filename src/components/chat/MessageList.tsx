/**
 * MessageList Component
 *
 * Virtualized message list with FlashList/FlatList support
 */

import React, { useCallback, useState, type ReactNode } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { Message } from '../../types';
import { ScrollToBottomButton } from './ScrollToBottomButton';

export interface MessageListProps {
  /** Array of messages to render */
  messages: Message[] | readonly Message[];
  /** Function to render each message */
  renderMessage: (message: Message, index: number) => ReactNode;
  /** Callback when end of list is reached (for loading more) */
  onEndReached?: () => void;
  /** Threshold for onEndReached (0-1) */
  onEndReachedThreshold?: number;
  /** Whether the list should be inverted (newest at bottom) */
  inverted?: boolean;
  /** Component to render when list is empty */
  ListEmptyComponent?: ReactNode;
  /** Component to render at the top of the list */
  ListHeaderComponent?: ReactNode;
  /** Component to render at the bottom of the list */
  ListFooterComponent?: ReactNode;
  /** Estimated item size for FlashList optimization */
  estimatedItemSize?: number;
  /** Whether to use FlashList (true) or FlatList (false) */
  useFlashList?: boolean;
  /** Custom test ID for testing */
  testID?: string;
  /** Number of unread messages */
  unreadCount?: number;
}

export const MessageList: React.FC<MessageListProps> = ({
  messages,
  renderMessage,
  onEndReached,
  onEndReachedThreshold = 0.5,
  inverted = true,
  ListEmptyComponent,
  ListHeaderComponent,
  ListFooterComponent,
  estimatedItemSize = 100,
  useFlashList = true,
  testID = 'message-list',
  unreadCount = 0,
}) => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const listRef = React.useRef<any>(null);

  const keyExtractor = useCallback(
    (item: Message) => item.id,
    []
  );

  const getItemType = useCallback((item: Message) => {
    return item.type;
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: Message; index: number }) => {
      return <View>{renderMessage(item, index)}</View>;
    },
    [renderMessage]
  );

  const handleScroll = useCallback(
    (event: any) => {
      if (!inverted) return;

      const offsetY = event.nativeEvent.contentOffset.y;
      const threshold = 200; // Show button when scrolled up more than 200px

      setShowScrollButton(offsetY > threshold);
    },
    [inverted]
  );

  const scrollToBottom = useCallback(() => {
    if (!listRef.current) return;

    if (inverted) {
      // For inverted lists, scroll to offset 0
      listRef.current.scrollToOffset?.({ offset: 0, animated: true });
    } else {
      // For non-inverted lists, scroll to end
      listRef.current.scrollToEnd?.({ animated: true });
    }
  }, [inverted]);

  const handleContentSizeChange = useCallback(() => {
    // Auto-scroll to bottom when new messages arrive (if already at bottom)
    if (!showScrollButton && inverted) {
      scrollToBottom();
    }
  }, [showScrollButton, inverted, scrollToBottom]);

  const commonProps = {
    data: messages as Message[],
    renderItem,
    keyExtractor,
    inverted,
    onEndReached,
    onEndReachedThreshold,
    ListEmptyComponent: ListEmptyComponent as any,
    ListHeaderComponent: ListHeaderComponent as any,
    ListFooterComponent: ListFooterComponent as any,
    onScroll: handleScroll,
    onContentSizeChange: handleContentSizeChange,
    scrollEventThrottle: 16,
    testID,
    contentContainerStyle: styles.contentContainer,
  };

  return (
    <View style={styles.container}>
      {useFlashList ? (
        <FlashList
          {...commonProps}
          ref={listRef}
          estimatedItemSize={estimatedItemSize}
          getItemType={getItemType}
          drawDistance={400}
        />
      ) : (
        <FlatList
          {...commonProps}
          ref={listRef}
          removeClippedSubviews
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
          windowSize={21}
        />
      )}

      {inverted && (
        <ScrollToBottomButton
          visible={showScrollButton}
          onPress={scrollToBottom}
          unreadCount={unreadCount}
        />
      )}
    </View>
  );
};

MessageList.displayName = 'MessageList';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 8,
  },
});
