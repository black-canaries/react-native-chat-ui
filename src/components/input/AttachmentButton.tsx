/**
 * AttachmentButton Component
 *
 * Button to add attachments to messages
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export interface AttachmentButtonProps {
  /** Callback when button is pressed */
  onPress: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Custom test ID for testing */
  testID?: string;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const AttachmentButton: React.FC<AttachmentButtonProps> = ({
  onPress,
  disabled = false,
  testID = 'attachment-button',
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withSpring(0.9, {
        damping: 15,
        stiffness: 300,
      });
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 300,
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchableOpacity
      testID={testID}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        styles.button,
        {
          opacity: disabled ? 0.5 : 1,
        },
        animatedStyle,
      ]}
      accessibilityLabel="Add attachment"
      accessibilityRole="button"
      accessibilityHint="Attach an image or file to your message"
      accessibilityState={{ disabled }}
    >
      <Text style={[styles.icon, { color: theme.colors.textSecondary }]}>
        📎
      </Text>
    </AnimatedTouchableOpacity>
  );
};

AttachmentButton.displayName = 'AttachmentButton';

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  icon: {
    fontSize: 24,
  },
});
