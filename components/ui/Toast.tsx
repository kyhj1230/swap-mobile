import { useEffect, useState, useCallback } from 'react';
import { View, Text, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Minimal global toast replacing `sonner`. Usage: toast('Saved'), toast.success('...'), toast.error('...').

type ToastType = 'default' | 'success' | 'error';
interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

let listeners: ((t: ToastItem) => void)[] = [];
let counter = 0;

function emit(message: string, type: ToastType) {
  const item = { id: ++counter, message, type };
  listeners.forEach((l) => l(item));
}

export const toast = Object.assign(
  (message: string) => emit(message, 'default'),
  {
    success: (message: string) => emit(message, 'success'),
    error: (message: string) => emit(message, 'error'),
  },
);

export function Toaster() {
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState<ToastItem | null>(null);
  const [opacity] = useState(new Animated.Value(0));

  const show = useCallback(
    (item: ToastItem) => {
      setCurrent(item);
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      setTimeout(() => {
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start(() =>
          setCurrent(null),
        );
      }, 2200);
    },
    [opacity],
  );

  useEffect(() => {
    listeners.push(show);
    return () => {
      listeners = listeners.filter((l) => l !== show);
    };
  }, [show]);

  if (!current) return null;

  const accent =
    current.type === 'success'
      ? 'border-l-4 border-l-[#22c55e]'
      : current.type === 'error'
        ? 'border-l-4 border-l-[#ef4444]'
        : '';

  return (
    <Animated.View
      pointerEvents="none"
      style={{ opacity, top: insets.top + 8 }}
      className="absolute left-0 right-0 z-50 items-center px-6"
    >
      <View className={`rounded-xl bg-card px-4 py-3 ${accent}`} style={{ shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6 }}>
        <Text className="text-sm font-medium text-foreground">{current.message}</Text>
      </View>
    </Animated.View>
  );
}
