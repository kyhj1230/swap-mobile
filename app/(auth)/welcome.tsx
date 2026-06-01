import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { colors } from '../../theme/colors';

/** RN port of WelcomeScreen — splash that auto-advances to login after 2.5s. */
export default function Welcome() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace('/(auth)/login'), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#eef3fe', '#ffffff', '#e6eefe']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 }}
    >
      <Animated.View entering={FadeIn.duration(800)} className="items-center">
        <Animated.View entering={FadeInUp.delay(200).duration(600)} className="mb-8 items-center">
          <View
            className="mb-6 h-24 w-24 items-center justify-center rounded-2xl bg-primary"
            style={{ shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 }}
          >
            <Text className="text-3xl font-bold text-primary-foreground">S</Text>
          </View>
          <Text className="mb-2 font-logo text-4xl text-primary">Swap</Text>
          <Text className="text-lg text-muted-foreground">Decentralized Second-Hand Marketplace</Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(600).duration(600)}>
          <Text className="max-w-sm text-center text-base text-muted-foreground">
            Buy and sell with confidence using stablecoin payments
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(1000).duration(400)} className="mt-12">
          <ActivityIndicator size="large" color={colors.primary} />
        </Animated.View>
      </Animated.View>
    </LinearGradient>
  );
}
