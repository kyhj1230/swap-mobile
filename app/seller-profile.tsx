import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, MapPin, Star, MessageCircle, Shield } from 'lucide-react-native';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { GlassView } from '../components/glass/GlassView';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MapModal } from '../components/MapModal';
import { LinearGradient } from 'expo-linear-gradient';
import { decode, encode, type Seller, type Item } from '../lib/types';
import { colors } from '../theme/colors';

interface SellerItem { id: string; image: string; title: string; price: string; status: 'active' | 'sold'; location: string; postedDate: string }

const mockSellerItems: SellerItem[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', status: 'active', location: 'Brooklyn, NY', postedDate: '2 days ago' },
  { id: '2', image: 'https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=1080', title: '35mm Film Lens', price: '85', status: 'active', location: 'Brooklyn, NY', postedDate: '1 week ago' },
  { id: '3', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1080', title: 'Professional Tripod', price: '45', status: 'sold', location: 'Brooklyn, NY', postedDate: '2 weeks ago' },
  { id: '4', image: 'https://images.unsplash.com/photo-1615906942084-c22f98e09fa9?w=1080', title: 'Camera Bag Vintage', price: '35', status: 'sold', location: 'Brooklyn, NY', postedDate: '3 weeks ago' },
];

function hashStat(id: string, base: number, mod: number) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 100000;
  return base + (h % mod);
}

export default function SellerProfile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const seller = decode<Seller>(useLocalSearchParams<{ seller?: string }>().seller);
  const [activeTab, setActiveTab] = useState<'active' | 'sold'>('active');
  const [mapOpen, setMapOpen] = useState(false);

  if (!seller) return <View className="flex-1 items-center justify-center bg-background"><Text className="text-muted-foreground">Seller not found</Text></View>;

  const active = mockSellerItems.filter((i) => i.status === 'active');
  const sold = mockSellerItems.filter((i) => i.status === 'sold');
  const list = activeTab === 'active' ? active : sold;

  const openItem = (item: SellerItem) => {
    const data: Item = { id: item.id, image: item.image, title: item.title, price: item.price, status: item.status, location: item.location, seller: { name: seller.name, avatar: seller.avatar, username: seller.username }, likes: hashStat(item.id, 10, 50), comments: hashStat(item.id, 3, 20), views: hashStat(item.id, 50, 200), isLiked: false };
    router.push({ pathname: '/item-detail', params: { item: encode(data), source: 'seller' } });
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: 110 }}>
        {/* Profile info */}
        <View className="border-b border-border/20 p-4">
          <View className="flex-row items-start gap-4">
            <View className="relative">
              <Avatar uri={seller.avatar} fallback={seller.name} size={80} />
              {seller.isVerified && <View className="absolute -bottom-1 -right-1 rounded-full bg-primary p-1"><Shield size={12} color="#fff" /></View>}
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-xl font-semibold text-foreground">{seller.name}</Text>
                {seller.isVerified && <Badge variant="secondary">Verified</Badge>}
              </View>
              <Text className="text-muted-foreground">@{seller.username}</Text>
              <Pressable onPress={() => setMapOpen(true)} className="mt-1 flex-row items-center gap-1">
                <MapPin size={12} color={colors.mutedForeground} />
                <Text className="text-sm text-muted-foreground">{seller.location}</Text>
              </Pressable>
              <View className="mt-1 flex-row items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} color={i < Math.floor(seller.rating || 0) ? '#facc15' : '#d1d5db'} fill={i < Math.floor(seller.rating || 0) ? '#facc15' : 'transparent'} />
                ))}
                <Text className="ml-1 text-sm font-medium text-foreground">{seller.rating}</Text>
                <Text className="text-sm text-muted-foreground">({seller.totalSales} sales)</Text>
              </View>
              <Text className="mt-2 text-sm text-foreground">{seller.bio}</Text>
            </View>
          </View>

          <View className="mt-4 flex-row justify-around border-t border-border py-3">
            {[[String(seller.totalSales), 'Items Sold'], [String(seller.rating), 'Rating'], [String(seller.followers), 'Followers']].map(([n, l]) => (
              <View key={l} className="items-center"><Text className="text-lg font-semibold text-foreground">{n}</Text><Text className="text-sm text-muted-foreground">{l}</Text></View>
            ))}
          </View>

          <View className="mt-4 flex-row gap-3">
            <Button className="flex-1 rounded-full" onPress={() => router.push({ pathname: '/(tabs)/messages', params: { seller: seller.username } })}>
              <View className="flex-row items-center gap-2"><MessageCircle size={16} color="#fff" /><Text className="text-sm font-semibold text-primary-foreground">Message</Text></View>
            </Button>
            <Button variant="outline" className="flex-1 rounded-full">Follow</Button>
          </View>
        </View>

        {/* Tabs */}
        <View className="p-4">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'active' | 'sold')} items={[{ value: 'active', label: `Active (${active.length})` }, { value: 'sold', label: `Sold (${sold.length})` }]} />
        </View>

        <View className="px-4">
          {list.length > 0 && (
            <Button variant="outline" size="sm" className="mb-3" onPress={() => router.push({ pathname: '/items-preview', params: { seller: encode(seller), category: activeTab } })}>
              View All {activeTab === 'active' ? 'Active' : 'Sold'} Items ({list.length})
            </Button>
          )}
          {list.length === 0 ? (
            <View className="items-center py-8"><Text className="text-muted-foreground">No {activeTab} items</Text></View>
          ) : (
            <View className="flex-row flex-wrap gap-3">
              {list.slice(0, 6).map((item) => (
                <Pressable key={item.id} onPress={() => openItem(item)} style={{ width: '48%' }} className="relative overflow-hidden rounded-2xl border border-border/30" >
                  <View style={{ aspectRatio: 1 }}><ImageWithFallback uri={item.image} style={{ width: '100%', height: '100%' }} /></View>
                  <View className="absolute right-2 top-2">
                    <View className="rounded-full px-2.5 py-0.5" style={{ backgroundColor: item.status === 'sold' ? 'rgba(255,255,255,0.9)' : colors.primary }}>
                      <Text className="text-xs font-medium" style={{ color: item.status === 'sold' ? '#15803d' : '#fff' }}>{item.status === 'sold' ? 'Sold' : 'Active'}</Text>
                    </View>
                  </View>
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8 }}>
                    <Text className="text-sm font-medium text-white" numberOfLines={1}>{item.title}</Text>
                    <Text className="text-xs text-white">{item.price} USDC</Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <View className="flex-row items-center gap-1"><MapPin size={10} color="rgba(255,255,255,0.75)" /><Text className="text-xs text-white/75">{item.location}</Text></View>
                      <Text className="text-xs text-white/75">{item.postedDate}</Text>
                    </View>
                  </LinearGradient>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Header */}
      <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/20" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center justify-between px-4 py-3">
          <Button variant="ghost" size="icon" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
          <Text className="font-semibold text-foreground">Seller Profile</Text>
          <View className="w-8" />
        </View>
      </GlassView>

      <MapModal isOpen={mapOpen} onClose={() => setMapOpen(false)} location={seller.location || ''} sellerName={seller.name} sellerAvatar={seller.avatar} />
    </View>
  );
}
