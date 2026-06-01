import { Modal, Pressable, View, Text, ScrollView } from 'react-native';
import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react-native';
import { cn } from './utils';
import { colors } from '../../theme/colors';

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  value?: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
}

/** RN port of shadcn Select — opens a modal list of options. */
export function Select({ value, onValueChange, options, placeholder = 'Select…', className }: SelectProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        className={cn('h-11 flex-row items-center justify-between rounded-md bg-input-background px-3', className)}
      >
        <Text className={cn('text-base', selected ? 'text-foreground' : 'text-muted-foreground')}>
          {selected ? selected.label : placeholder}
        </Text>
        <ChevronDown size={18} color={colors.mutedForeground} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)} statusBarTranslucent>
        <Pressable className="flex-1 items-center justify-center bg-black/50 px-8" onPress={() => setOpen(false)}>
          <Pressable
            className="max-h-[60%] w-full rounded-2xl bg-card py-2"
            onPress={(e) => e.stopPropagation()}
          >
            <ScrollView>
              {options.map((opt) => {
                const active = opt.value === value;
                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => {
                      onValueChange(opt.value);
                      setOpen(false);
                    }}
                    className="flex-row items-center justify-between px-4 py-3 active:bg-accent"
                  >
                    <Text className={cn('text-base', active ? 'text-primary font-medium' : 'text-foreground')}>
                      {opt.label}
                    </Text>
                    {active && <Check size={18} color={colors.primary} />}
                  </Pressable>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
