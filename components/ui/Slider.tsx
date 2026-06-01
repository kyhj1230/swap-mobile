import RNSlider from '@react-native-community/slider';
import { colors } from '../../theme/colors';

interface SliderProps {
  value: number;
  onValueChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

/** RN port of shadcn Slider (single thumb). */
export function Slider({
  value,
  onValueChange,
  min: minimumValue = 0,
  max: maximumValue = 100,
  step = 1,
  className,
}: SliderProps) {
  return (
    <RNSlider
      value={value}
      onValueChange={onValueChange}
      minimumValue={minimumValue}
      maximumValue={maximumValue}
      step={step}
      minimumTrackTintColor={colors.primary}
      maximumTrackTintColor={colors.switchBackground}
      thumbTintColor={colors.primary}
      style={{ width: '100%', height: 40 }}
    />
  );
}
