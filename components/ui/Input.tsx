import { TextInput, TextInputProps, View } from 'react-native';
import { forwardRef, ReactNode } from 'react';
import { cn } from './utils';
import { colors } from '../../theme/colors';

interface InputProps extends TextInputProps {
  className?: string;
  /** optional leading element (e.g. an icon) rendered inside the field */
  leading?: ReactNode;
  /** optional trailing element */
  trailing?: ReactNode;
  containerClassName?: string;
}

/** RN port of shadcn Input. */
export const Input = forwardRef<TextInput, InputProps>(function Input(
  { className, leading, trailing, containerClassName, ...props },
  ref,
) {
  if (leading || trailing) {
    return (
      <View
        className={cn(
          'h-11 flex-row items-center gap-2 rounded-md bg-input-background px-3',
          containerClassName,
        )}
      >
        {leading}
        <TextInput
          ref={ref}
          placeholderTextColor={colors.mutedForeground}
          className={cn('flex-1 text-base text-foreground', className)}
          {...props}
        />
        {trailing}
      </View>
    );
  }

  return (
    <TextInput
      ref={ref}
      placeholderTextColor={colors.mutedForeground}
      className={cn(
        'h-11 rounded-md bg-input-background px-3 text-base text-foreground',
        className,
      )}
      {...props}
    />
  );
});
