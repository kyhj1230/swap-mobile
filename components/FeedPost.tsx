import { View, Text, Pressable } from 'react-native';
import { Heart, MessageCircle, ShoppingBag, MapPin, Eye } from 'lucide-react-native';
import { Avatar } from './ui/Avatar';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { ImageWithFallback } from './ImageWithFallback';
import { GlassView } from './glass/GlassView';
import { colors } from '../theme/colors';

interface FeedPostProps {
  id: string;
  image: string;
  title: string;
  price: string;
  location: string;
  brand?: string;
  condition?: string;
  seller: { name: string; avatar: string; username: string };
  likes: number;
  comments: number;
  views: number;
  isLiked: boolean;
  onLike: (id: string) => void;
  onComment: (id: string) => void;
  onPurchase: (id: string) => void;
  onLocationClick?: (id: string) => void;
  onSellerClick?: (id: string) => void;
}

const formatCondition = (cond: string) =>
  cond.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const conditionStyle = (c: string) =>
  c === 'new' || c === 'like-new'
    ? { bg: '#dcfce7', fg: '#15803d' }
    : c === 'excellent' || c === 'good'
      ? { bg: '#dbeafe', fg: '#1d4ed8' }
      : { bg: '#fef3c7', fg: '#b45309' };

/** RN port of FeedPost. */
export function FeedPost({
  id, image, title, price, location, brand, condition, seller,
  likes, comments, views, isLiked, onLike, onComment, onPurchase, onLocationClick, onSellerClick,
}: FeedPostProps) {
  return (
    <GlassView card className="mx-4 mb-6 overflow-hidden rounded-3xl border border-border/50">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-2 pt-5">
        <Pressable onPress={() => onSellerClick?.(id)} className="flex-row items-center gap-3 active:opacity-70">
          <Avatar uri={seller.avatar} fallback={seller.name} size={36} />
          <View>
            <Text className="text-sm font-semibold text-foreground">{seller.name}</Text>
            <Text className="text-xs text-muted-foreground">@{seller.username}</Text>
          </View>
        </Pressable>
        <Pressable onPress={() => onLocationClick?.(id)} className="flex-row items-center gap-2 rounded-full px-2.5 py-1.5 active:bg-primary/5">
          <MapPin size={12} color={colors.mutedForeground} />
          <Text className="text-xs font-medium text-muted-foreground">{location}</Text>
        </Pressable>
      </View>

      {/* Image */}
      <View style={{ aspectRatio: 5 / 6, width: '100%' }}>
        <ImageWithFallback uri={image} style={{ width: '100%', height: '100%' }} />
      </View>

      {/* Content */}
      <View className="px-5 pb-2 pt-4">
        <Text className="mb-2 text-lg font-bold text-foreground">{title}</Text>
        <Text className="mb-3 text-2xl font-bold text-primary">{price} USDC</Text>
        {(brand || condition) && (
          <View className="flex-row flex-wrap items-center gap-2">
            {brand ? (
              <View className="flex-row items-center gap-1.5">
                <Text className="text-xs text-muted-foreground">Brand:</Text>
                <Badge variant="secondary">{brand}</Badge>
              </View>
            ) : null}
            {condition ? (
              <View className="flex-row items-center gap-1.5">
                <Text className="text-xs text-muted-foreground">Condition:</Text>
                <View className="rounded-full px-2.5 py-0.5" style={{ backgroundColor: conditionStyle(condition).bg }}>
                  <Text className="text-xs font-medium" style={{ color: conditionStyle(condition).fg }}>
                    {formatCondition(condition)}
                  </Text>
                </View>
              </View>
            ) : null}
          </View>
        )}
      </View>

      {/* Actions */}
      <View className="flex-row items-center justify-between px-5 pb-5">
        <View className="flex-row items-center gap-3">
          <View className="flex-row items-center gap-2 rounded-full bg-muted/50 px-2.5 py-1.5">
            <Eye size={14} color={colors.mutedForeground} />
            <Text className="text-xs font-medium text-muted-foreground">{views}</Text>
          </View>
          <Pressable
            onPress={() => onLike(id)}
            className="flex-row items-center gap-2 rounded-full px-2.5 py-1.5"
            style={{ backgroundColor: isLiked ? '#fef2f2' : 'transparent' }}
          >
            <Heart size={14} color={isLiked ? '#ef4444' : colors.mutedForeground} fill={isLiked ? '#ef4444' : 'transparent'} />
            <Text className="text-xs font-medium" style={{ color: isLiked ? '#ef4444' : colors.mutedForeground }}>{likes}</Text>
          </Pressable>
          <Pressable onPress={() => onComment(id)} className="flex-row items-center gap-2 rounded-full px-2.5 py-1.5 active:bg-muted/50">
            <MessageCircle size={14} color={colors.mutedForeground} />
            <Text className="text-xs font-medium text-muted-foreground">{comments}</Text>
          </Pressable>
        </View>
        <Button size="sm" className="h-8 rounded-full px-4" onPress={() => onPurchase(id)}>
          <View className="flex-row items-center gap-1.5">
            <ShoppingBag size={14} color={colors.primaryForeground} />
            <Text className="text-sm font-medium text-primary-foreground">Buy</Text>
          </View>
        </Button>
      </View>
    </GlassView>
  );
}
