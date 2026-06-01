import { View, Pressable, Text } from 'react-native';
import { Home, Search, Layers, MessageCircle, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassView } from './glass/GlassView';
import { colors } from '../theme/colors';

const TABS: Record<string, { icon: any; label: string }> = {
  home: { icon: Home, label: 'Home' },
  search: { icon: Search, label: 'Search' },
  swipe: { icon: Layers, label: 'Swipe' },
  messages: { icon: MessageCircle, label: 'Messages' },
  profile: { icon: User, label: 'Profile' },
};

const ORDER = ['home', 'search', 'swipe', 'messages', 'profile'];

/** RN port of BottomNavigation — liquid-glass tab bar with active glow. */
export function BottomNavigation({ state, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <GlassView
      glow
      className="absolute bottom-0 left-0 right-0 border-t border-border/20"
      style={{ paddingBottom: insets.bottom || 8 }}
    >
      <View className="flex-row items-center justify-around px-2 py-2">
        {ORDER.map((key) => {
          const route = state.routes.find((r: any) => r.name === key);
          if (!route) return null;
          const index = state.routes.indexOf(route);
          const isActive = state.index === index;
          const { icon: Icon, label } = TABS[key];

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isActive && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <Pressable
              key={key}
              onPress={onPress}
              className="flex-1 items-center justify-center px-1 py-2"
            >
              {isActive && (
                <View className="absolute inset-x-2 inset-y-1 rounded-2xl bg-primary/10" />
              )}
              <View style={{ transform: [{ scale: isActive ? 1.1 : 1 }] }} className="mb-1">
                <Icon
                  size={20}
                  color={isActive ? colors.primary : colors.mutedForeground}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </View>
              <Text
                className="text-xs font-medium"
                style={{ color: isActive ? colors.primary : colors.mutedForeground, opacity: isActive ? 1 : 0.75 }}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </GlassView>
  );
}
