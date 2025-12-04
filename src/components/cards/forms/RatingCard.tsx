/**
 * RatingCard Component
 *
 * Star rating or numeric scale card
 */

import React, { memo, useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import { Pressable } from '../../base/Pressable';

export interface RatingCardProps {
  title: string;
  maxRating?: number;
  onRate: (rating: number) => void;
  currentRating?: number;
  className?: string;
}

const AnimatedView = Animated.createAnimatedComponent(View);

export const RatingCard = memo<RatingCardProps>(
  ({ title, maxRating = 5, onRate, currentRating = 0, className }) => {
    const { theme } = useTheme();
    const [rating, setRating] = useState(currentRating);
    const [hoverRating, setHoverRating] = useState(0);

    const handleRate = useCallback(
      (value: number) => {
        setRating(value);
        onRate(value);
      },
      [onRate]
    );

    const displayRating = hoverRating || rating;

    return (
      <CardContainer variant="elevated" className={className}>
        {/* Title */}
        <Text
          style={{
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
            textAlign: 'center',
          }}
        >
          {title}
        </Text>

        {/* Stars */}
        <View style={styles.stars}>
          {Array.from({ length: maxRating }, (_, index) => {
            const starValue = index + 1;
            return (
              <Star
                key={starValue}
                value={starValue}
                filled={starValue <= displayRating}
                onPress={() => handleRate(starValue)}
                onHoverIn={() => setHoverRating(starValue)}
                onHoverOut={() => setHoverRating(0)}
              />
            );
          })}
        </View>

        {/* Rating display */}
        {rating > 0 && (
          <Text
            style={{
              fontSize: theme.typography.sizes.md,
              color: theme.colors.textSecondary,
              textAlign: 'center',
              marginTop: theme.spacing.md,
            }}
          >
            {rating} out of {maxRating}
          </Text>
        )}
      </CardContainer>
    );
  }
);

RatingCard.displayName = 'RatingCard';

interface StarProps {
  value: number;
  filled: boolean;
  onPress: () => void;
  onHoverIn: () => void;
  onHoverOut: () => void;
}

const Star = memo<StarProps>(({ value, filled, onPress, onHoverIn, onHoverOut }) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(1.2, { damping: 10, stiffness: 200 });
    onHoverIn();
  }, [onHoverIn]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    onHoverOut();
  }, [onHoverOut]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      animation="none" // We're handling animation manually
      haptic
      style={styles.starButton}
      accessibilityRole="button"
      accessibilityLabel={`Rate ${value} stars`}
    >
      <AnimatedView style={animatedStyle}>
        <View
          style={[
            styles.star,
            {
              backgroundColor: filled
                ? theme.colors.primary
                : 'transparent',
              borderColor: filled
                ? theme.colors.primary
                : theme.colors.border,
            },
          ]}
        >
          <Text
            style={{
              fontSize: 24,
              color: filled ? theme.colors.onPrimary : theme.colors.disabled,
            }}
          >
            ★
          </Text>
        </View>
      </AnimatedView>
    </Pressable>
  );
});

Star.displayName = 'Star';

const styles = StyleSheet.create({
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  starButton: {
    // No additional styles needed
  },
  star: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
