import { useEffect, useRef } from 'react';
import {
  Animated,
  Text,
  View,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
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
    }

    hideToast();

    return undefined;
  }, [visible, duration]);

  if (!visible) return null;

  const config = {
    success: {
      icon: <CheckCircle2 size={20} color="#22c55e" />,
      container: styles.success,
      text: styles.successText,
    },
    error: {
      icon: <AlertCircle size={20} color="#ef4444" />,
      container: styles.error,
      text: styles.errorText,
    },
    info: {
      icon: <AlertCircle size={20} color="#3b82f6" />,
      container: styles.info,
      text: styles.infoText,
    },
  } as const;

  const { icon, container, text } = config[type];

  return (
    <Animated.View
      style={{
        transform: [{ translateY }],
        opacity,
        ...styles.toast,
        ...(Platform.OS === 'web' ? styles.toastWeb : null),
      }}
    >
      <View style={[styles.inner, container]}>
        <View style={styles.iconWrapper}>
          {icon}
        </View>
        <Text style={[styles.message, text]} numberOfLines={3}>
          {message}
        </Text>
        <Pressable onPress={hideToast} style={styles.closeButton}>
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

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 9999,
  },
  toastWeb: {
    alignSelf: 'flex-end',
    width: 384,
    marginRight: 16,
  },
  inner: {
    borderLeftWidth: 4,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  iconWrapper: {
    marginRight: 12,
  },
  message: {
    flex: 1,
    fontSize: Platform.OS === 'web' ? 16 : 14,
    fontWeight: '500',
  },
  closeButton: {
    padding: 4,
  },
  success: {
    backgroundColor: '#ecfdf5',
    borderColor: '#22c55e',
  },
  successText: {
    color: '#15803d',
  },
  error: {
    backgroundColor: '#fef2f2',
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#b91c1c',
  },
  info: {
    backgroundColor: '#e0f2fe',
    borderColor: '#3b82f6',
  },
  infoText: {
    color: '#1d4ed8',
  },
});
