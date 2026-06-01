import { View, Text, Pressable } from 'react-native';
import { cn } from './utils';

export interface TabItem {
  value: string;
  label: string;
}

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  items: TabItem[];
  className?: string;
}

/** Segmented tab control (RN port of shadcn Tabs list). */
export function Tabs({ value, onValueChange, items, className }: TabsProps) {
  return (
    <View className={cn('flex-row rounded-xl bg-muted p-1', className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <Pressable
            key={item.value}
            onPress={() => onValueChange(item.value)}
            className={cn('flex-1 items-center justify-center rounded-lg py-2', active && 'bg-card')}
          >
            <Text className={cn('text-sm font-medium', active ? 'text-foreground' : 'text-muted-foreground')}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
