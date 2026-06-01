import { Pressable, Text, PressableProps, View, ActivityIndicator } from 'react-native';
import { ReactNode, isValidElement } from 'react';
import { cn } from './utils';

type Variant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
type Size = 'default' | 'sm' | 'lg' | 'icon';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  variant?: Variant;
  size?: Size;
  className?: string;
  textClassName?: string;
  children?: ReactNode;
  loading?: boolean;
}

const containerVariants: Record<Variant, string> = {
  default: 'bg-primary',
  destructive: 'bg-destructive',
  outline: 'border border-border bg-background',
  secondary: 'bg-secondary',
  ghost: 'bg-transparent',
  link: 'bg-transparent',
};

const textVariants: Record<Variant, string> = {
  default: 'text-primary-foreground',
  destructive: 'text-destructive-foreground',
  outline: 'text-foreground',
  secondary: 'text-secondary-foreground',
  ghost: 'text-foreground',
  link: 'text-primary underline',
};

const sizeVariants: Record<Size, string> = {
  default: 'h-11 px-4',
  sm: 'h-9 px-3',
  lg: 'h-12 px-6',
  icon: 'h-10 w-10',
};

/**
 * RN port of the shadcn Button. Accepts string children (rendered as styled Text)
 * or arbitrary nodes (e.g. an icon + Text). Pass `textClassName` to tweak label color.
 */
export function Button({
  variant = 'default',
  size = 'default',
  className,
  textClassName,
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) {
  const indicatorColor = variant === 'default' || variant === 'destructive' ? '#fff' : '#2563eb';

  return (
    <Pressable
      disabled={disabled || loading}
      className={cn(
        'flex-row items-center justify-center gap-2 rounded-md',
        containerVariants[variant],
        sizeVariants[size],
        (disabled || loading) && 'opacity-50',
        'active:opacity-80',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={indicatorColor} />
      ) : typeof children === 'string' ? (
        <Text className={cn('text-sm font-medium', textVariants[variant], textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

/** Convenience label that inherits a button variant's text style. */
export function ButtonText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <Text className={cn('text-sm font-medium', className)}>{children}</Text>;
}
