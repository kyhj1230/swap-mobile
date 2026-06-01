import { useState } from 'react';
import { View, Text, ScrollView, Pressable, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Eye, Heart, MessageCircle, MapPin, Grid2x2, List, Search as SearchIcon, Pencil } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { GlassView } from '../components/glass/GlassView';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LinearGradient } from 'expo-linear-gradient';
import { decode, encode, type Seller, type Item } from '../lib/types';
import { colors } from '../theme/colors';

interface PreviewItem {
  id: string; image: string; title: string; price: string; status: string; location: string;
  description?: string; seller?: { name: string; avatar: string; username: string };
  views: number; likes: number; comments: number; datePosted: string; brand?: string; condition?: string;
}

const ownItems: PreviewItem[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', status: 'active', location: 'Brooklyn, NY', description: 'Beautifully maintained vintage film camera in excellent working condition.', seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' }, views: 142, likes: 24, comments: 8, datePosted: '2 days ago' },
  { id: '2', image: 'https://images.unsplash.com/photo-1625622176700-e55445383b85?w=1080', title: 'Designer Sneakers', price: '89', status: 'sold', location: 'Manhattan, NY', description: 'Stylish designer sneakers, barely worn.', condition: 'like-new', brand: 'Nike', seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' }, views: 238, likes: 42, comments: 15, datePosted: '1 week ago' },
  { id: '3', image: 'https://images.unsplash.com/photo-1709346739762-e8ecacc96e0a?w=1080', title: 'Modern Accent Chair', price: '180', status: 'active', location: 'Queens, NY', description: 'Beautiful modern accent chair.', condition: 'excellent', brand: 'West Elm', seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' }, views: 89, likes: 18, comments: 5, datePosted: '3 days ago' },
];
const savedItems: PreviewItem[] = [
  { id: '4', image: 'https://images.unsplash.com/photo-1580284795727-88d181ff019d?w=1080', title: 'Succulent Collection', price: '35', status: 'saved', location: 'Bronx, NY', description: 'Beautiful collection of succulents.', condition: 'new', seller: { name: 'David Park', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', username: 'david_plants' }, views: 167, likes: 31, comments: 12, datePosted: '5 days ago' },
  { id: '5', image: 'https://images.unsplash.com/photo-1676173646307-d050e097d181?w=1080', title: 'iPhone 14 Pro', price: '650', status: 'saved', location: 'Staten Island, NY', description: 'iPhone 14 Pro in excellent condition.', condition: 'excellent', brand: 'Apple', seller: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', username: 'alex_tech' }, views: 312, likes: 67, comments: 23, datePosted: '1 week ago' },
];

const statusStyle = (s: string) => s === 'sold' ? { bg: 'rgba(34,197,94,0.9)' } : s === 'saved' ? { bg: 'rgba(234,179,8,0.9)' } : { bg: 'rgba(37,99,235,0.9)' };

export default function ItemsPreview() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ seller?: string; category?: string }>();
  const seller = decode<Seller>(params.seller);
  const category = (params.category || 'selling') as string;

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const sellerItems: PreviewItem[] = seller ? [
    { id: 's1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', status: 'active', location: seller.location || '', seller: { name: seller.name, avatar: seller.avatar, username: seller.username }, views: 142, likes: 24, comments: 8, datePosted: '2 days ago' },
    { id: 's2', image: 'https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=1080', title: '35mm Film Lens', price: '85', status: 'active', location: seller.location || '', seller: { name: seller.name, avatar: seller.avatar, username: seller.username }, views: 98, likes: 15, comments: 4, datePosted: '1 week ago' },
    { id: 's3', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1080', title: 'Professional Tripod', price: '45', status: 'sold', location: seller.location || '', seller: { name: seller.name, avatar: seller.avatar, username: seller.username }, views: 67, likes: 9, comments: 2, datePosted: '2 weeks ago' },
    { id: 's4', image: 'https://images.unsplash.com/photo-1615906942084-c22f98e09fa9?w=1080', title: 'Camera Bag Vintage', price: '35', status: 'sold', location: seller.location || '', seller: { name: seller.name, avatar: seller.avatar, username: seller.username }, views: 54, likes: 7, comments: 1, datePosted: '3 weeks ago' },
  ] : [];

  const getItems = () => {
    if (seller) return sellerItems.filter((i) => i.status === category);
    if (category === 'saved') return savedItems;
    return ownItems.filter((i) => (category === 'selling' ? i.status === 'active' : i.status === 'sold'));
  };

  const items = getItems().filter((i) => i.title.toLowerCase().includes(query.toLowerCase()));

  const title = seller
    ? `${seller.name}'s ${category === 'active' ? 'Active' : 'Sold'} Items`
    : category === 'selling' ? 'Items for Sale' : category === 'sold' ? 'Sold Items' : 'Saved Items';

  const openItem = (item: PreviewItem) => {
    const data: Item = { id: item.id, image: item.image, title: item.title, price: item.price, status: item.status, location: item.location, seller: item.seller || { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' }, likes: item.likes, comments: item.comments, views: item.views, isLiked: false, brand: item.brand, condition: item.condition, description: item.description, datePosted: item.datePosted };
    router.push({ pathname: '/item-detail', params: { item: encode(data), source: seller ? 'seller' : 'main', own: !seller && category !== 'saved' ? '1' : undefined } });
  };

  const canEdit = !seller && category !== 'sold' && category !== 'active';

  return (
    <View className="flex-1 bg-background">
      <FlatList
        key={viewMode}
        data={items}
        keyExtractor={(i) => i.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        columnWrapperStyle={viewMode === 'grid' ? { gap: 16, paddingHorizontal: 16 } : undefined}
        contentContainerStyle={{ paddingTop: insets.top + 130, paddingBottom: 110, gap: viewMode === 'grid' ? 16 : 12, paddingHorizontal: viewMode === 'list' ? 16 : 0 }}
        ListEmptyComponent={
          <View className="items-center px-6 py-12">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-muted/50"><SearchIcon size={24} color={colors.mutedForeground} /></View>
            <Text className="mb-2 font-semibold text-foreground">No items found</Text>
            <Text className="text-sm text-muted-foreground">{query ? `No items match "${query}"` : `No ${category} items yet`}</Text>
          </View>
        }
        renderItem={({ item }) =>
          viewMode === 'grid' ? (
            <Pressable onPress={() => openItem(item)} className="flex-1 overflow-hidden rounded-2xl border border-border bg-card">
              <View style={{ aspectRatio: 1 }} className="relative">
                <ImageWithFallback uri={item.image} style={{ width: '100%', height: '100%' }} />
                {canEdit && (
                  <Pressable onPress={() => router.push({ pathname: '/edit-item', params: { item: encode(item), category } })} className="absolute left-3 top-3 h-7 w-7 items-center justify-center rounded-md bg-black/60"><Pencil size={12} color="#fff" /></Pressable>
                )}
                <View className="absolute right-3 top-3 rounded-full px-2.5 py-0.5" style={{ backgroundColor: statusStyle(item.status).bg }}>
                  <Text className="text-xs font-medium text-white">{item.status === 'sold' ? 'Sold' : item.status === 'saved' ? 'Saved' : 'Active'}</Text>
                </View>
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12 }}>
                  <Text className="font-semibold text-white" numberOfLines={1}>{item.title}</Text>
                  <Text className="text-sm text-white/90">{item.price} USDC</Text>
                  {item.seller ? <Text className="text-xs text-white/75">by {item.seller.name}</Text> : null}
                </LinearGradient>
              </View>
              <View className="p-4">
                <View className="mb-2 flex-row items-center gap-1"><MapPin size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.location}</Text></View>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3">
                    <View className="flex-row items-center gap-1"><Eye size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.views}</Text></View>
                    <View className="flex-row items-center gap-1"><Heart size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.likes}</Text></View>
                    <View className="flex-row items-center gap-1"><MessageCircle size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.comments}</Text></View>
                  </View>
                  <Text className="text-xs text-muted-foreground">{item.datePosted}</Text>
                </View>
              </View>
            </Pressable>
          ) : (
            <Pressable onPress={() => openItem(item)} className="flex-row overflow-hidden rounded-2xl border border-border bg-card">
              <ImageWithFallback uri={item.image} style={{ width: 96, height: 96 }} />
              <View className="flex-1 p-4">
                <View className="flex-row items-start justify-between">
                  <View className="flex-1">
                    <Text className="font-semibold text-foreground" numberOfLines={1}>{item.title}</Text>
                    <Text className="font-medium text-primary">{item.price} USDC</Text>
                    {item.seller ? <Text className="text-sm text-muted-foreground">by {item.seller.name}</Text> : null}
                    <View className="mt-1 flex-row items-center gap-1"><MapPin size={10} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.location}</Text></View>
                  </View>
                  <View className="items-end gap-2">
                    <View className="rounded-full px-2.5 py-0.5" style={{ backgroundColor: statusStyle(item.status).bg }}><Text className="text-xs text-white">{item.status === 'sold' ? 'Sold' : item.status === 'saved' ? 'Saved' : 'Active'}</Text></View>
                    <View className="flex-row items-center gap-2">
                      <View className="flex-row items-center gap-1"><Eye size={10} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.views}</Text></View>
                      <View className="flex-row items-center gap-1"><Heart size={10} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.likes}</Text></View>
                    </View>
                  </View>
                </View>
              </View>
            </Pressable>
          )
        }
      />

      {/* Header */}
      <GlassView className="absolute left-0 right-0 top-0 border-b border-border/50" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center justify-between px-6 py-4">
          <View className="flex-row items-center gap-4">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
            <View>
              <Text className="text-xl font-bold text-primary">{title}</Text>
              <Text className="text-sm text-muted-foreground">{items.length} items</Text>
            </View>
          </View>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl" onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            {viewMode === 'grid' ? <List size={20} color={colors.foreground} /> : <Grid2x2 size={20} color={colors.foreground} />}
          </Button>
        </View>
        <View className="flex-row items-center gap-3 px-4 pb-3">
          <Input className="flex-1 rounded-2xl bg-muted/30" placeholder="Search items…" value={query} onChangeText={setQuery} leading={<SearchIcon size={18} color={colors.mutedForeground} />} />
          <Select className="w-36 rounded-2xl bg-muted/30" value={sortBy} onValueChange={setSortBy} options={[{ value: 'newest', label: 'Newest' }, { value: 'oldest', label: 'Oldest' }, { value: 'price-low', label: 'Price: Low to High' }, { value: 'price-high', label: 'Price: High to Low' }, { value: 'popular', label: 'Most Popular' }]} />
        </View>
      </GlassView>
    </View>
  );
}
