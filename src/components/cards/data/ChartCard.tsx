/**
 * ChartCard Component
 *
 * Simple chart visualization (placeholder implementation using bars)
 */

import React, { memo, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { useTheme } from '../../../providers/ThemeProvider';
import { CardContainer } from '../CardContainer';
import { Text } from '../../base/Text';
import type { ChartCard as ChartCardData } from '../../../types/generative-ui';

export interface ChartCardProps {
  card: ChartCardData;
  className?: string;
}

export const ChartCard = memo<ChartCardProps>(({ card, className }) => {
  const { theme } = useTheme();

  const chartHeight = card.options?.height || 200;
  const showLegend = card.options?.showLegend ?? true;
  const animated = card.options?.animated ?? true;

  // Find max value for scaling
  const maxValue = Math.max(...card.data.map((d) => d.value));

  return (
    <CardContainer variant="elevated" className={className}>
      {/* Title */}
      {card.title && (
        <Text
          style={{
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
          }}
        >
          {card.title}
        </Text>
      )}

      {/* Chart based on type */}
      {card.chartType === 'bar' && (
        <BarChart
          data={card.data}
          maxValue={maxValue}
          height={chartHeight}
          animated={animated}
        />
      )}

      {card.chartType === 'line' && (
        <LineChart
          data={card.data}
          maxValue={maxValue}
          height={chartHeight}
          animated={animated}
        />
      )}

      {(card.chartType === 'pie' || card.chartType === 'donut') && (
        <SimpleChart data={card.data} type={card.chartType} />
      )}

      {/* Legend */}
      {showLegend && (
        <View
          style={[
            styles.legend,
            {
              marginTop: theme.spacing.md,
              paddingTop: theme.spacing.md,
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
            },
          ]}
        >
          {card.data.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View
                style={[
                  styles.legendColor,
                  {
                    backgroundColor:
                      item.color || getDefaultColor(index, theme),
                  },
                ]}
              />
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.text,
                  flex: 1,
                }}
                numberOfLines={1}
              >
                {item.label}
              </Text>
              <Text
                style={{
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.semibold,
                  color: theme.colors.text,
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>
      )}
    </CardContainer>
  );
});

ChartCard.displayName = 'ChartCard';

// Bar Chart Component
interface BarChartProps {
  data: readonly { label: string; value: number; color?: string }[];
  maxValue: number;
  height: number;
  animated: boolean;
}

const BarChart = memo<BarChartProps>(({ data, maxValue, height, animated }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.barChart, { height }]}>
      {data.map((item, index) => (
        <Bar
          key={index}
          label={item.label}
          value={item.value}
          maxValue={maxValue}
          color={item.color || getDefaultColor(index, theme)}
          animated={animated}
          delay={animated ? index * 100 : 0}
        />
      ))}
    </View>
  );
});

BarChart.displayName = 'BarChart';

interface BarProps {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  animated: boolean;
  delay: number;
}

const Bar = memo<BarProps>(({ label, value, maxValue, color, animated, delay }) => {
  const { theme } = useTheme();
  const heightValue = useSharedValue(0);

  useEffect(() => {
    const targetHeight = (value / maxValue) * 100;
    if (animated) {
      heightValue.value = withDelay(
        delay,
        withTiming(targetHeight, { duration: 600 })
      );
    } else {
      heightValue.value = targetHeight;
    }
  }, [value, maxValue, animated, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: `${heightValue.value}%`,
  }));

  return (
    <View style={styles.barContainer}>
      <Animated.View
        style={[
          styles.bar,
          {
            backgroundColor: color,
            borderRadius: theme.borderRadius.sm,
          },
          animatedStyle,
        ]}
      />
      <Text
        style={{
          fontSize: theme.typography.sizes.xs,
          color: theme.colors.textSecondary,
          marginTop: 4,
          textAlign: 'center',
        }}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
});

Bar.displayName = 'Bar';

// Line Chart Component (simplified as connected bars)
interface LineChartProps {
  data: readonly { label: string; value: number; color?: string }[];
  maxValue: number;
  height: number;
  animated: boolean;
}

const LineChart = memo<LineChartProps>(({ data, maxValue, height, animated }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.lineChart, { height }]}>
      {data.map((item, index) => (
        <View key={index} style={styles.linePoint}>
          <Point
            value={item.value}
            maxValue={maxValue}
            color={item.color || theme.colors.primary}
            animated={animated}
            delay={animated ? index * 100 : 0}
          />
          <Text
            style={{
              fontSize: theme.typography.sizes.xs,
              color: theme.colors.textSecondary,
              marginTop: 4,
              textAlign: 'center',
            }}
            numberOfLines={1}
          >
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
});

LineChart.displayName = 'LineChart';

interface PointProps {
  value: number;
  maxValue: number;
  color: string;
  animated: boolean;
  delay: number;
}

const Point = memo<PointProps>(({ value, maxValue, color, animated, delay }) => {
  const scale = useSharedValue(0);

  useEffect(() => {
    if (animated) {
      scale.value = withDelay(delay, withTiming(1, { duration: 400 }));
    } else {
      scale.value = 1;
    }
  }, [animated, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const bottomPercentage = (value / maxValue) * 80;

  return (
    <Animated.View
      style={[
        styles.point,
        { backgroundColor: color, bottom: `${bottomPercentage}%` as any },
        animatedStyle,
      ]}
    />
  );
});

Point.displayName = 'Point';

// Simple Chart Component (for pie/donut - just display as list)
interface SimpleChartProps {
  data: readonly { label: string; value: number; color?: string }[];
  type: 'pie' | 'donut' | 'area';
}

const SimpleChart = memo<SimpleChartProps>(({ data, type }) => {
  const { theme } = useTheme();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <View style={styles.simpleChart}>
      <Text
        style={{
          fontSize: theme.typography.sizes.sm,
          color: theme.colors.textSecondary,
          textAlign: 'center',
          marginBottom: theme.spacing.md,
        }}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)} chart visualization
      </Text>
      {data.map((item, index) => {
        const percentage = ((item.value / total) * 100).toFixed(1);
        return (
          <View key={index} style={styles.simpleChartRow}>
            <View
              style={[
                styles.simpleChartBar,
                {
                  backgroundColor: item.color || getDefaultColor(index, theme),
                  width: `${percentage}%` as any,
                },
              ]}
            />
            <Text
              style={{
                fontSize: theme.typography.sizes.sm,
                color: theme.colors.text,
                marginLeft: 8,
              }}
            >
              {percentage}%
            </Text>
          </View>
        );
      })}
    </View>
  );
});

SimpleChart.displayName = 'SimpleChart';

// Helper function to get default colors
function getDefaultColor(index: number, theme: any): string {
  const colors = [
    theme.colors.primary,
    theme.colors.secondary,
    theme.colors.success,
    theme.colors.error,
    '#FF9500', // Orange
    '#AF52DE', // Purple
    '#5AC8FA', // Light blue
    '#FFCC00', // Yellow
  ];
  return colors[index % colors.length];
}

const styles = StyleSheet.create({
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    gap: 8,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  bar: {
    width: '100%',
    minHeight: 4,
  },
  lineChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    position: 'relative',
  },
  linePoint: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  point: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
  },
  simpleChart: {
    gap: 8,
  },
  simpleChartRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  simpleChartBar: {
    height: 24,
    borderRadius: 4,
  },
  legend: {
    gap: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
});
