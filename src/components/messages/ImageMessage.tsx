/**
 * ImageMessage Component
 *
 * Image display with loading states and full-screen preview
 */

import React, { memo, useState, useCallback } from 'react';
import { StyleSheet, Dimensions, Modal } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../../providers/ThemeProvider';
import { Box } from '../base/Box';
import { Text } from '../base/Text';
import { Pressable } from '../base/Pressable';
import { Spinner } from '../base/Spinner';
import { messageStyles } from './styles';

export interface ImageMessageProps {
  /** Image source URI */
  source: string;
  /** Optional thumbnail URI for faster loading */
  thumbnailSource?: string;
  /** Optional blurhash for placeholder */
  blurhash?: string;
  /** Image caption */
  caption?: string;
  /** Image width (for aspect ratio) */
  width?: number;
  /** Image height (for aspect ratio) */
  height?: number;
  /** Custom press handler */
  onPress?: () => void;
  /** Maximum image width */
  maxWidth?: number;
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const DEFAULT_MAX_WIDTH = SCREEN_WIDTH * 0.7;

export const ImageMessage = memo<ImageMessageProps>(
  ({
    source,
    thumbnailSource,
    blurhash,
    caption,
    width,
    height,
    onPress,
    maxWidth = DEFAULT_MAX_WIDTH,
  }) => {
    const { theme } = useTheme();
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [showFullScreen, setShowFullScreen] = useState(false);

    // Calculate display dimensions
    const aspectRatio = width && height ? width / height : 1;
    const displayWidth = Math.min(width || maxWidth, maxWidth);
    const displayHeight = displayWidth / aspectRatio;

    const handlePress = useCallback(() => {
      if (onPress) {
        onPress();
      } else {
        // Default: show full screen
        setShowFullScreen(true);
      }
    }, [onPress]);

    const handleLoadStart = useCallback(() => {
      setIsLoading(true);
      setHasError(false);
    }, []);

    const handleLoadEnd = useCallback(() => {
      setIsLoading(false);
    }, []);

    const handleError = useCallback(() => {
      setIsLoading(false);
      setHasError(true);
    }, []);

    if (hasError) {
      return (
        <Box
          style={[
            messageStyles.imageContainer,
            styles.errorContainer,
            {
              width: displayWidth,
              height: displayHeight,
              backgroundColor: theme.colors.surface,
            },
          ]}
        >
          <Text size="sm" color="error">
            Failed to load image
          </Text>
        </Box>
      );
    }

    return (
      <>
        <Box>
          <Pressable
            onPress={handlePress}
            accessibilityLabel="Image message"
            accessibilityHint="Double tap to view full screen"
          >
            <Box
              style={[
                messageStyles.imageContainer,
                {
                  width: displayWidth,
                  height: displayHeight,
                },
              ]}
            >
              {/* Placeholder / Blurhash */}
              {isLoading && (
                <Box
                  style={[
                    styles.loadingOverlay,
                    { backgroundColor: theme.colors.surface },
                  ]}
                >
                  <Spinner size="md" />
                </Box>
              )}

              {/* Actual Image */}
              <Image
                source={{ uri: source }}
                placeholder={blurhash || thumbnailSource}
                contentFit="cover"
                transition={200}
                style={{
                  width: displayWidth,
                  height: displayHeight,
                }}
                onLoadStart={handleLoadStart}
                onLoadEnd={handleLoadEnd}
                onError={handleError}
                accessibilityLabel={caption || 'Image'}
              />
            </Box>

            {/* Caption */}
            {caption && (
              <Text
                size="sm"
                color="textSecondary"
                style={messageStyles.imageCaption}
              >
                {caption}
              </Text>
            )}
          </Pressable>
        </Box>

        {/* Full Screen Modal */}
        <Modal
          visible={showFullScreen}
          transparent
          animationType="fade"
          onRequestClose={() => setShowFullScreen(false)}
        >
          <Pressable
            onPress={() => setShowFullScreen(false)}
            style={styles.fullScreenContainer}
          >
            <Image
              source={{ uri: source }}
              contentFit="contain"
              style={styles.fullScreenImage}
            />
          </Pressable>
        </Modal>
      </>
    );
  }
);

ImageMessage.displayName = 'ImageMessage';

const styles = StyleSheet.create({
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: '100%',
    height: '100%',
  },
});
