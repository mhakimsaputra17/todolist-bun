import {
  View,
  Animated,
  Easing,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useEffect, useRef } from 'react';

interface SkeletonProps {
  width?: number | `${number}%` | 'auto';
  height?: number;
  variant?: 'text' | 'circular' | 'rectangular';
  style?: StyleProp<ViewStyle>;
}

export function Skeleton({ 
  width = '100%' as const,
  height = 16, 
  variant = 'rectangular',
  style,
}: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacity]);

  const variantStyles = {
    text: styles.variantText,
    circular: styles.variantCircular,
    rectangular: styles.variantRectangular,
  } as const;

  return (
    <Animated.View
      style={[
        { width, height, opacity },
        styles.base,
        variantStyles[variant],
        style,
      ]}
    />
  );
}

export function TodoSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Skeleton variant="circular" width={24} height={24} />
        <View style={styles.cardTextArea}>
          <Skeleton width="70%" height={18} style={styles.cardTitleSkeleton} />
          <Skeleton width="90%" height={14} />
        </View>
        <View style={styles.cardActions}>
          <Skeleton variant="circular" width={36} height={36} style={styles.actionSpacing} />
          <Skeleton variant="circular" width={36} height={36} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: '#e5e7eb',
  },
  variantText: {
    borderRadius: 6,
  },
  variantCircular: {
    borderRadius: 999,
  },
  variantRectangular: {
    borderRadius: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTextArea: {
    flex: 1,
    marginHorizontal: 12,
  },
  cardTitleSkeleton: {
    marginBottom: 8,
  },
  cardActions: {
    flexDirection: 'row',
  },
  actionSpacing: {
    marginRight: 8,
  },
});
