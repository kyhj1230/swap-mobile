import { Modal, Pressable, View, Text } from 'react-native';
import { ReactNode } from 'react';
import { cn } from './utils';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

/** Centered modal dialog (RN port of shadcn Dialog). */
export function Dialog({ open, onClose, children, className }: DialogProps) {
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable className="flex-1 items-center justify-center bg-black/50 px-6" onPress={onClose}>
        <Pressable
          className={cn('w-full max-w-md rounded-2xl bg-card p-6', className)}
          onPress={(e) => e.stopPropagation()}
        >
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function DialogHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('mb-4 gap-1.5', className)}>{children}</View>;
}

export function DialogTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <Text className={cn('text-lg font-semibold text-foreground', className)}>{children}</Text>;
}

export function DialogDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <Text className={cn('text-sm text-muted-foreground', className)}>{children}</Text>;
}
