import { useState } from 'react';
import { View, Text, Pressable, Clipboard } from 'react-native';
import { MapPin as MapPinIcon, Navigation, Copy, Bookmark, Share as ShareIcon } from 'lucide-react-native';
import { Button } from './ui/Button';
import { Sheet } from './ui/Sheet';
import { Avatar } from './ui/Avatar';
import { toast } from './ui/Toast';
import { colors } from '../theme/colors';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  location: string;
  itemTitle?: string;
  sellerName?: string;
  sellerAvatar?: string;
}

const pins = [
  { id: '1', x: 45, y: 35, type: 'product', isActive: true },
  { id: '2', x: 20, y: 30, type: 'landmark', label: 'Gallery' },
  { id: '3', x: 60, y: 20, type: 'transport' },
  { id: '4', x: 25, y: 70, type: 'landmark', label: 'Fourth Plinth' },
  { id: '5', x: 75, y: 30, type: 'transport' },
  { id: '7', x: 85, y: 65, type: 'landmark', label: 'Restaurant' },
] as const;

const buildings = [
  { left: '15%', top: '25%', width: '12%', height: '8%' },
  { left: '55%', top: '15%', width: '10%', height: '6%' },
  { left: '30%', top: '65%', width: '14%', height: '10%' },
  { left: '70%', top: '55%', width: '8%', height: '12%' },
  { left: '10%', top: '50%', width: '9%', height: '7%' },
  { left: '45%', top: '40%', width: '11%', height: '9%' },
] as const;

/** RN port of MapModal — stylized mock map (per plan: faithful mock, no real maps SDK). */
export function MapModal({ isOpen, onClose, location, itemTitle, sellerName, sellerAvatar }: Props) {
  const [isSaved, setIsSaved] = useState(false);

  const pinColor = (type: string, active?: boolean) =>
    type === 'product' ? (active ? colors.primary : 'rgba(37,99,235,0.8)') : type === 'transport' ? '#3b82f6' : '#22c55e';

  return (
    <Sheet open={isOpen} onClose={onClose} heightFraction={0.9}>
      {/* Header */}
      <View className="flex-row items-center gap-3 border-b border-border px-4 py-3">
        <View className="rounded-full bg-primary/10 p-2">
          <MapPinIcon size={20} color={colors.primary} />
        </View>
        <View>
          <Text className="font-semibold text-foreground">{location}</Text>
          {itemTitle ? <Text className="text-sm text-muted-foreground">{itemTitle}</Text> : null}
        </View>
      </View>

      {/* Map area */}
      <View className="flex-1 bg-[#f3f4f6]">
        {/* roads */}
        <View className="absolute bg-gray-300/60" style={{ left: '0%', top: '45%', width: '100%', height: 3 }} />
        <View className="absolute bg-gray-300/60" style={{ left: '35%', top: '0%', width: 3, height: '100%' }} />
        <View className="absolute bg-gray-300/60" style={{ left: '65%', top: '0%', width: 3, height: '100%' }} />
        {/* buildings */}
        {buildings.map((b, i) => (
          <View key={i} className="absolute rounded border border-gray-200 bg-white" style={b as any} />
        ))}
        {/* pins */}
        {pins.map((p) => (
          <View key={p.id} className="absolute items-center" style={{ left: `${p.x}%`, top: `${p.y}%`, marginLeft: -16, marginTop: -16 }}>
            <View
              className="h-8 w-8 items-center justify-center rounded-full border-2 border-white"
              style={{ backgroundColor: pinColor(p.type, (p as any).isActive), transform: [{ scale: (p as any).isActive ? 1.1 : 1 }] }}
            >
              {p.type === 'product' ? (
                <MapPinIcon size={16} color="#fff" />
              ) : (
                <View className="h-3 w-3 bg-white" style={{ borderRadius: p.type === 'transport' ? 6 : 2 }} />
              )}
            </View>
            {'label' in p && p.label ? (
              <View className="mt-1 rounded-md border border-gray-200 bg-white px-2 py-1">
                <Text className="text-xs text-gray-700">{p.label}</Text>
              </View>
            ) : null}
          </View>
        ))}
        {/* nav control */}
        <View className="absolute right-4 top-4">
          <Button variant="secondary" size="icon" className="h-10 w-10 bg-white">
            <Navigation size={16} color={colors.foreground} />
          </Button>
        </View>
      </View>

      {/* Bottom actions */}
      <View className="border-t border-border bg-white p-4">
        {sellerName ? (
          <View className="mb-4 flex-row items-center gap-3">
            <Avatar uri={sellerAvatar} fallback={sellerName} size={32} />
            <View>
              <Text className="text-sm font-medium text-foreground">{sellerName}</Text>
              <Text className="text-xs text-muted-foreground">Seller location</Text>
            </View>
          </View>
        ) : null}
        <View className="flex-row items-center gap-3">
          <Button variant={isSaved ? 'default' : 'outline'} className="flex-1" onPress={() => { setIsSaved(!isSaved); toast.success(isSaved ? 'Location removed from saved' : 'Location saved!'); }}>
            <View className="flex-row items-center gap-2">
              <Bookmark size={16} color={isSaved ? '#fff' : colors.foreground} fill={isSaved ? '#fff' : 'transparent'} />
              <Text className="text-sm font-medium" style={{ color: isSaved ? '#fff' : colors.foreground }}>{isSaved ? 'Saved' : 'Save'}</Text>
            </View>
          </Button>
          <Button variant="outline" className="flex-1" onPress={() => { Clipboard.setString(location); toast.success('Location copied to clipboard!'); }}>
            <View className="flex-row items-center gap-2">
              <Copy size={16} color={colors.foreground} />
              <Text className="text-sm font-medium text-foreground">Copy</Text>
            </View>
          </Button>
          <Button variant="outline" size="icon" className="h-10 w-10" onPress={() => toast('Share coming soon')}>
            <ShareIcon size={16} color={colors.foreground} />
          </Button>
        </View>
      </View>
    </Sheet>
  );
}
