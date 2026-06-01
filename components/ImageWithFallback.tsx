import { Image, ImageProps } from 'expo-image';
import { View } from 'react-native';
import { ImageOff } from 'lucide-react-native';
import { useState } from 'react';
import { cn } from './ui/utils';
import { colors } from '../theme/colors';

interface Props extends Omit<ImageProps, 'source'> {
  uri?: string;
  className?: string;
}

/** RN port of figma/ImageWithFallback — shows a placeholder icon on load error. */
export function ImageWithFallback({ uri, className, style, contentFit = 'cover', ...rest }: Props) {
  const [errored, setErrored] = useState(false);

  if (errored || !uri) {
    return (
      <View className={cn('items-center justify-center bg-muted', className)} style={style}>
        <ImageOff size={32} color={colors.mutedForeground} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      className={className}
      style={style}
      contentFit={contentFit}
      transition={200}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
