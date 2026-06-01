import { TextInput, TextInputProps } from 'react-native';
import { forwardRef } from 'react';
import { cn } from './utils';
import { colors } from '../../theme/colors';

interface TextareaProps extends TextInputProps {
  className?: string;
}

/** RN port of shadcn Textarea. */
export const Textarea = forwardRef<TextInput, TextareaProps>(function Textarea(
  { className, ...props },
  ref,
) {
  return (
    <TextInput
      ref={ref}
      multiline
      textAlignVertical="top"
      placeholderTextColor={colors.mutedForeground}
      className={cn(
        'min-h-[80px] rounded-md bg-input-background px-3 py-2.5 text-base text-foreground',
        className,
      )}
      {...props}
    />
  );
});
