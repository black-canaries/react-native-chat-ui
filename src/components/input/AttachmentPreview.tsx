/**
 * AttachmentPreview Component
 *
 * Preview of attached files before sending
 */

import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { Image } from 'expo-image';
import type { Attachment } from '../../types';
import { useTheme } from '../../providers/ThemeProvider';

export interface AttachmentPreviewProps {
  /** Array of attachments to preview */
  attachments: Attachment[];
  /** Callback when remove button is pressed */
  onRemove: (attachmentId: string) => void;
  /** Custom test ID for testing */
  testID?: string;
}

export const AttachmentPreview: React.FC<AttachmentPreviewProps> = ({
  attachments,
  onRemove,
  testID = 'attachment-preview',
}) => {
  const { theme } = useTheme();

  if (attachments.length === 0) {
    return null;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      testID={testID}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {attachments.map((attachment) => (
          <View
            key={attachment.id}
            style={[
              styles.attachmentItem,
              { backgroundColor: theme.colors.background },
            ]}
          >
            {attachment.type === 'image' ? (
              <Image
                source={{ uri: attachment.uri }}
                style={styles.image}
                contentFit="cover"
                transition={200}
              />
            ) : (
              <View
                style={[
                  styles.filePlaceholder,
                  { backgroundColor: theme.colors.surfaceVariant },
                ]}
              >
                <Text
                  style={[styles.fileIcon, { color: theme.colors.text }]}
                  numberOfLines={1}
                >
                  📄
                </Text>
                {attachment.name && (
                  <Text
                    style={[
                      styles.fileName,
                      { color: theme.colors.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {attachment.name}
                  </Text>
                )}
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.removeButton,
                { backgroundColor: theme.colors.error },
              ]}
              onPress={() => onRemove(attachment.id)}
              accessibilityLabel={`Remove ${attachment.name || 'attachment'}`}
              accessibilityRole="button"
            >
              <Text style={[styles.removeIcon, { color: theme.colors.onPrimary }]}>
                ×
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

AttachmentPreview.displayName = 'AttachmentPreview';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  attachmentItem: {
    width: 80,
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  filePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  fileIcon: {
    fontSize: 32,
  },
  fileName: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 16,
  },
});
