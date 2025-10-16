import { Modal, View, Text, Pressable } from 'react-native';
import { ReactNode } from 'react';
import { X } from 'lucide-react-native';

interface ModalComponentProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function ModalComponent({ visible, onClose, title, children, footer }: ModalComponentProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-4">
        <View className="bg-white rounded-2xl w-full max-w-md shadow-xl">
          {/* Header */}
          {title && (
            <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-200">
              <Text className="text-lg font-bold text-gray-900">{title}</Text>
              <Pressable onPress={onClose} className="p-1">
                <X size={24} color="#6b7280" />
              </Pressable>
            </View>
          )}
          
          {/* Content */}
          <View className="px-6 py-4">
            {children}
          </View>
          
          {/* Footer */}
          {footer && (
            <View className="px-6 py-4 border-t border-gray-200">
              {footer}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}
