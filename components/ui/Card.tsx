import { View, ViewProps } from 'react-native';
import { cn } from './utils';

/** RN port of shadcn Card. */
export function Card({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View
      className={cn('rounded-xl border border-border bg-card', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn('p-4', className)} {...props} />;
}
