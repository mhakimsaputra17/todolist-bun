import {
  Modal,
  Text,
  View,
  StyleSheet,
} from 'react-native';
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
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          {/* Icon */}
          <View style={styles.iconWrapper}>
            <View style={styles.iconCircle}>
              <AlertTriangle size={32} color="#ef4444" />
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>
              {title}
            </Text>
            <Text style={styles.message}>
              {message}
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <Button
              onPress={onCancel}
              variant="secondary"
              style={[styles.actionButton, styles.actionButtonSpacer]}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              onPress={onConfirm}
              variant="danger"
              style={styles.actionButton}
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

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  iconWrapper: {
    alignItems: 'center',
    paddingTop: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonSpacer: {
    marginRight: 12,
  },
});
