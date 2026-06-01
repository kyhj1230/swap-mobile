import { View, Text } from 'react-native';
import { ReactNode } from 'react';
import { cn } from './utils';

type Variant = 'default' | 'secondary' | 'destructive' | 'outline';

const container: Record<Variant, string> = {
  default: 'bg-primary',
  secondary: 'bg-secondary',
  destructive: 'bg-destructive',
  outline: 'border border-border bg-transparent',
};

const text: Record<Variant, string> = {
  default: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  destructive: 'text-destructive-foreground',
  outline: 'text-foreground',
};

interface BadgeProps {
  variant?: Variant;
  className?: string;
  textClassName?: string;
  children: ReactNode;
}

/** RN port of shadcn Badge. */
export function Badge({ variant = 'default', className, textClassName, children }: BadgeProps) {
  return (
    <View className={cn('rounded-full px-2.5 py-0.5 self-start', container[variant], className)}>
      {typeof children === 'string' ? (
        <Text className={cn('text-xs font-medium', text[variant], textClassName)}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}
