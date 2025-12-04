/**
 * Avatar Component
 *
 * User/AI avatar with image, fallback initials, and loading states
 */

import React, { useState, useMemo, memo } from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../../providers/ThemeProvider';
import { Text } from './Text';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarVariant = 'circle' | 'rounded';

export interface AvatarProps {
  /** Image source URI */
  src?: string;
  /** Name for fallback initials */
  name?: string;
  /** Avatar size */
  size?: AvatarSize;
  /** Avatar variant */
  variant?: AvatarVariant;
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
}

const sizeMap: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
};

const fontSizeMap: Record<AvatarSize, 'xs' | 'sm' | 'md' | 'lg'> = {
  sm: 'xs',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
};

/**
 * Get initials from name
 */
const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Generate a deterministic color based on name
 */
const getColorFromName = (name: string): string => {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E2',
  ];
  const index =
    name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  return colors[index];
};

export const Avatar = memo<AvatarProps>(
  ({ src, name, size = 'md', variant = 'circle', className, style }) => {
    const { theme } = useTheme();
    const [imageError, setImageError] = useState(false);

    const dimensions = sizeMap[size];
    const borderRadius =
      variant === 'circle' ? dimensions / 2 : theme.borderRadius.md;

    const initials = useMemo(
      () => (name ? getInitials(name) : '?'),
      [name]
    );

    const backgroundColor = useMemo(
      () => (name ? getColorFromName(name) : theme.colors.secondary),
      [name, theme.colors.secondary]
    );

    const showImage = src && !imageError;

    return (
      <View
        // @ts-ignore - className is supported by NativeWind
        className={className}
        style={[
          styles.container,
          {
            width: dimensions,
            height: dimensions,
            borderRadius,
            backgroundColor: showImage ? 'transparent' : backgroundColor,
          },
          style,
        ]}
      >
        {showImage ? (
          <Image
            source={{ uri: src }}
            style={[
              styles.image,
              {
                width: dimensions,
                height: dimensions,
                borderRadius,
              },
            ]}
            contentFit="cover"
            transition={200}
            onError={() => setImageError(true)}
          />
        ) : (
          <Text
            size={fontSizeMap[size]}
            weight="semibold"
            style={styles.initials}
          >
            {initials}
          </Text>
        )}
      </View>
    );
  }
);

Avatar.displayName = 'Avatar';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    backgroundColor: 'transparent',
  },
  initials: {
    color: '#FFFFFF',
  },
});
