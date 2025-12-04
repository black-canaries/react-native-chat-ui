/**
 * ScrollToBottomButton Component
 *
 * Floating button to scroll to the newest messages
 */

import React, { useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export interface ScrollToBottomButtonProps {
  /** Callback when button is pressed */
  onPress: () => void;
  /** Number of unread messages to display in badge */
  unreadCount?: number;
  /** Whether the button should be visible */
  visible: boolean;
  /** Custom test ID for testing */
  testID?: string;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const ScrollToBottomButton: React.FC<ScrollToBottomButtonProps> = ({
  onPress,
  unreadCount = 0,
  visible,
  testID = 'scroll-to-bottom-button',
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      scale.value = withSpring(1, {
        damping: 15,
        stiffness: 150,
      });
      opacity.value = withTiming(1, { duration: 200 });
    } else {
      scale.value = withSpring(0, {
        damping: 15,
        stiffness: 150,
      });
      opacity.value = withTiming(0, { duration: 150 });
    }
  }, [visible, scale, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  if (!visible && scale.value === 0) {
    return null;
  }

  return (
    <AnimatedTouchableOpacity
      testID={testID}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.primary,
          shadowColor: theme.colors.shadow,
        },
        animatedStyle,
      ]}
      accessibilityLabel="Scroll to bottom"
      accessibilityRole="button"
      accessibilityHint={
        unreadCount > 0
          ? `Scroll to newest messages. ${unreadCount} unread.`
          : 'Scroll to newest messages'
      }
    >
      <Text style={[styles.arrow, { color: theme.colors.onPrimary }]}>↓</Text>
      {unreadCount > 0 && (
        <Animated.View
          style={[
            styles.badge,
            {
              backgroundColor: theme.colors.error,
            },
          ]}
        >
          <Text
            style={[styles.badgeText, { color: theme.colors.onPrimary }]}
            numberOfLines={1}
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </Text>
        </Animated.View>
      )}
    </AnimatedTouchableOpacity>
  );
};

ScrollToBottomButton.displayName = 'ScrollToBottomButton';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
});
