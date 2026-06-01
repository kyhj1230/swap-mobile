import { View, ActivityIndicator } from 'react-native';
import { colors } from '../theme/colors';

// Entry route. RootNavigator (in _layout) redirects to (auth) or (tabs) once auth state is ready.
export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}
