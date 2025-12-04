/**
 * SendButton Component
 *
 * Button to send messages with loading state
 */

import React, { useEffect } from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export interface SendButtonProps {
  /** Callback when button is pressed */
  onPress: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Whether the button is in loading state */
  loading?: boolean;
  /** Custom test ID for testing */
  testID?: string;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const SendButton: React.FC<SendButtonProps> = ({
  onPress,
  disabled = false,
  loading = false,
  testID = 'send-button',
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(disabled ? 0.5 : 1);

  useEffect(() => {
    opacity.value = withTiming(disabled ? 0.5 : 1, { duration: 150 });
  }, [disabled, opacity]);

  const handlePressIn = () => {
    if (!disabled && !loading) {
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
    opacity: opacity.value,
  }));

  return (
    <AnimatedTouchableOpacity
      testID={testID}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: disabled
            ? theme.colors.disabled
            : theme.colors.primary,
        },
        animatedStyle,
      ]}
      accessibilityLabel="Send message"
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={theme.colors.onPrimary} />
      ) : (
        <Text style={[styles.icon, { color: theme.colors.onPrimary }]}>
          ➤
        </Text>
      )}
    </AnimatedTouchableOpacity>
  );
};

SendButton.displayName = 'SendButton';

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  icon: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
