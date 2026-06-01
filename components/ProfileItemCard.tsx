import { View, Text, Pressable } from 'react-native';
import { MapPin, Eye, Heart, MessageCircle, Pencil } from 'lucide-react-native';
import { ImageWithFallback } from './ImageWithFallback';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

export interface ProfileItem {
  id: string;
  image: string;
  title: string;
  price: string;
  status?: string;
  seller?: string;
  location: string;
  views: number;
  likes: number;
  comments: number;
  [key: string]: any;
}

interface Props {
  item: ProfileItem;
  showEditButton?: boolean;
  onEdit?: (item: ProfileItem) => void;
  onPress?: (item: ProfileItem) => void;
}

/** RN port of Profile's ItemCard (also reused by ItemsPreview / SellerProfile grids). */
export function ProfileItemCard({ item, showEditButton, onEdit, onPress }: Props) {
  return (
    <Pressable onPress={() => onPress?.(item)} className="relative flex-1 overflow-hidden rounded-lg border border-border/30 bg-card" style={{ aspectRatio: 1 }}>
      <ImageWithFallback uri={item.image} style={{ width: '100%', height: '100%' }} />

      {item.status ? (
        <View className="absolute right-2 top-2">
          <View className="rounded-full px-2.5 py-0.5" style={{ backgroundColor: item.status === 'sold' ? 'rgba(34,197,94,0.9)' : colors.primary }}>
            <Text className="text-xs font-medium text-white">{item.status === 'sold' ? 'Sold' : item.status === 'saved' ? 'Saved' : 'Active'}</Text>
          </View>
        </View>
      ) : null}

      {showEditButton && onEdit ? (
        <Pressable onPress={() => onEdit(item)} className="absolute left-2 top-2 h-7 w-7 items-center justify-center rounded-md bg-black/60">
          <Pencil size={12} color="#fff" />
        </Pressable>
      ) : null}

      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8 }}>
        <Text className="text-sm font-medium text-white" numberOfLines={1}>{item.title}</Text>
        <Text className="text-xs text-white">{item.price} USDC</Text>
        {item.seller ? <Text className="text-xs text-white/75">by {item.seller}</Text> : null}
        <View className="mt-1 flex-row items-center gap-1">
          <MapPin size={10} color="rgba(255,255,255,0.75)" />
          <Text className="text-xs text-white/75">{item.location}</Text>
        </View>
        <View className="mt-2 flex-row items-center gap-2">
          <View className="flex-row items-center gap-1"><Eye size={10} color="rgba(255,255,255,0.75)" /><Text className="text-xs text-white/75">{item.views}</Text></View>
          <View className="flex-row items-center gap-1"><Heart size={10} color="rgba(255,255,255,0.75)" /><Text className="text-xs text-white/75">{item.likes}</Text></View>
          <View className="flex-row items-center gap-1"><MessageCircle size={10} color="rgba(255,255,255,0.75)" /><Text className="text-xs text-white/75">{item.comments}</Text></View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}
