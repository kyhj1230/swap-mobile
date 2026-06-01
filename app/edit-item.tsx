import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Share2, Upload } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { GlassView } from '../components/glass/GlassView';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ShareSheet } from '../components/ShareSheet';
import { toast } from '../components/ui/Toast';
import { decode } from '../lib/types';
import { colors } from '../theme/colors';

const conditionOptions = [
  { value: 'new', label: 'New' }, { value: 'like-new', label: 'Like New' }, { value: 'excellent', label: 'Excellent' },
  { value: 'good', label: 'Good' }, { value: 'fair', label: 'Fair' }, { value: 'poor', label: 'Poor' },
];
const categoryOptions = [
  { value: 'electronics', label: 'Electronics' }, { value: 'fashion', label: 'Fashion' }, { value: 'furniture', label: 'Furniture' },
  { value: 'sports', label: 'Sports & Outdoors' }, { value: 'books', label: 'Books & Media' }, { value: 'toys', label: 'Toys & Games' },
  { value: 'home', label: 'Home & Garden' }, { value: 'automotive', label: 'Automotive' }, { value: 'art', label: 'Art & Collectibles' }, { value: 'other', label: 'Other' },
];

export default function EditItem() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const item = decode<any>(useLocalSearchParams<{ item?: string }>().item) || {};

  const [form, setForm] = useState({
    title: item.title || '', price: item.price || '', location: item.location || '', description: item.description || '',
    condition: item.condition || 'excellent', category: item.category || 'electronics', brand: item.brand || '', image: item.image || '',
  });
  const [hasChanges, setHasChanges] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const set = (k: keyof typeof form, v: string) => { setForm((p) => ({ ...p, [k]: v })); setHasChanges(true); };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View className="flex-1 bg-background">
        <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: 40 }}>
          {/* Image */}
          <View className="relative w-full bg-muted" style={{ aspectRatio: 4 / 3 }}>
            <ImageWithFallback uri={form.image} style={{ width: '100%', height: '100%' }} />
            <View className="absolute bottom-4 right-4">
              <Button variant="secondary" size="sm" className="rounded-2xl bg-black/70" onPress={() => toast('Change photo (mock)')}>
                <View className="flex-row items-center gap-2"><Upload size={16} color="#fff" /><Text className="text-sm font-medium text-white">Change Photo</Text></View>
              </Button>
            </View>
          </View>

          <View className="gap-6 p-6">
            <View className="gap-4">
              <View className="gap-2"><Label>Item Title</Label><Input className="rounded-2xl" value={form.title} onChangeText={(v) => set('title', v)} placeholder="Enter item title" /></View>
              <View className="gap-2"><Label>Price (USDC)</Label><Input className="rounded-2xl" keyboardType="decimal-pad" value={form.price} onChangeText={(v) => set('price', v)} placeholder="0" /></View>
              <View className="gap-2"><Label>Location</Label><Input className="rounded-2xl" value={form.location} onChangeText={(v) => set('location', v)} placeholder="City, State" /></View>
            </View>

            <View className="gap-2">
              <Label>Description</Label>
              <Textarea className="min-h-[120px] rounded-2xl" value={form.description} onChangeText={(v) => set('description', v)} placeholder="Describe your item in detail…" maxLength={500} />
              <Text className="text-xs text-muted-foreground">{form.description.length}/500 characters</Text>
            </View>

            <View className="gap-4">
              <Text className="font-medium text-foreground">Details</Text>
              <View className="flex-row gap-4">
                <View className="flex-1 gap-2"><Label>Condition</Label><Select className="rounded-2xl" value={form.condition} onValueChange={(v) => set('condition', v)} options={conditionOptions} /></View>
                <View className="flex-1 gap-2"><Label>Category</Label><Select className="rounded-2xl" value={form.category} onValueChange={(v) => set('category', v)} options={categoryOptions} /></View>
              </View>
              <View className="gap-2"><Label>Brand (Optional)</Label><Input className="rounded-2xl" value={form.brand} onChangeText={(v) => set('brand', v)} placeholder="Enter brand name" /></View>
            </View>

            {item.datePosted ? (
              <View className="gap-2">
                <Label>Posted</Label>
                <GlassView card className="rounded-2xl border border-border/30 px-4 py-3"><Text className="text-sm text-muted-foreground">{item.datePosted}</Text></GlassView>
              </View>
            ) : null}

            <View className="flex-row gap-3">
              <Button variant="outline" className="flex-1 rounded-2xl" onPress={() => router.back()}>Cancel</Button>
              <Button className="flex-1 rounded-2xl" disabled={!hasChanges} onPress={() => { toast.success('Changes saved'); router.back(); }}>Save Changes</Button>
            </View>
          </View>
        </ScrollView>

        {/* Header */}
        <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
          <View className="flex-row items-center justify-between px-6 py-4">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
            <Text className="text-xl text-foreground">Edit Item</Text>
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl" onPress={() => setShareOpen(true)}><Share2 size={20} color={colors.foreground} /></Button>
          </View>
        </GlassView>

        <ShareSheet isOpen={shareOpen} onClose={() => setShareOpen(false)} item={{ id: item.id, title: form.title, price: form.price, image: form.image, seller: { name: 'You', avatar: '', username: 'you' } }} />
      </View>
    </KeyboardAvoidingView>
  );
}
