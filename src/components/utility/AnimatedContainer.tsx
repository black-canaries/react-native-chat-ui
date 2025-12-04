/**
 * AnimatedContainer Component
 *
 * Reanimated layout animation wrapper with presets
 */

import React, { type ReactNode } from 'react';
import { type ViewStyle } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  SlideInLeft,
  SlideOutRight,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';
import { useTheme } from '../../providers/ThemeProvider';

export type AnimationPreset =
  | 'fade'
  | 'slideRight'
  | 'slideLeft'
  | 'zoom'
  | 'none';

export interface AnimatedContainerProps {
  children: ReactNode;
  /** Animation preset for entering */
  entering?: AnimationPreset | any;
  /** Animation preset for exiting */
  exiting?: AnimationPreset | any;
  /** Custom entering animation duration */
  enteringDuration?: number;
  /** Custom exiting animation duration */
  exitingDuration?: number;
  /** NativeWind className */
  className?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Layout animation */
  layout?: any;
}

/**
 * Get animation from preset or return custom animation
 */
const getEnteringAnimation = (
  preset: AnimationPreset | any,
  duration?: number
): any => {
  if (typeof preset === 'function') {
    return preset;
  }

  const animDuration = duration || 250;

  switch (preset) {
    case 'fade':
      return FadeIn.duration(animDuration);
    case 'slideRight':
      return SlideInRight.duration(animDuration);
    case 'slideLeft':
      return SlideInLeft.duration(animDuration);
    case 'zoom':
      return ZoomIn.duration(animDuration);
    case 'none':
    default:
      return FadeIn.duration(0);
  }
};

const getExitingAnimation = (
  preset: AnimationPreset | any,
  duration?: number
): any => {
  if (typeof preset === 'function') {
    return preset;
  }

  const animDuration = duration || 250;

  switch (preset) {
    case 'fade':
      return FadeOut.duration(animDuration);
    case 'slideRight':
      return SlideOutRight.duration(animDuration);
    case 'slideLeft':
      return SlideOutLeft.duration(animDuration);
    case 'zoom':
      return ZoomOut.duration(animDuration);
    case 'none':
    default:
      return FadeOut.duration(0);
  }
};

export const AnimatedContainer: React.FC<AnimatedContainerProps> = ({
  children,
  entering = 'fade',
  exiting = 'fade',
  enteringDuration,
  exitingDuration,
  className,
  style,
  layout,
}) => {
  const { theme } = useTheme();

  const enteringAnim = getEnteringAnimation(
    entering,
    enteringDuration || theme.animation.duration.normal
  );
  const exitingAnim = getExitingAnimation(
    exiting,
    exitingDuration || theme.animation.duration.normal
  );

  return (
    <Animated.View
      // @ts-ignore - className is supported by NativeWind
      className={className}
      entering={enteringAnim}
      exiting={exitingAnim}
      layout={layout}
      style={style}
    >
      {children}
    </Animated.View>
  );
};

AnimatedContainer.displayName = 'AnimatedContainer';
