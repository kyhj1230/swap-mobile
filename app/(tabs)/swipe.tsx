import { useState } from 'react';
import { View, Text, Pressable, FlatList, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, MessageCircle, Bookmark, ShoppingCart, MapPin } from 'lucide-react-native';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { encode, type Item, type Seller } from '../../lib/types';
import { colors } from '../../theme/colors';

interface Short {
  id: string;
  image: string;
  title: string;
  price: string;
  location: string;
  distance: string;
  seller: { name: string; avatar: string; username: string };
  brand?: string;
  condition?: string;
  isNew?: boolean;
  description?: string;
}

const items: Short[] = [
  { id: 's1', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=1080', title: 'Vintage Polaroid Camera', price: '89', location: 'Manhattan, NY', distance: '0.8 mi', description: 'Perfect condition! Great for instant photos and aesthetic vibes ✨', brand: 'Polaroid', condition: 'excellent', seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarah_vintage' }, isNew: true },
  { id: 's2', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1080', title: 'Nike Air Max 90 Retro', price: '65', location: 'Brooklyn, NY', distance: '1.2 mi', description: 'Barely worn! Size 10, authentic Nike. Box included 👟', brand: 'Nike', condition: 'like-new', seller: { name: 'Mike Rodriguez', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', username: 'sneaker_mike' } },
  { id: 's3', image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1080', title: 'Mid-Century Coffee Table', price: '180', location: 'Queens, NY', distance: '2.1 mi', description: 'Beautiful walnut finish. Minor scratches but solid build. Moving sale! 🏠', brand: 'Herman Miller', condition: 'good', seller: { name: 'Elena Kovač', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', username: 'vintage_elena' } },
  { id: 's4', image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=1080', title: 'Vintage Leather Jacket', price: '120', location: 'Williamsburg, NY', distance: '1.7 mi', description: 'Real leather from the 80s. Size Medium. Perfect for fall weather! 🧥', brand: 'Schott NYC', condition: 'excellent', seller: { name: 'Jordan Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', username: 'jordan_style' } },
  { id: 's5', image: 'https://images.unsplash.com/photo-1609205055303-7c4c8a44804e?w=1080', title: 'Acoustic Guitar Yamaha', price: '220', location: 'East Village, NY', distance: '1.5 mi', description: 'Sounds amazing! Comes with case and picks. Perfect for beginners or pros 🎸', brand: 'Yamaha', condition: 'excellent', seller: { name: 'Alex Thompson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', username: 'music_alex' } },
];

const mockStats = (id: string) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return { likes: 25 + (h % 150), comments: 5 + (h % 30), views: 100 + (h % 900) };
};

