import { Modal, Pressable, View, Text } from 'react-native';
import { ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cn } from './utils';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** which edge the sheet slides from */
  side?: 'bottom' | 'right' | 'left';
  className?: string;
  /** fraction of screen height for bottom sheets, e.g. 0.85 */
  heightFraction?: number;
}

/** RN port of shadcn Sheet — slides up from the bottom (or in from a side). */
export function Sheet({ open, onClose, children, side = 'bottom', className, heightFraction = 0.9 }: SheetProps) {
  const insets = useSafeAreaInsets();

  const isBottom = side === 'bottom';
  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable className="flex-1 bg-black/50" onPress={onClose}>
        <View className={cn('flex-1', isBottom ? 'justify-end' : side === 'right' ? 'items-end' : 'items-start')}>
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={isBottom ? { maxHeight: `${heightFraction * 100}%`, paddingBottom: insets.bottom } : { width: '85%', height: '100%', paddingTop: insets.top }}
            className={cn(
              'bg-card',
              isBottom ? 'rounded-t-3xl' : '',
              className,
            )}
          >
            {isBottom && (
              <View className="items-center pt-3 pb-1">
                <View className="h-1.5 w-10 rounded-full bg-muted-foreground/30" />
              </View>
            )}
            {children}
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

export function SheetHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('px-6 pt-4 pb-2 gap-1', className)}>{children}</View>;
}

export function SheetTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <Text className={cn('text-lg font-semibold text-foreground', className)}>{children}</Text>;
}

export function SheetDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <Text className={cn('text-sm text-muted-foreground', className)}>{children}</Text>;
}
