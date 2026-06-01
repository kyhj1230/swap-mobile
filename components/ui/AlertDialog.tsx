import { Modal, Pressable, View, Text } from 'react-native';
import { ReactNode } from 'react';
import { cn } from './utils';
import { Button } from './Button';

interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  cancelLabel?: string;
  actionLabel?: string;
  destructive?: boolean;
  onAction?: () => void;
  children?: ReactNode;
}

/** RN port of shadcn AlertDialog. */
export function AlertDialog({
  open,
  onClose,
  title,
  description,
  cancelLabel = 'Cancel',
  actionLabel = 'Continue',
  destructive,
  onAction,
  children,
}: AlertDialogProps) {
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable className="flex-1 items-center justify-center bg-black/50 px-6" onPress={onClose}>
        <Pressable className="w-full max-w-md rounded-2xl bg-card p-6" onPress={(e) => e.stopPropagation()}>
          <Text className="text-lg font-semibold text-foreground">{title}</Text>
          {description ? (
            <Text className="mt-2 text-sm text-muted-foreground">{description}</Text>
          ) : null}
          {children}
          <View className="mt-6 flex-row gap-3">
            <Button variant="outline" className="flex-1" onPress={onClose}>
              {cancelLabel}
            </Button>
            <Button
              variant={destructive ? 'destructive' : 'default'}
              className="flex-1"
              onPress={() => {
                onAction?.();
                onClose();
              }}
            >
              {actionLabel}
            </Button>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
