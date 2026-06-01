import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, MessageCircle, MapPin, Share as ShareIcon, Wallet, CreditCard, Star, ShieldCheck, DollarSign } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/Dialog';
import { GlassView } from '../components/glass/GlassView';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MapModal } from '../components/MapModal';
import { ShareSheet } from '../components/ShareSheet';
import { MakeOfferModal } from '../components/MakeOfferModal';
import { toast } from '../components/ui/Toast';
import { decode, encode, type Item, type Seller } from '../lib/types';
import { colors } from '../theme/colors';

export default function ItemDetail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ item?: string; own?: string }>();
  const item = decode<Item>(params.item);
  const isOwnItem = params.own === '1';

  const [isLiked, setIsLiked] = useState(item?.isLiked ?? false);
  const [likes, setLikes] = useState(item?.likes ?? 0);
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);

  if (!item) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-muted-foreground">Item not found</Text>
      </View>
    );
  }

  const fmt = (c?: string) => (c ? c.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Excellent');

  const openSeller = () => {
    if (!item.seller) return;
    const seller: Seller = { name: item.seller.name, username: item.seller.username, avatar: item.seller.avatar, location: item.location, bio: 'Photography enthusiast selling vintage cameras and accessories. All items tested and guaranteed to work perfectly!', rating: 4.9, totalSales: 24, followers: 156, joinedDate: 'March 2023', isVerified: true };
    router.push({ pathname: '/seller-profile', params: { seller: encode(seller) } });
  };

  const messageSeller = () => item.seller && router.push({ pathname: '/(tabs)/messages', params: { seller: item.seller.username } });

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: 120 }}>
        {/* Image */}
        <View className="relative">
          <ImageWithFallback uri={item.image} style={{ width: '100%', height: 320 }} />
          <Pressable onPress={() => { setIsLiked(!isLiked); setLikes(isLiked ? likes - 1 : likes + 1); }} className="absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full bg-white/90">
            <Heart size={16} color={isLiked ? '#ef4444' : colors.mutedForeground} fill={isLiked ? '#ef4444' : 'transparent'} />
          </Pressable>
        </View>

        <View className="gap-4 p-4">
          <View>
            <Text className="mb-2 text-2xl font-semibold text-foreground">{item.title}</Text>
            <View className="mb-3 flex-row flex-wrap items-center gap-2">
              <Badge variant="secondary"><View className="flex-row items-center"><DollarSign size={12} color={colors.secondaryForeground} /><Text className="text-xs font-medium text-secondary-foreground">{item.price} USDC</Text></View></Badge>
              <Badge variant="outline">{fmt(item.condition)}</Badge>
              <Pressable onPress={() => setMapOpen(true)}>
                <Badge variant="outline"><View className="flex-row items-center"><MapPin size={12} color={colors.foreground} /><Text className="text-xs font-medium text-foreground"> {item.location}</Text></View></Badge>
              </Pressable>
            </View>
            <View className="flex-row items-center gap-4">
              <View className="flex-row items-center gap-1"><Heart size={14} color={colors.mutedForeground} /><Text className="text-sm text-muted-foreground">{likes}</Text></View>
              <View className="flex-row items-center gap-1"><MessageCircle size={14} color={colors.mutedForeground} /><Text className="text-sm text-muted-foreground">{item.comments}</Text></View>
            </View>
          </View>

          {/* Seller */}
          {item.seller && (
            <GlassView card className="rounded-2xl border border-border/30 p-4">
              <View className="flex-row items-center gap-3">
                <Pressable onPress={openSeller} className="flex-1 flex-row items-center gap-3">
                  <Avatar uri={item.seller.avatar} fallback={item.seller.name} size={48} />
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="font-medium text-foreground">{item.seller.name}</Text>
                      <ShieldCheck size={16} color={colors.primary} />
                    </View>
                    <Text className="text-sm text-muted-foreground">@{item.seller.username}</Text>
                    <View className="mt-1 flex-row items-center gap-1">
                      <Star size={12} color="#facc15" fill="#facc15" />
                      <Text className="text-sm text-muted-foreground">4.9 • 24 sales</Text>
                    </View>
                  </View>
                </Pressable>
                <Button variant="outline" size="sm" className="rounded-full" onPress={openSeller}>View Profile</Button>
              </View>
            </GlassView>
          )}

          {/* Description */}
          <View>
            <Text className="mb-2 font-medium text-foreground">Description</Text>
            <Text className="text-sm leading-relaxed text-muted-foreground">
              {item.description || 'Beautiful vintage item in excellent condition. This classic piece has been well-maintained and tested to ensure all functions work perfectly. Includes original accessories. Perfect for enthusiasts and collectors alike.'}
            </Text>
          </View>

          {/* Details */}
          <View>
            <Text className="mb-3 font-medium text-foreground">Details</Text>
            <View className="flex-row flex-wrap">
              {[['Condition', fmt(item.condition)], ['Category', 'Electronics'], ['Brand', item.brand || 'Canon'], ['Posted', item.datePosted || '2 days ago']].map(([label, value]) => (
                <View key={label} className="w-1/2 py-1.5">
                  <Text className="text-sm text-muted-foreground">{label}</Text>
                  <Text className="mt-0.5 text-sm font-medium text-foreground">{value}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Header */}
      <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/20" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center justify-between px-4 py-3">
          <Button variant="ghost" size="icon" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
          <Text className="font-semibold text-foreground">Item Details</Text>
          <Button variant="ghost" size="icon" onPress={() => setShareOpen(true)}><ShareIcon size={18} color={colors.foreground} /></Button>
        </View>
      </GlassView>

      {/* Sticky bottom action bar */}
      {!isOwnItem && item.status !== 'sold' && (
        <GlassView glow className="absolute bottom-0 left-0 right-0 border-t border-border/20 p-4" style={{ paddingBottom: (insets.bottom || 8) + 8 }}>
          <View className="flex-row gap-2">
            <Button variant="outline" className="flex-1 rounded-full" onPress={messageSeller}>
              <View className="flex-row items-center gap-1"><MessageCircle size={16} color={colors.foreground} /><Text className="text-sm font-semibold text-foreground">Chat</Text></View>
            </Button>
            <Button variant="outline" className="flex-1 rounded-full" onPress={() => setOfferOpen(true)}>
              <View className="flex-row items-center gap-1"><DollarSign size={16} color={colors.foreground} /><Text className="text-sm font-semibold text-foreground">Offer</Text></View>
            </Button>
            <Button className="flex-1 rounded-full" onPress={() => setPurchaseOpen(true)}>
              <View className="flex-row items-center gap-1"><Wallet size={16} color="#fff" /><Text className="text-sm font-semibold text-primary-foreground">Buy</Text></View>
            </Button>
          </View>
        </GlassView>
      )}

      {/* Purchase modal */}
      <Dialog open={purchaseOpen} onClose={() => setPurchaseOpen(false)} className="rounded-3xl">
        <DialogHeader>
          <DialogTitle>Confirm Purchase</DialogTitle>
          <DialogDescription>Review the details below and confirm your purchase using a stablecoin wallet.</DialogDescription>
        </DialogHeader>
        <View className="gap-4">
          <View className="flex-row items-start gap-3">
            <ImageWithFallback uri={item.image} className="rounded-lg" style={{ width: 64, height: 64 }} />
            <View className="flex-1">
              <Text className="font-medium text-foreground">{item.title}</Text>
              <Text className="text-sm text-muted-foreground">by {item.seller?.name || 'Unknown Seller'}</Text>
              <Text className="text-lg font-semibold text-primary">{item.price} USDC</Text>
              <View className="mt-1 flex-row items-center gap-1"><MapPin size={12} color={colors.mutedForeground} /><Text className="text-sm text-muted-foreground">{item.location}</Text></View>
            </View>
          </View>
          <Text className="text-sm text-muted-foreground">Choose payment method:</Text>
          <Button variant="outline" className="justify-start rounded-full">
            <View className="flex-row items-center gap-3"><CreditCard size={16} color={colors.foreground} /><Text className="text-sm font-medium text-foreground">Coinbase Wallet</Text></View>
          </Button>
          <View className="flex-row gap-3">
            <Button variant="outline" className="flex-1 rounded-full" onPress={() => setPurchaseOpen(false)}>Cancel</Button>
            <Button className="flex-1 rounded-full" onPress={() => { setPurchaseOpen(false); toast.success('Purchase confirmed!'); }}>Buy Now</Button>
          </View>
        </View>
      </Dialog>

      <MapModal isOpen={mapOpen} onClose={() => setMapOpen(false)} location={item.location} itemTitle={item.title} sellerName={item.seller?.name} sellerAvatar={item.seller?.avatar} />
      <ShareSheet isOpen={shareOpen} onClose={() => setShareOpen(false)} item={{ id: item.id, title: item.title, price: item.price, image: item.image, seller: item.seller }} onSendDirectly={(userId) => router.push({ pathname: '/(tabs)/messages', params: { seller: userId } })} />
      <MakeOfferModal isOpen={offerOpen} onClose={() => setOfferOpen(false)} itemTitle={item.title} askingPrice={item.price} onSubmitOffer={() => {}} />
    </View>
  );
}
