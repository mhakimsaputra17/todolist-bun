import { View, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: number;
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({ 
  width = '100%', 
  height = 16, 
  className = '',
  variant = 'rectangular'
}: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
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
    ).start();
  }, [opacity]);

  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <Animated.View
      style={{
        opacity,
        width: typeof width === 'string' ? width as any : width,
        height,
      }}
      className={`bg-gray-200 ${variantClasses[variant]} ${className}`}
    />
  );
}

export function TodoSkeleton() {
  return (
    <View className="bg-white rounded-xl p-4 shadow-sm mb-3">
      <View className="flex-row items-center gap-3">
        <Skeleton variant="circular" width={24} height={24} />
        <View className="flex-1 gap-2">
          <Skeleton width="70%" height={18} />
          <Skeleton width="90%" height={14} />
        </View>
        <View className="flex-row gap-2">
          <Skeleton variant="circular" width={36} height={36} />
          <Skeleton variant="circular" width={36} height={36} />
        </View>
      </View>
    </View>
  );
}
