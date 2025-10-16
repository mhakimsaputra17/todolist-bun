import { TextInput, Text, View } from 'react-native';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  numberOfLines?: number;
  label?: string;
  error?: string;
  className?: string;
}

export function Input({
  value,
  onChangeText,
  placeholder,
  multiline = false,
  numberOfLines,
  label,
  error,
  className = '',
}: InputProps) {
  return (
    <View className={`gap-1 ${className}`}>
      {label && <Text className="text-sm font-medium text-gray-700">{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        multiline={multiline}
        numberOfLines={numberOfLines}
        className={`border rounded-lg px-4 py-3 text-base text-gray-900 ${
          error ? 'border-danger-500' : 'border-gray-300'
        } ${multiline ? 'min-h-[80px]' : ''}`}
        style={multiline ? { textAlignVertical: 'top' } : undefined}
      />
      {error && <Text className="text-sm text-danger-500">{error}</Text>}
    </View>
  );
}
