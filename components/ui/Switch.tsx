import { Switch as RNSwitch, SwitchProps } from 'react-native';
import { colors } from '../../theme/colors';

interface Props extends Omit<SwitchProps, 'value' | 'onValueChange'> {
  checked?: boolean;
  onCheckedChange?: (v: boolean) => void;
}

/** RN port of shadcn Switch (checked/onCheckedChange API). */
export function Switch({ checked, onCheckedChange, ...props }: Props) {
  return (
    <RNSwitch
      value={checked}
      onValueChange={onCheckedChange}
      trackColor={{ false: colors.switchBackground, true: colors.primary }}
      thumbColor="#ffffff"
      ios_backgroundColor={colors.switchBackground}
      {...props}
    />
  );
}
