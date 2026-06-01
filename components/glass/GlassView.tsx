import { BlurView } from 'expo-blur';
import { View, ViewProps, StyleSheet, Platform } from 'react-native';
import { ReactNode } from 'react';

interface GlassViewProps extends ViewProps {
  children?: ReactNode;
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
  /** subtle blue-tinted translucent surface like .liquid-glass-card */
  card?: boolean;
  /** adds the liquid-glow soft outer shadow */
  glow?: boolean;
  className?: string;
}

/**
 * Reproduces the web app's `liquid-glass` / `liquid-glass-card` utilities
 * (backdrop-filter blur + translucent surface + subtle border/shadow),
 * which NativeWind/Tailwind cannot express natively.
 */
export function GlassView({
  children,
  intensity = 40,
  tint = 'light',
  card = false,
  glow = false,
  style,
  className,
  ...rest
}: GlassViewProps) {
  // expo-blur isn't reliable on Android for translucency; fall back to a solid-ish surface.
  const useBlur = Platform.OS === 'ios';

  const surface = card
    ? 'rgba(255, 255, 255, 0.88)'
    : 'rgba(255, 255, 255, 0.78)';

  return (
    <View
      className={className}
      style={[
        styles.base,
        glow && styles.glow,
        !useBlur && { backgroundColor: surface },
        style,
      ]}
      {...rest}
    >
      {useBlur && (
        <BlurView
          intensity={intensity}
          tint={tint}
          style={StyleSheet.absoluteFill}
        />
      )}
      {useBlur && (
        <View
          style={[StyleSheet.absoluteFill, { backgroundColor: card ? 'rgba(227,242,255,0.35)' : 'rgba(255,255,255,0.4)' }]}
          pointerEvents="none"
        />
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  glow: {
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
});
