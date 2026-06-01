import { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Wallet, MapPin } from 'lucide-react-native';
import { FeedPost } from '../../components/FeedPost';
import { CommentsModal } from '../../components/CommentsModal';
import { MapModal } from '../../components/MapModal';
import { LocationSettings } from '../../components/LocationSettings';
import { WalletConnection } from '../../components/WalletConnection';
import { FilterModal, FilterState } from '../../components/FilterModal';
import { GlassView } from '../../components/glass/GlassView';
import { encode, type Item, type Seller } from '../../lib/types';
import { colors } from '../../theme/colors';

const mockPosts: Item[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', location: 'Brooklyn, NY', brand: 'Canon', condition: 'excellent', seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' }, likes: 24, comments: 8, views: 142, isLiked: false },
  { id: '2', image: 'https://images.unsplash.com/photo-1625622176700-e55445383b85?w=1080', title: 'Designer Sneakers', price: '89', location: 'Manhattan, NY', brand: 'Nike', condition: 'like-new', seller: { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', username: 'mike_kicks' }, likes: 42, comments: 15, views: 238, isLiked: true },
  { id: '3', image: 'https://images.unsplash.com/photo-1709346739762-e8ecacc96e0a?w=1080', title: 'Modern Accent Chair', price: '180', location: 'Queens, NY', brand: 'IKEA', condition: 'good', seller: { name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', username: 'emma_home' }, likes: 18, comments: 5, views: 89, isLiked: false },
  { id: '4', image: 'https://images.unsplash.com/photo-1580284795727-88d181ff019d?w=1080', title: 'Succulent Collection', price: '35', location: 'Bronx, NY', brand: 'Local Nursery', condition: 'new', seller: { name: 'David Park', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', username: 'dave_plants' }, likes: 31, comments: 12, views: 167, isLiked: false },
  { id: '5', image: 'https://images.unsplash.com/photo-1676173646307-d050e097d181?w=1080', title: 'iPhone 14 Pro', price: '650', location: 'Staten Island, NY', brand: 'Apple', condition: 'excellent', seller: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', username: 'alex_tech' }, likes: 67, comments: 23, views: 312, isLiked: true },
];

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState(mockPosts);
  const [commentsPost, setCommentsPost] = useState<Item | null>(null);
  const [mapData, setMapData] = useState<{ location: string; title?: string; sellerName?: string; sellerAvatar?: string } | null>(null);
  const [currentLocation, setCurrentLocation] = useState('New York, NY');
  const [locationOpen, setLocationOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ categories: [], priceRange: [0, 1000], maxDistance: 25, condition: 'any', sortBy: 'relevance', location: 'New York, NY' });

  const like = (id: string) =>
    setPosts(posts.map((p) => (p.id === id ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p)));

  const openSeller = (post: Item) => {
    const seller: Seller = {
      name: post.seller.name, username: post.seller.username, avatar: post.seller.avatar, location: post.location,
      bio: 'Photography enthusiast selling vintage cameras and accessories. All items tested and guaranteed to work perfectly!',
      rating: 4.9, totalSales: 24, followers: 156, joinedDate: 'March 2023', isVerified: true,
    };
    router.push({ pathname: '/seller-profile', params: { seller: encode(seller) } });
  };

  const openItem = (post: Item) => router.push({ pathname: '/item-detail', params: { item: encode(post), source: 'main' } });

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={posts}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ paddingTop: insets.top + 64, paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FeedPost
            {...item}
            onLike={like}
            onComment={(id) => { const p = posts.find((x) => x.id === id); if (p) setCommentsPost(p); }}
            onPurchase={(id) => { const p = posts.find((x) => x.id === id); if (p) openItem(p); }}
            onLocationClick={(id) => { const p = posts.find((x) => x.id === id); if (p) setMapData({ location: p.location, title: p.title, sellerName: p.seller.name, sellerAvatar: p.seller.avatar }); }}
            onSellerClick={(id) => { const p = posts.find((x) => x.id === id); if (p) openSeller(p); }}
          />
        )}
      />

      {/* Sticky header */}
      <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/20" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center justify-between px-6 py-4">
          <Text className="font-logo text-2xl text-primary">Swap</Text>
          <View className="flex-row items-center gap-2">
            <Pressable onPress={() => setLocationOpen(true)} className="rounded-xl p-2.5 active:bg-primary/8">
              <MapPin size={20} color={colors.mutedForeground} strokeWidth={1.5} />
            </Pressable>
            <Pressable onPress={() => setWalletOpen(true)} className="rounded-xl p-2.5 active:bg-primary/8">
              <Wallet size={20} color={colors.mutedForeground} strokeWidth={1.5} />
            </Pressable>
          </View>
        </View>
      </GlassView>

      <CommentsModal isOpen={!!commentsPost} onClose={() => setCommentsPost(null)} post={commentsPost} onLocationClick={(location, title, sellerName, sellerAvatar) => { setCommentsPost(null); setMapData({ location, title, sellerName, sellerAvatar }); }} />
      <MapModal isOpen={!!mapData} onClose={() => setMapData(null)} location={mapData?.location || ''} itemTitle={mapData?.title} sellerName={mapData?.sellerName} sellerAvatar={mapData?.sellerAvatar} />
      <LocationSettings isOpen={locationOpen} onClose={() => setLocationOpen(false)} currentLocation={currentLocation} onLocationChange={setCurrentLocation} />
      <WalletConnection isOpen={walletOpen} onClose={() => setWalletOpen(false)} />
      <FilterModal isOpen={filterOpen} onClose={() => setFilterOpen(false)} filters={filters} onFiltersChange={setFilters} onApplyFilters={() => {}} onClearFilters={() => {}} />
    </View>
  );
}
