import '../global.css';
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput } from 'react-native';
import {
  useFonts as useDMSans,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { Aclonica_400Regular } from '@expo-google-fonts/aclonica';
import { AuthProvider, useAuth } from '../providers/AuthProvider';
import { Toaster } from '../components/ui/Toast';

function RootNavigator() {
  const { ready, isAuthenticated, hasCompletedOnboarding } = useAuth();
  const segments = useSegments() as string[];
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated) {
      if (!inAuthGroup) router.replace('/(auth)/welcome');
    } else if (!hasCompletedOnboarding) {
      // authenticated but needs onboarding
      if (segments[1] !== 'onboarding') router.replace('/(auth)/onboarding');
    } else if (inAuthGroup) {
      router.replace('/(tabs)/home');
    }
  }, [ready, isAuthenticated, hasCompletedOnboarding, segments]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#ffffff' } }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="item-detail" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="seller-profile" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="items-preview" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="post-item" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="edit-item" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="developers-demo" options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [dmLoaded] = useDMSans({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    Aclonica_400Regular,
  });

  if (!dmLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#fff' }} />;
  }

  // Apply DM Sans as the app-wide default font (RN doesn't cascade fonts).
  const TextAny = Text as any;
  const InputAny = TextInput as any;
  TextAny.defaultProps = TextAny.defaultProps || {};
  TextAny.defaultProps.style = [{ fontFamily: 'DMSans_400Regular', color: '#252525' }, TextAny.defaultProps.style];
  InputAny.defaultProps = InputAny.defaultProps || {};
  InputAny.defaultProps.style = [{ fontFamily: 'DMSans_400Regular' }, InputAny.defaultProps.style];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <RootNavigator />
          <Toaster />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
