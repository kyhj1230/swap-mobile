import { Pressable } from 'react-native';
import { Plus } from 'lucide-react-native';
import { colors, shadows } from '../theme/colors';

interface Props {
  onPress: () => void;
  bottom?: number;
}

/** RN port of FloatingActionButton. */
export function FloatingActionButton({ onPress, bottom = 96 }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          position: 'absolute',
          right: 24,
          bottom,
          height: 64,
          width: 64,
          borderRadius: 32,
          backgroundColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 40,
        },
        shadows.floating,
      ]}
      className="active:opacity-90"
    >
      <Plus size={26} color={colors.primaryForeground} strokeWidth={2.5} />
    </Pressable>
  );
}
