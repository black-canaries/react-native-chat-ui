/**
 * ImagePicker Component
 *
 * Image selection component/modal for attachments
 * Note: Requires expo-image-picker to be installed in the consuming app
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
} from 'react-native';
import type { Attachment } from '../../types';
import { useTheme } from '../../providers/ThemeProvider';

export interface ImagePickerProps {
  /** Callback when images are selected */
  onSelect: (attachments: Attachment[]) => void;
  /** Maximum number of images to select */
  maxCount?: number;
  /** Whether to allow camera access */
  allowCamera?: boolean;
  /** Whether the picker is visible */
  visible: boolean;
  /** Callback to close the picker */
  onClose: () => void;
  /** Custom test ID for testing */
  testID?: string;
}

export const ImagePicker: React.FC<ImagePickerProps> = ({
  onSelect,
  maxCount = 5,
  allowCamera = true,
  visible,
  onClose,
  testID = 'image-picker',
}) => {
  const { theme } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePickFromLibrary = async () => {
    try {
      setIsProcessing(true);

      // Dynamic import to avoid errors if expo-image-picker is not installed
      const ImagePickerModule = await import('expo-image-picker');

      const permissionResult =
        await ImagePickerModule.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant permission to access your photo library.'
        );
        return;
      }

      const result = await ImagePickerModule.launchImageLibraryAsync({
        mediaTypes: ImagePickerModule.MediaTypeOptions.Images,
        allowsMultipleSelection: maxCount > 1,
        quality: 0.8,
        selectionLimit: maxCount,
      });

      if (!result.canceled && result.assets) {
        const attachments: Attachment[] = result.assets.map((asset, index) => ({
          id: `${Date.now()}_${index}`,
          type: 'image' as const,
          uri: asset.uri,
          name: asset.fileName || `image_${index}.jpg`,
          width: asset.width,
          height: asset.height,
          mimeType: asset.mimeType || 'image/jpeg',
          size: asset.fileSize,
        }));

        onSelect(attachments);
        onClose();
      }
    } catch (error) {
      console.error('Error picking images:', error);
      Alert.alert('Error', 'Failed to pick images. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTakePhoto = async () => {
    try {
      setIsProcessing(true);

      // Dynamic import to avoid errors if expo-image-picker is not installed
      const ImagePickerModule = await import('expo-image-picker');

      const permissionResult =
        await ImagePickerModule.requestCameraPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant permission to access your camera.'
        );
        return;
      }

      const result = await ImagePickerModule.launchCameraAsync({
        mediaTypes: ImagePickerModule.MediaTypeOptions.Images,
        quality: 0.8,
      });

      if (!result.canceled && result.assets) {
        const asset = result.assets[0];
        const attachment: Attachment = {
          id: `${Date.now()}_0`,
          type: 'image',
          uri: asset.uri,
          name: asset.fileName || 'photo.jpg',
          width: asset.width,
          height: asset.height,
          mimeType: asset.mimeType || 'image/jpeg',
          size: asset.fileSize,
        };

        onSelect([attachment]);
        onClose();
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      testID={testID}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            styles.container,
            { backgroundColor: theme.colors.surface },
          ]}
          onStartShouldSetResponder={() => true}
        >
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Add Image
          </Text>

          {allowCamera && (
            <TouchableOpacity
              style={[
                styles.option,
                { borderBottomColor: theme.colors.border },
              ]}
              onPress={handleTakePhoto}
              disabled={isProcessing}
            >
              <Text style={[styles.optionIcon]}>📷</Text>
              <Text style={[styles.optionText, { color: theme.colors.text }]}>
                Take Photo
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.option,
              { borderBottomColor: theme.colors.border },
            ]}
            onPress={handlePickFromLibrary}
            disabled={isProcessing}
          >
            <Text style={[styles.optionIcon]}>🖼️</Text>
            <Text style={[styles.optionText, { color: theme.colors.text }]}>
              Choose from Library
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
            disabled={isProcessing}
          >
            <Text
              style={[styles.cancelText, { color: theme.colors.primary }]}
            >
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

ImagePicker.displayName = 'ImagePicker';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    padding: 16,
    textAlign: 'center',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    flex: 1,
  },
  cancelButton: {
    padding: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