const formatCondition = (c: string) => c.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export default function Swipe() {
  const router = useRouter();
  const { height, width } = useWindowDimensions();
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  const toItem = (s: Short): Item => {
    const st = mockStats(s.id);
    return { id: s.id, image: s.image, title: s.title, price: s.price, location: s.location, seller: s.seller, likes: st.likes, comments: st.comments, views: st.views, isLiked: liked.includes(s.id), distance: s.distance, brand: s.brand, condition: s.condition, description: s.description };
  };

  const openItem = (s: Short) => router.push({ pathname: '/item-detail', params: { item: encode(toItem(s)), source: 'main' } });
  const openSeller = (s: Short) => {
    const seller: Seller = { name: s.seller.name, username: s.seller.username, avatar: s.seller.avatar, location: s.location, bio: 'Local seller with great items and fast responses!', rating: 4.8, totalSales: 12, followers: 89, joinedDate: 'August 2023', isVerified: false };
    router.push({ pathname: '/seller-profile', params: { seller: encode(seller) } });
  };

  const PAGE = height; // full screen pages

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      snapToInterval={PAGE}
      decelerationRate="fast"
      style={{ backgroundColor: '#000' }}
      renderItem={({ item }) => {
        const stats = mockStats(item.id);
        const isLiked = liked.includes(item.id);
        const isSaved = saved.includes(item.id);
        return (
          <View style={{ height: PAGE, width }}>
            <ImageWithFallback uri={item.image} style={{ position: 'absolute', width, height: PAGE }} />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.85)']} style={{ position: 'absolute', width, height: PAGE }} />

            {item.isNew && (
              <View style={{ position: 'absolute', top: 56, left: 16 }}>
                <View className="rounded-full bg-[#22c55e] px-2.5 py-0.5"><Text className="text-xs font-medium text-white">New</Text></View>
              </View>
            )}

            <View style={{ position: 'absolute', top: 56, right: 16 }} className="items-end">
              <Text className="text-sm text-white/90">{stats.views.toLocaleString()} views</Text>
              <Text className="max-w-[140px] text-right text-xs text-white/60">Higher engagement boosts exposure</Text>
            </View>

            {/* Right action rail */}
            <View style={{ position: 'absolute', right: 16, bottom: 160 }} className="items-center gap-6">
              <View className="items-center">
                <Pressable onPress={() => setLiked(isLiked ? liked.filter((x) => x !== item.id) : [...liked, item.id])} className="h-14 w-14 items-center justify-center rounded-full bg-white/15">
                  <Heart size={28} color={isLiked ? '#ef4444' : '#fff'} fill={isLiked ? '#ef4444' : 'transparent'} />
                </Pressable>
                <Text className="mt-1 text-xs text-white/90">{stats.likes}</Text>
              </View>
              <View className="items-center">
                <Pressable onPress={() => router.push('/(tabs)/messages')} className="h-14 w-14 items-center justify-center rounded-full bg-white/15">
                  <MessageCircle size={28} color="#fff" />
                </Pressable>
                <Text className="mt-1 text-xs text-white/90">{stats.comments}</Text>
              </View>
              <View className="items-center">
                <Pressable onPress={() => setSaved(isSaved ? saved.filter((x) => x !== item.id) : [...saved, item.id])} className="h-14 w-14 items-center justify-center rounded-full bg-white/15">
                  <Bookmark size={28} color={isSaved ? colors.blue400 : '#fff'} fill={isSaved ? colors.blue400 : 'transparent'} />
                </Pressable>
              </View>
              <View className="items-center">
                <Pressable onPress={() => openItem(item)} className="h-14 w-14 items-center justify-center rounded-full bg-primary">
                  <ShoppingCart size={26} color="#fff" />
                </Pressable>
                <Text className="mt-1 text-xs font-medium text-blue-400">Buy</Text>
              </View>
            </View>

            {/* Bottom info */}
            <View style={{ position: 'absolute', left: 16, right: 80, bottom: 100 }}>
              <Pressable onPress={() => openSeller(item)} className="mb-3 flex-row items-center gap-3">
                <Avatar uri={item.seller.avatar} fallback={item.seller.name} size={36} className="border-2 border-white/30" />
                <View>
                  <Text className="text-sm font-semibold text-white">{item.seller.name}</Text>
                  <Text className="text-xs text-white/75">@{item.seller.username}</Text>
                </View>
              </Pressable>
              <Text className="text-lg font-semibold text-white">{item.title}</Text>
              <View className="flex-row items-center gap-3">
                <Text className="text-xl font-bold text-blue-300">{item.price} USDC</Text>
                <View className="flex-row items-center gap-1">
                  <MapPin size={12} color="rgba(255,255,255,0.75)" />
                  <Text className="text-xs text-white/75">{item.distance}</Text>
                </View>
              </View>
              {(item.brand || item.condition) && (
                <View className="mt-1 flex-row flex-wrap items-center gap-2">
                  {item.brand ? <View className="rounded-full border border-white/30 bg-white/20 px-2.5 py-0.5"><Text className="text-xs text-white">{item.brand}</Text></View> : null}
                  {item.condition ? <View className="rounded-full bg-blue-500/80 px-2.5 py-0.5"><Text className="text-xs text-white">{formatCondition(item.condition)}</Text></View> : null}
                </View>
              )}
              {item.description ? <Text className="mt-1 max-w-[260px] text-sm text-white/90" numberOfLines={2}>{item.description}</Text> : null}
            </View>
          </View>
        );
      }}
    />
  );
}
