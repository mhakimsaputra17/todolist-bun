import { View } from 'react-native';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'elevated' | 'outlined' | 'flat';
}

export function Card({ children, className = '', variant = 'elevated' }: CardProps) {
  const variantClasses = {
    elevated: 'bg-white shadow-md',
    outlined: 'bg-white border border-gray-200',
    flat: 'bg-gray-50',
  };
  
  return (
    <View className={`rounded-xl p-4 ${variantClasses[variant]} ${className}`}>
      {children}
    </View>
  );
}
