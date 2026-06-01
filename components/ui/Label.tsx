import { Text, TextProps } from 'react-native';
import { cn } from './utils';

interface LabelProps extends TextProps {
  className?: string;
}

/** RN port of shadcn Label. */
export function Label({ className, ...props }: LabelProps) {
  return <Text className={cn('text-sm font-medium text-foreground', className)} {...props} />;
}
