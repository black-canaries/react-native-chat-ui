/**
 * TextInputArea Component
 *
 * Auto-growing text input for message composition
 */

import React, { useCallback } from 'react';
import { TextInput, StyleSheet, type TextInputProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export interface TextInputAreaProps
  extends Omit<TextInputProps, 'value' | 'onChangeText' | 'onChange'> {
  /** Current text value */
  value: string;
  /** Callback when text changes */
  onChange: (text: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Maximum height before scrolling */
  maxHeight?: number;
  /** Minimum height */
  minHeight?: number;
  /** Custom test ID for testing */
  testID?: string;
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export const TextInputArea: React.FC<TextInputAreaProps> = ({
  value,
  onChange,
  placeholder = 'Type a message...',
  maxHeight = 120,
  minHeight = 40,
  testID = 'text-input-area',
  ...props
}) => {
  const { theme } = useTheme();
  const animatedHeight = useSharedValue(minHeight);

  const handleContentSizeChange = useCallback(
    (event: any) => {
      const contentHeight = event.nativeEvent.contentSize.height;
      const newHeight = Math.max(
        minHeight,
        Math.min(maxHeight, contentHeight + 16)
      );

      animatedHeight.value = withSpring(newHeight, {
        damping: 20,
        stiffness: 200,
      });
    },
    [minHeight, maxHeight, animatedHeight]
  );

  const animatedStyle = useAnimatedStyle(() => ({
    height: animatedHeight.value,
  }));

  return (
    <AnimatedTextInput
      testID={testID}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={theme.colors.textSecondary}
      style={[
        styles.input,
        {
          color: theme.colors.text,
          backgroundColor: theme.colors.inputBackground,
        },
        animatedStyle,
      ]}
      onContentSizeChange={handleContentSizeChange}
      multiline
      textAlignVertical="center"
      accessibilityLabel="Message input"
      accessibilityRole="none"
      {...props}
    />
  );
};

TextInputArea.displayName = 'TextInputArea';

const styles = StyleSheet.create({
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    borderRadius: 20,
    maxHeight: 120,
  },
});
