import { Tabs, useRouter, usePathname } from 'expo-router';
import { View } from 'react-native';
import { BottomNavigation } from '../../components/BottomNavigation';
import { FloatingActionButton } from '../../components/FloatingActionButton';

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();

  // FAB hidden on swipe and messages, matching App.tsx:499
  const hideFab = pathname.includes('/swipe') || pathname.includes('/messages');

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={(props) => <BottomNavigation {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: '#ffffff' } }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="search" />
        <Tabs.Screen name="swipe" />
        <Tabs.Screen name="messages" />
        <Tabs.Screen name="profile" />
      </Tabs>

      {!hideFab && <FloatingActionButton onPress={() => router.push('/post-item')} />}
    </View>
  );
}
