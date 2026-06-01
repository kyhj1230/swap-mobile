import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { ReactNode, useState } from 'react';
import { cn } from './utils';

interface AvatarProps {
  uri?: string;
  fallback?: string;
  size?: number;
  className?: string;
  children?: ReactNode;
}

/**
 * RN port of shadcn Avatar (AvatarImage + AvatarFallback combined).
 * Falls back to initials when the image is missing or fails to load.
 */
export function Avatar({ uri, fallback, size = 40, className, children }: AvatarProps) {
  const [errored, setErrored] = useState(false);
  const showImage = uri && !errored;

  return (
    <View
      className={cn('overflow-hidden rounded-full bg-primary/10 items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      {showImage ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size }}
          contentFit="cover"
          onError={() => setErrored(true)}
          transition={150}
        />
      ) : (
        <Text className="font-semibold text-primary" style={{ fontSize: size * 0.38 }}>
          {(fallback || '?').slice(0, 2).toUpperCase()}
        </Text>
      )}
      {children}
    </View>
  );
}
