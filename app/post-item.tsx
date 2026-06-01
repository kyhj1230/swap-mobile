import { useState } from 'react';
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Camera, Video, Plus, MapPin } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Label } from '../components/ui/Label';
import { Select } from '../components/ui/Select';
import { GlassView } from '../components/glass/GlassView';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LocationPicker } from '../components/LocationPicker';
import { toast } from '../components/ui/Toast';
import { colors } from '../theme/colors';

type PostingType = 'feed' | 'swipe';

// Sample media used to mock the upload (no native image picker per "faithful mock" decision).
const SAMPLE_IMAGE = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1080';

const categoryOptions = [
  { value: 'electronics', label: 'Electronics' }, { value: 'fashion', label: 'Fashion & Accessories' }, { value: 'home', label: 'Home & Garden' },
  { value: 'sports', label: 'Sports & Outdoors' }, { value: 'books', label: 'Books & Media' }, { value: 'toys', label: 'Toys & Games' },
  { value: 'automotive', label: 'Automotive' }, { value: 'other', label: 'Other' },
];
const conditionOptions = [
  { value: 'new', label: 'New' }, { value: 'like-new', label: 'Like New' }, { value: 'excellent', label: 'Excellent' },
  { value: 'good', label: 'Good' }, { value: 'fair', label: 'Fair' }, { value: 'for-parts', label: 'For Parts/Not Working' },
];

export default function PostItem() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [type, setType] = useState<PostingType>('feed');
  const [form, setForm] = useState({ title: '', caption: '', description: '', price: '', category: '', brand: '', condition: '', location: '', hashtags: '' });
  const [preview, setPreview] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View className="flex-1 bg-background">
        <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: 40 }}>
          {/* Posting type selector */}
          <View className="p-4 pb-0">
            <GlassView card className="flex-row rounded-2xl p-1.5">
              {(['feed', 'swipe'] as const).map((t) => {
                const active = type === t;
                const Icon = t === 'feed' ? Camera : Video;
                return (
                  <Pressable key={t} onPress={() => setType(t)} className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl py-2.5 ${active ? 'bg-primary' : ''}`}>
                    <Icon size={16} color={active ? '#fff' : colors.mutedForeground} />
                    <Text className="text-sm font-medium" style={{ color: active ? '#fff' : colors.mutedForeground }}>{t === 'feed' ? 'Feed Posting' : 'Swipe Posting'}</Text>
                  </Pressable>
                );
              })}
            </GlassView>
          </View>

          <View className="gap-6 p-4">
            {/* Media */}
            <View className="gap-2">
              <Label>{type === 'feed' ? 'Item Photo' : 'Product Video'}</Label>
              <Pressable
                onPress={() => { setPreview(SAMPLE_IMAGE); toast('Sample media attached'); }}
                className="items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-border"
                style={{ aspectRatio: type === 'feed' ? 1 : 9 / 16, alignSelf: type === 'feed' ? 'stretch' : 'center', width: type === 'swipe' ? 220 : undefined }}
              >
                {preview ? (
                  <ImageWithFallback uri={preview} style={{ width: '100%', height: '100%' }} />
                ) : (
                  <View className="items-center">
                    <Plus size={48} color={colors.mutedForeground} />
                    <Text className="mt-2 text-muted-foreground">Tap to add {type === 'feed' ? 'photo' : 'video'}</Text>
                  </View>
                )}
              </Pressable>
            </View>

            {type === 'feed' ? (
              <View className="gap-2"><Label>Title</Label><Input placeholder="What are you selling?" value={form.title} onChangeText={(v) => set('title', v)} /></View>
            ) : (
              <View className="gap-2"><Label>Caption</Label><Textarea placeholder="Write a catchy caption for your video…" value={form.caption} onChangeText={(v) => set('caption', v)} /></View>
            )}

            {type === 'feed' && (
              <View className="gap-2"><Label>Price (USDC)</Label><Input placeholder="0.00" keyboardType="decimal-pad" value={form.price} onChangeText={(v) => set('price', v)} /></View>
            )}

            <View className="gap-2"><Label>Hashtags</Label><Input placeholder="#fashion #vintage #trending" value={form.hashtags} onChangeText={(v) => set('hashtags', v)} autoCapitalize="none" /></View>

            {/* Location */}
            <View className="gap-2">
              <Label>Location <Text className="text-muted-foreground">(Optional)</Text></Label>
              <Button variant="outline" className="h-14" onPress={() => setPickerOpen(true)}>
                <View className="flex-row items-center gap-2"><MapPin size={20} color={colors.foreground} /><Text className="text-sm font-medium text-foreground">{form.location ? 'Change Location' : 'Select Location'}</Text></View>
              </Button>
              {form.location ? (
                <View className="flex-row items-start gap-3 rounded-lg border border-border bg-muted/50 p-3">
                  <View className="rounded-full bg-primary/10 p-1.5"><MapPin size={14} color={colors.primary} /></View>
                  <View className="flex-1">
                    <Text className="text-sm font-medium text-foreground">{form.location}</Text>
                    <Text className="text-xs text-muted-foreground">Selected location</Text>
                  </View>
                  <Pressable onPress={() => set('location', '')} hitSlop={8}><Text className="text-muted-foreground">×</Text></Pressable>
                </View>
              ) : null}
            </View>

            {type === 'feed' && (
              <>
                <View className="gap-2"><Label>Category</Label><Select value={form.category} onValueChange={(v) => set('category', v)} options={categoryOptions} placeholder="Select a category" /></View>
                <View className="gap-2"><Label>Brand</Label><Input placeholder="e.g. Canon, Nike, Apple…" value={form.brand} onChangeText={(v) => set('brand', v)} /></View>
                <View className="gap-2"><Label>Condition</Label><Select value={form.condition} onValueChange={(v) => set('condition', v)} options={conditionOptions} placeholder="Select item condition" /></View>
                <View className="gap-2"><Label>Description</Label><Textarea placeholder="Describe your item…" value={form.description} onChangeText={(v) => set('description', v)} className="min-h-[100px]" /></View>
              </>
            )}

            <Button size="lg" onPress={() => { toast.success(type === 'feed' ? 'Item posted!' : 'Video posted!'); router.back(); }}>
              {type === 'feed' ? 'Post Item' : 'Post Video'}
            </Button>
          </View>
        </ScrollView>

        {/* Header */}
        <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/20" style={{ paddingTop: insets.top }}>
          <View className="flex-row items-center justify-between px-4 py-3">
            <Button variant="ghost" size="icon" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
            <Text className="font-semibold text-foreground">Create Post</Text>
            <View className="w-8" />
          </View>
        </GlassView>

        <LocationPicker isOpen={pickerOpen} onClose={() => setPickerOpen(false)} onLocationSelect={(loc) => set('location', loc)} initialLocation={form.location} />
      </View>
    </KeyboardAvoidingView>
  );
}
