import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Settings as SettingsIcon, Grid2x2, Clock, Bookmark, MapPin } from 'lucide-react-native';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { GlassView } from '../../components/glass/GlassView';
import { ProfileItemCard, ProfileItem } from '../../components/ProfileItemCard';
import { mockUserItems, mockSavedItems } from '../../lib/mockItems';
import { encode, type Item } from '../../lib/types';
import { colors } from '../../theme/colors';

const TABS = [
  { value: 'selling', icon: Grid2x2, label: 'Selling' },
  { value: 'sold', icon: Clock, label: 'Sold' },
  { value: 'saved', icon: Bookmark, label: 'Saved' },
] as const;

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'selling' | 'sold' | 'saved'>('selling');

  const activeItems = mockUserItems.filter((i) => i.status === 'active');
  const soldItems = mockUserItems.filter((i) => i.status === 'sold');
  const list = activeTab === 'selling' ? activeItems : activeTab === 'sold' ? soldItems : mockSavedItems;

  const openItem = (item: ProfileItem) => {
    const data: Item = {
      id: item.id, image: item.image, title: item.title, price: item.price, location: item.location,
      seller: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150', username: 'sarahc_photo' },
      likes: item.likes, comments: item.comments, views: item.views, isLiked: false, brand: item.brand, condition: item.condition, description: item.description,
    };
    router.push({ pathname: '/item-detail', params: { item: encode(data), source: 'main', own: '1' } });
  };

  const editItem = (item: ProfileItem) => {
    if (activeTab === 'selling' || activeTab === 'saved') {
      router.push({ pathname: '/edit-item', params: { item: encode(item), category: activeTab } });
    }
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 64, paddingBottom: 110 }}>
        {/* Profile info */}
        <View className="border-b border-border/30 p-4">
          <View className="flex-row items-start gap-4">
            <Avatar uri="https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150" fallback="SC" size={80} />
            <View className="flex-1">
              <Text className="text-xl font-semibold text-foreground">Sarah Chen</Text>
              <Text className="text-muted-foreground">@sarahc_photo</Text>
              <View className="mt-1 flex-row items-center gap-1">
                <MapPin size={12} color={colors.mutedForeground} />
                <Text className="text-sm text-muted-foreground">Brooklyn, NY</Text>
              </View>
              <Text className="mt-2 text-sm text-foreground">Photography enthusiast selling vintage cameras and accessories. All items tested and guaranteed to work perfectly!</Text>
            </View>
          </View>

          <View className="mt-4 flex-row justify-around border-t border-border/30 py-3">
            {[['24', 'Items Sold'], ['4.9', 'Rating'], ['156', 'Followers']].map(([n, l]) => (
              <View key={l} className="items-center">
                <Text className="text-lg font-semibold text-primary">{n}</Text>
                <Text className="text-sm text-muted-foreground">{l}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <GlassView card className="mx-4 my-4 rounded-xl border border-border/30 p-1">
          <View className="flex-row gap-1">
            {TABS.map(({ value, icon: Icon, label }) => {
              const active = activeTab === value;
              return (
                <Pressable key={value} onPress={() => setActiveTab(value)} className={`flex-1 flex-row items-center justify-center gap-2 rounded-lg py-2.5 ${active ? 'bg-background' : ''}`}>
                  <Icon size={16} color={active ? colors.foreground : colors.mutedForeground} />
                  <Text className="text-sm font-medium" style={{ color: active ? colors.foreground : colors.mutedForeground }}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
        </GlassView>

        {/* Grid */}
        <View className="px-4">
          {list.length === 0 ? (
            <View className="items-center py-8"><Text className="text-muted-foreground">No {activeTab} items</Text></View>
          ) : (
            <View className="flex-row flex-wrap gap-3">
              {list.map((item) => (
                <View key={item.id} style={{ width: '48%' }}>
                  <ProfileItemCard item={item} showEditButton={activeTab !== 'sold'} onEdit={editItem} onPress={openItem} />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Header */}
      <GlassView className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center justify-between px-6 py-4">
          <Text className="font-logo text-2xl text-primary">Profile</Text>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl" onPress={() => router.push('/settings')}>
            <SettingsIcon size={20} color={colors.foreground} strokeWidth={1.5} />
          </Button>
        </View>
      </GlassView>
    </View>
  );
}
