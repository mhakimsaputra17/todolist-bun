import { useEffect, useRef } from 'react';
import { Animated, Text, View, Pressable } from 'react-native';
import { CheckCircle2, AlertCircle, X } from 'lucide-react-native';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
  onDismiss: () => void;
  duration?: number;
}

export function Toast({ 
  visible, 
  message, 
  type = 'info', 
  onDismiss, 
  duration = 3000 
}: ToastProps) {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      const timer = setTimeout(() => {
        hideToast();
      }, duration);

      return () => clearTimeout(timer);
    } else {
      hideToast();
    }
  }, [visible]);

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => onDismiss());
  };

  if (!visible) return null;

  const config = {
    success: {
      icon: <CheckCircle2 size={20} color="#22c55e" />,
      bgClass: 'bg-success-50 border-success-500',
      textClass: 'text-success-700',
    },
    error: {
      icon: <AlertCircle size={20} color="#ef4444" />,
      bgClass: 'bg-error-50 border-error-500',
      textClass: 'text-error-700',
    },
    info: {
      icon: <AlertCircle size={20} color="#3b82f6" />,
      bgClass: 'bg-info-50 border-info-500',
      textClass: 'text-info-700',
    },
  };

  const { icon, bgClass, textClass } = config[type];

  return (
    <Animated.View
      style={{
        transform: [{ translateY }],
        opacity,
        position: 'absolute',
        top: 60,
        zIndex: 9999,
      }}
      className="left-4 right-4 web:left-auto web:right-4 web:w-96"
    >
      <View className={`${bgClass} border-l-4 rounded-lg p-3 web:p-4 shadow-lg flex-row items-center gap-2 web:gap-3`}>
        <View className="shrink-0">
          {icon}
        </View>
        <Text className={`flex-1 ${textClass} font-medium text-sm web:text-base`} numberOfLines={3}>
          {message}
        </Text>
        <Pressable onPress={hideToast} className="p-1 shrink-0 active:opacity-70">
          <X size={18} color="#6b7280" />
        </Pressable>
      </View>
    </Animated.View>
  );
}

// Toast Manager Hook
import { useState } from 'react';

export function useToast() {
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: 'success' | 'error' | 'info';
  }>({
    visible: false,
    message: '',
    type: 'info',
  });

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ visible: true, message, type });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  return { toast, showToast, hideToast };
}
