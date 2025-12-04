/**
 * ProgressCard Component
 *
 * Progress indicator card with optional multi-step visualization
 */

import React, { memo, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Icon } from '../../base/Icon';

export interface ProgressStep {
  id: string;
  label: string;
  completed: boolean;
}

export interface ProgressCardProps {
  title: string;
  progress: number; // 0-100
  description?: string;
  steps?: readonly ProgressStep[];
  className?: string;
}

export const ProgressCard = memo<ProgressCardProps>(
  ({ title, progress, description, steps, className }) => {
    const { theme } = useTheme();
    const progressValue = useSharedValue(0);

    useEffect(() => {
      progressValue.value = withTiming(progress, { duration: 600 });
    }, [progress]);

    const animatedStyle = useAnimatedStyle(() => ({
      width: `${progressValue.value}%`,
    }));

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
          {title}
        </Text>

        {/* Description */}
        {description && (
          <Text
            style={{
              fontSize: theme.typography.sizes.sm,
              color: theme.colors.textSecondary,
              marginBottom: theme.spacing.md,
            }}
          >
            {description}
          </Text>
        )}

        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressTrack,
              {
                backgroundColor: theme.colors.surfaceVariant,
                borderRadius: theme.borderRadius.full,
                height: 8,
              },
            ]}
          >
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.full,
                },
                animatedStyle,
              ]}
            />
          </View>
          <Text
            style={{
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              color: theme.colors.text,
              marginLeft: theme.spacing.sm,
              minWidth: 45,
            }}
          >
            {Math.round(progress)}%
          </Text>
        </View>

        {/* Steps */}
        {steps && steps.length > 0 && (
          <View
            style={[
              styles.steps,
              {
                marginTop: theme.spacing.md,
                paddingTop: theme.spacing.md,
                borderTopWidth: 1,
                borderTopColor: theme.colors.border,
              },
            ]}
          >
            {steps.map((step, index) => {
              const isLastStep = index === steps.length - 1;

              return (
                <View key={step.id} style={styles.step}>
                  {/* Step indicator */}
                  <View style={styles.stepIndicator}>
                    <View
                      style={[
                        styles.stepDot,
                        {
                          backgroundColor: step.completed
                            ? theme.colors.primary
                            : theme.colors.surfaceVariant,
                          borderColor: step.completed
                            ? theme.colors.primary
                            : theme.colors.border,
                        },
                      ]}
                    >
                      {step.completed && (
                        <Icon
                          name="checkmark"
                          size={12}
                          customColor={theme.colors.onPrimary}
                        />
                      )}
                    </View>
                    {!isLastStep && (
                      <View
                        style={[
                          styles.stepLine,
                          {
                            backgroundColor: step.completed
                              ? theme.colors.primary
                              : theme.colors.border,
                          },
                        ]}
                      />
                    )}
                  </View>

                  {/* Step label */}
                  <Text
                    style={{
                      fontSize: theme.typography.sizes.sm,
                      fontWeight: step.completed
                        ? theme.typography.weights.semibold
                        : theme.typography.weights.regular,
                      color: step.completed
                        ? theme.colors.text
                        : theme.colors.textSecondary,
                      flex: 1,
                    }}
                  >
                    {step.label}
                  </Text>
                </View>
              );
            })}
          </View>
        )}
      </CardContainer>
    );
  }
);

ProgressCard.displayName = 'ProgressCard';

const styles = StyleSheet.create({
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressTrack: {
    flex: 1,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  steps: {
    gap: 16,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIndicator: {
    alignItems: 'center',
    marginRight: 12,
  },
  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 2,
    height: 24,
    marginTop: 2,
  },
});
