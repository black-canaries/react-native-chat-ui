/**
 * KeyboardAwareView Component
 *
 * Wrapper using react-native-keyboard-controller for smooth keyboard handling
 */

import React, { type ReactNode } from 'react';
import { type ViewStyle, StyleSheet } from 'react-native';
import {
  KeyboardAwareScrollView,
  type KeyboardAwareScrollViewProps,
} from 'react-native-keyboard-controller';
import { useTheme } from '../../providers/ThemeProvider';

export interface KeyboardAwareViewProps
  extends Omit<KeyboardAwareScrollViewProps, 'children'> {
  children: ReactNode;
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Enable bottom offset for chat input */
  bottomOffset?: number;
  /** Background color from theme */
  backgroundColor?: keyof ReturnType<typeof useTheme>['theme']['colors'];
}

export const KeyboardAwareView: React.FC<KeyboardAwareViewProps> = ({
  children,
  className,
  style,
  bottomOffset = 0,
  backgroundColor = 'background',
  ...props
}) => {
  const { theme } = useTheme();

  return (
    <KeyboardAwareScrollView
      // @ts-ignore - className is supported by NativeWind
      className={className}
      style={[
        styles.container,
        { backgroundColor: theme.colors[backgroundColor] },
        style,
      ]}
      contentContainerStyle={styles.contentContainer}
      bottomOffset={bottomOffset}
      keyboardShouldPersistTaps="handled"
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
};

KeyboardAwareView.displayName = 'KeyboardAwareView';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
});
