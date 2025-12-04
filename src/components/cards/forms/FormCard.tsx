/**
 * FormCard Component
 *
 * Interactive form within a card with validation
 */

import React, { memo, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Switch,
  Platform,
} from 'react-native';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { CardActionButton } from '../actions/ActionButton';
import type { FormCard as FormCardData, FormField } from '../../../types/generative-ui';

export interface FormCardProps {
  card: FormCardData;
  className?: string;
}

type FormValues = Record<string, string | number | boolean>;
type FormErrors = Record<string, string>;

export const FormCard = memo<FormCardProps>(({ card, className }) => {
  const { theme } = useTheme();
  const [values, setValues] = useState<FormValues>(() => {
    const initialValues: FormValues = {};
    card.fields.forEach((field) => {
      if (field.defaultValue !== undefined) {
        initialValues[field.id] = field.defaultValue;
      }
    });
    return initialValues;
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback((field: FormField, value: any): string | null => {
    // Required check
    if (field.required && !value) {
      return `${field.label} is required`;
    }

    // Type-specific validation
    if (field.type === 'number' && value !== '') {
      const numValue = Number(value);
      if (isNaN(numValue)) {
        return 'Must be a valid number';
      }
      if (field.validation?.min !== undefined && numValue < field.validation.min) {
        return `Must be at least ${field.validation.min}`;
      }
      if (field.validation?.max !== undefined && numValue > field.validation.max) {
        return `Must be at most ${field.validation.max}`;
      }
    }

    // Pattern validation
    if (field.validation?.pattern && value) {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(String(value))) {
        return field.validation.message || 'Invalid format';
      }
    }

    return null;
  }, []);

  const handleSubmit = useCallback(async () => {
    // Validate all fields
    const newErrors: FormErrors = {};
    card.fields.forEach((field) => {
      const error = validateField(field, values[field.id]);
      if (error) {
        newErrors[field.id] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await card.onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  }, [card, values, validateField]);

  const handleChange = useCallback((fieldId: string, value: any) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
    // Clear error when user starts typing
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[fieldId];
      return newErrors;
    });
  }, []);

  const renderField = (field: FormField) => {
    const value = values[field.id] ?? '';
    const error = errors[field.id];

    switch (field.type) {
      case 'checkbox':
        return (
          <View key={field.id} style={styles.checkboxField}>
            <Text
              style={{
                fontSize: theme.typography.sizes.md,
                color: theme.colors.text,
                flex: 1,
              }}
            >
              {field.label}
              {field.required && (
                <Text style={{ color: theme.colors.error }}> *</Text>
              )}
            </Text>
            <Switch
              value={Boolean(value)}
              onValueChange={(newValue) => handleChange(field.id, newValue)}
              trackColor={{
                false: theme.colors.disabled,
                true: theme.colors.primary,
              }}
              thumbColor={Platform.OS === 'ios' ? undefined : theme.colors.onPrimary}
            />
          </View>
        );

      case 'select':
        return (
          <View key={field.id} style={styles.field}>
            <Text
              style={{
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                color: theme.colors.text,
                marginBottom: theme.spacing.xs,
              }}
            >
              {field.label}
              {field.required && (
                <Text style={{ color: theme.colors.error }}> *</Text>
              )}
            </Text>
            <View style={styles.selectContainer}>
              {field.options?.map((option) => (
                <CardActionButton
                  key={option.value}
                  label={option.label}
                  onPress={() => handleChange(field.id, option.value)}
                  variant={value === option.value ? 'primary' : 'outline'}
                  fullWidth
                />
              ))}
            </View>
            {error && (
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.error,
                  marginTop: theme.spacing.xs,
                }}
              >
                {error}
              </Text>
            )}
          </View>
        );

      case 'textarea':
      case 'text':
      case 'number':
      default:
        return (
          <View key={field.id} style={styles.field}>
            <Text
              style={{
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                color: theme.colors.text,
                marginBottom: theme.spacing.xs,
              }}
            >
              {field.label}
              {field.required && (
                <Text style={{ color: theme.colors.error }}> *</Text>
              )}
            </Text>
            <TextInput
              value={String(value)}
              onChangeText={(text) => handleChange(field.id, text)}
              placeholder={field.placeholder}
              placeholderTextColor={theme.colors.disabled}
              keyboardType={
                field.type === 'number' ? 'numeric' : 'default'
              }
              multiline={field.type === 'textarea'}
              numberOfLines={field.type === 'textarea' ? 4 : 1}
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.inputBackground,
                  borderColor: error ? theme.colors.error : theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing.sm,
                  fontSize: theme.typography.sizes.md,
                  color: theme.colors.text,
                },
                field.type === 'textarea' && styles.textarea,
              ]}
            />
            {error && (
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.error,
                  marginTop: theme.spacing.xs,
                }}
              >
                {error}
              </Text>
            )}
          </View>
        );
    }
  };

  return (
    <CardContainer variant="elevated" className={className}>
      {/* Title */}
      <Text
        style={{
          fontSize: theme.typography.sizes.lg,
          fontWeight: theme.typography.weights.bold,
          color: theme.colors.text,
          marginBottom: theme.spacing.sm,
        }}
      >
        {card.title}
      </Text>

      {/* Description */}
      {card.description && (
        <Text
          style={{
            fontSize: theme.typography.sizes.sm,
            color: theme.colors.textSecondary,
            marginBottom: theme.spacing.md,
          }}
        >
          {card.description}
        </Text>
      )}

      {/* Fields */}
      <View style={styles.fields}>{card.fields.map(renderField)}</View>

      {/* Submit button */}
      <CardActionButton
        label={card.submitLabel || 'Submit'}
        onPress={handleSubmit}
        variant="primary"
        loading={isSubmitting}
        fullWidth
      />
    </CardContainer>
  );
});

FormCard.displayName = 'FormCard';

const styles = StyleSheet.create({
  fields: {
    gap: 16,
    marginBottom: 16,
  },
  field: {
    // Styles handled inline with theme
  },
  checkboxField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    borderWidth: 1,
    textAlignVertical: 'top',
  },
  textarea: {
    minHeight: 100,
  },
  selectContainer: {
    gap: 8,
  },
});
