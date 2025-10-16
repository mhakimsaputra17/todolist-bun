import { Modal, Text, View } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { Button } from './Button';

interface DeleteConfirmationProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  message: string;
  loading?: boolean;
}

export function DeleteConfirmation({
  visible,
  onConfirm,
  onCancel,
  title,
  message,
  loading = false,
}: DeleteConfirmationProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View className="flex-1 bg-black/50 justify-center items-center px-4">
        <View className="bg-white rounded-2xl w-full max-w-sm shadow-xl">
          {/* Icon */}
          <View className="items-center pt-6">
            <View className="w-16 h-16 bg-error-50 rounded-full items-center justify-center">
              <AlertTriangle size={32} color="#ef4444" />
            </View>
          </View>

          {/* Content */}
          <View className="px-6 py-4">
            <Text className="text-xl font-bold text-typography-900 text-center mb-2">
              {title}
            </Text>
            <Text className="text-base text-typography-600 text-center">
              {message}
            </Text>
          </View>

          {/* Actions */}
          <View className="flex-row gap-3 px-6 pb-6">
            <Button
              onPress={onCancel}
              variant="secondary"
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              onPress={onConfirm}
              variant="danger"
              className="flex-1"
              loading={loading}
            >
              Delete
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
}
