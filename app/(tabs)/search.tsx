import { useState } from 'react';
import { View, Text, Pressable, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search as SearchIcon, Filter, MapPin, Eye, Heart, MessageCircle } from 'lucide-react-native';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Tabs } from '../../components/ui/Tabs';
import { FilterModal, FilterState } from '../../components/FilterModal';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { GlassView } from '../../components/glass/GlassView';
import { encode, type Item, type Seller } from '../../lib/types';
import { colors } from '../../theme/colors';

interface Result {
  id: string; image: string; title: string; price: string; seller: string; location: string;
  category: string; brand: string; condition: string; postedDate: string; distance: number;
  views: number; likes: number; comments: number;
}

const results: Result[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', seller: 'Sarah Chen', location: 'Brooklyn, NY', category: 'Electronics', brand: 'Canon', condition: 'good', postedDate: '2024-01-15', distance: 5.2, views: 142, likes: 24, comments: 8 },
  { id: '2', image: 'https://images.unsplash.com/photo-1625622176700-e55445383b85?w=1080', title: 'Designer Sneakers', price: '89', seller: 'Mike Johnson', location: 'Manhattan, NY', category: 'Fashion', brand: 'Nike', condition: 'like-new', postedDate: '2024-01-20', distance: 3.1, views: 238, likes: 42, comments: 15 },
  { id: '3', image: 'https://images.unsplash.com/photo-1709346739762-e8ecacc96e0a?w=1080', title: 'Modern Accent Chair', price: '180', seller: 'Emma Wilson', location: 'Queens, NY', category: 'Home & Garden', brand: 'IKEA', condition: 'good', postedDate: '2024-01-18', distance: 8.7, views: 89, likes: 18, comments: 5 },
  { id: '4', image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=1080', title: 'Wireless Headphones', price: '45', seller: 'Alex Kim', location: 'Brooklyn, NY', category: 'Electronics', brand: 'Sony', condition: 'good', postedDate: '2024-01-22', distance: 4.8, views: 156, likes: 31, comments: 12 },
  { id: '5', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1080', title: 'Classic Literature Set', price: '25', seller: 'Maria Santos', location: 'Manhattan, NY', category: 'Books', brand: 'Penguin Classics', condition: 'fair', postedDate: '2024-01-17', distance: 2.3, views: 73, likes: 15, comments: 6 },
  { id: '6', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1080', title: 'Basketball', price: '15', seller: 'Jordan Lee', location: 'Queens, NY', category: 'Sports', brand: 'Spalding', condition: 'good', postedDate: '2024-01-19', distance: 12.1, views: 92, likes: 8, comments: 3 },
];

const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Toys', 'Automotive'];
type SortOption = 'newest' | 'price-low' | 'price-high' | 'distance';
const conditionTint = (c: string) =>
  c === 'new' || c === 'like-new' ? { bg: '#dcfce7', fg: '#15803d' } : c === 'excellent' || c === 'good' ? { bg: '#dbeafe', fg: '#1d4ed8' } : { bg: '#fef3c7', fg: '#b45309' };
const fmt = (c: string) => c.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export default function Search() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ categories: [], priceRange: [0, 1000], maxDistance: 25, condition: 'any', sortBy: 'relevance', location: 'New York, NY' });
  const [activeCount, setActiveCount] = useState(0);

  const apply = () => {
    let f = results;
    if (query) f = f.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()) || i.seller.toLowerCase().includes(query.toLowerCase()));
    const cats = [...new Set([...(category ? [category] : []), ...filters.categories])];
    if (cats.length) f = f.filter((i) => cats.includes(i.category));
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) f = f.filter((i) => { const p = parseInt(i.price); return p >= filters.priceRange[0] && p <= filters.priceRange[1]; });
    if (filters.maxDistance < 25) f = f.filter((i) => i.distance <= filters.maxDistance);
    if (filters.condition !== 'any') f = f.filter((i) => i.condition === filters.condition);
    const s = [...f];
    if (sortBy === 'price-low') s.sort((a, b) => parseInt(a.price) - parseInt(b.price));
    else if (sortBy === 'price-high') s.sort((a, b) => parseInt(b.price) - parseInt(a.price));
    else if (sortBy === 'newest') s.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    else if (sortBy === 'distance') s.sort((a, b) => a.distance - b.distance);
    return s;
  };

  const filtered = apply();

  const openItem = (item: Result) => {
    const data: Item = { id: item.id, image: item.image, title: item.title, price: item.price, location: item.location, seller: { name: item.seller, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: item.seller.toLowerCase().replace(' ', '_') }, likes: item.likes, comments: item.comments, views: item.views, isLiked: false, brand: item.brand, condition: item.condition };
    router.push({ pathname: '/item-detail', params: { item: encode(data), source: 'main' } });
  };

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={query ? filtered : []}
        keyExtractor={(i) => i.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingTop: insets.top + 140, paddingBottom: 110, gap: 12 }}
        ListHeaderComponent={
          query ? <Text className="px-4 pb-2 text-sm text-muted-foreground">{filtered.length} results for "{query}"</Text> : null
        }
        ListEmptyComponent={
          <View className="items-center px-6 py-12">
            <SearchIcon size={48} color={colors.mutedForeground} />
            <Text className="mt-4 text-muted-foreground">{query ? 'No results found' : 'Search for items or users'}</Text>
          </View>
        }
        renderItem={({ item }) => {
          const tint = conditionTint(item.condition);
          return (
            <Pressable onPress={() => openItem(item)} className="flex-1">
              <GlassView card className="overflow-hidden rounded-lg border border-border/30">
                <View style={{ aspectRatio: 1 }}>
                  <ImageWithFallback uri={item.image} style={{ width: '100%', height: '100%' }} />
                </View>
                <View className="p-3">
                  <Text className="text-sm font-medium text-foreground" numberOfLines={1}>{item.title}</Text>
                  <Text className="mb-1 text-sm font-semibold text-primary">{item.price} USDC</Text>
                  <View className="mb-2 flex-row flex-wrap gap-1">
                    <View className="rounded-full bg-secondary px-1.5 py-0.5"><Text className="text-xs text-secondary-foreground">{item.brand}</Text></View>
                    <View className="rounded-full px-1.5 py-0.5" style={{ backgroundColor: tint.bg }}><Text className="text-xs" style={{ color: tint.fg }}>{fmt(item.condition)}</Text></View>
                  </View>
                  <Text className="text-xs text-muted-foreground">by {item.seller}</Text>
                  <View className="mt-1 flex-row items-center gap-1">
                    <MapPin size={10} color={colors.mutedForeground} />
                    <Text className="text-xs text-muted-foreground">{item.location}</Text>
                  </View>
                  <View className="mt-2 flex-row items-center gap-2">
                    <View className="flex-row items-center gap-1"><Eye size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.views}</Text></View>
                    <View className="flex-row items-center gap-1"><Heart size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.likes}</Text></View>
                    <View className="flex-row items-center gap-1"><MessageCircle size={12} color={colors.mutedForeground} /><Text className="text-xs text-muted-foreground">{item.comments}</Text></View>
                  </View>
                </View>
              </GlassView>
            </Pressable>
          );
        }}
      />

      {/* Sticky header */}
      <GlassView className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
        <View className="px-4 py-3">
          <Text className="mb-4 font-logo text-xl text-primary">Search</Text>
          <View className="flex-row gap-3">
            <Input className="h-12 flex-1 rounded-2xl bg-muted/50" placeholder="Search items or users…" value={query} onChangeText={setQuery} leading={<SearchIcon size={20} color={colors.mutedForeground} />} />
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-0 bg-muted/50" onPress={() => setFilterOpen(true)}>
              <Filter size={18} color={colors.foreground} />
              {activeCount > 0 && (
                <View className="absolute -right-1 -top-1 h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Text className="text-xs font-bold text-primary-foreground">{activeCount}</Text>
                </View>
              )}
            </Button>
          </View>
        </View>
        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 12, gap: 12 }}>
          <Pressable onPress={() => setCategory(null)}><Badge variant={category === null ? 'default' : 'secondary'} className="px-4 py-2">All</Badge></Pressable>
          {categories.map((c) => (
            <Pressable key={c} onPress={() => setCategory(c)}><Badge variant={category === c ? 'default' : 'secondary'} className="px-4 py-2">{c}</Badge></Pressable>
          ))}
        </ScrollView>
        {query && filtered.length > 0 && (
          <View className="border-t border-border/30 px-4 py-3">
            <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)} items={[{ value: 'newest', label: 'Newest' }, { value: 'price-low', label: 'Price ↑' }, { value: 'price-high', label: 'Price ↓' }, { value: 'distance', label: 'Distance' }]} />
          </View>
        )}
      </GlassView>

      <FilterModal isOpen={filterOpen} onClose={() => setFilterOpen(false)} filters={filters} onFiltersChange={setFilters} onApplyFilters={() => {
        let n = 0; if (filters.categories.length) n++; if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) n++; if (filters.maxDistance < 25) n++; if (filters.condition !== 'any') n++; if (filters.sortBy !== 'relevance') n++; setActiveCount(n);
      }} onClearFilters={() => setActiveCount(0)} />
    </View>
  );
}
