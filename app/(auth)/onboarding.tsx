import { useState } from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeInRight, FadeInUp } from 'react-native-reanimated';
import { ChevronRight, ShoppingBag, Shield, Zap, Users } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../providers/AuthProvider';
import { colors } from '../../theme/colors';

const slides = [
  { id: 1, Icon: ShoppingBag, title: 'Buy & Sell with Confidence', description: 'Discover unique second-hand items in your neighborhood and sell your own items to a trusted community.', highlight: 'Local marketplace' },
  { id: 2, Icon: Shield, title: 'Secure Stablecoin Payments', description: 'All transactions use USDC and other stablecoins for fast, secure, and transparent payments without volatility.', highlight: 'Crypto-powered' },
  { id: 3, Icon: Zap, title: 'Swipe to Discover', description: 'Browse items like social media - swipe through products, save favorites, and connect with sellers instantly.', highlight: 'Modern experience' },
  { id: 4, Icon: Users, title: 'Join the Community', description: 'Connect with trusted buyers and sellers, build your reputation, and enjoy a safe trading environment.', highlight: 'Community-driven' },
];

export default function Onboarding() {
  const { completeOnboarding } = useAuth();
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else completeOnboarding();
  };

  const slide = slides[current];
  const Icon = slide.Icon;

  return (
    <View className="flex-1 bg-background">
      {/* Header: progress dots + skip */}
      <View className="flex-row items-center justify-between p-4 pt-12">
        <View className="flex-row gap-2">
          {slides.map((_, i) => (
            <View
              key={i}
              className="h-2 rounded-full"
              style={{
                width: i === current ? 32 : 8,
                backgroundColor: i === current ? colors.primary : i < current ? 'rgba(37,99,235,0.6)' : colors.muted,
              }}
            />
          ))}
        </View>
        <Button variant="ghost" onPress={completeOnboarding} textClassName="text-muted-foreground">Skip</Button>
      </View>

      {/* Content */}
      <View className="flex-1 items-center justify-center px-6">
        <Animated.View key={current} entering={FadeInRight.duration(500)} className="w-full max-w-sm items-center gap-8">
          <View className="h-32 w-32 items-center justify-center rounded-3xl bg-primary/5">
            <Icon size={64} color={colors.primary} />
          </View>
          <Animated.View entering={FadeInUp.delay(200).duration(500)} className="items-center gap-4">
            <View className="items-center gap-2">
              <View className="rounded-full bg-primary/10 px-3 py-1">
                <Text className="text-sm font-medium text-primary">{slide.highlight}</Text>
              </View>
              <Text className="text-center text-3xl font-bold text-foreground">{slide.title}</Text>
            </View>
            <Text className="text-center text-lg text-muted-foreground">{slide.description}</Text>
          </Animated.View>
        </Animated.View>
      </View>

      {/* Footer */}
      <View className="p-6 pb-8">
        <View className="mx-auto w-full max-w-sm">
          <Button onPress={next} className="h-12">
            <View className="flex-row items-center gap-2">
              <Text className="text-sm font-medium text-primary-foreground">
                {current === slides.length - 1 ? 'Get Started' : 'Continue'}
              </Text>
              <ChevronRight size={20} color={colors.primaryForeground} />
            </View>
          </Button>
          {current < slides.length - 1 && (
            <Text className="mt-4 text-center text-sm text-muted-foreground">{current + 1} of {slides.length}</Text>
          )}
        </View>
      </View>
    </View>
  );
}
