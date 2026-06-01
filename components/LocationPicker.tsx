import { useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, Navigation, Search as SearchIcon, X, Target, Check } from 'lucide-react-native';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';
import { toast } from './ui/Toast';
import { colors } from '../theme/colors';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLocationSelect: (location: string, coordinates?: { lat: number; lng: number }) => void;
  initialLocation?: string;
}

const searchResults = [
  { id: '1', name: 'Central Park, New York', address: '1 E 59th St, New York, NY 10022' },
  { id: '2', name: 'Times Square, New York', address: 'Times Square, New York, NY 10036' },
  { id: '3', name: 'Brooklyn Bridge, New York', address: 'Brooklyn Bridge, New York, NY 10038' },
  { id: '4', name: 'High Line Park, New York', address: 'High Line, New York, NY 10011' },
];

const buildings = [
  { left: '15%', top: '25%', width: '12%', height: '8%' }, { left: '55%', top: '15%', width: '10%', height: '6%' },
  { left: '30%', top: '65%', width: '14%', height: '10%' }, { left: '70%', top: '55%', width: '8%', height: '12%' },
] as const;

export function LocationPicker({ isOpen, onClose, onLocationSelect, initialLocation }: Props) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [pin, setPin] = useState<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState(initialLocation || '');
  const [detecting, setDetecting] = useState(false);
  const [mapSize, setMapSize] = useState({ w: 1, h: 1 });

  const filtered = searchResults.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()) || r.address.toLowerCase().includes(query.toLowerCase()));

  const detect = () => {
    setDetecting(true);
    setTimeout(() => { setDetecting(false); setSelected('Brooklyn, NY (40.6782°N, 73.9442°W)'); setPin({ x: 50, y: 50 }); toast.success('Current location detected!'); }, 1200);
  };

  const confirm = () => { if (selected) { onLocationSelect(selected, pin ? { lat: 40.7128, lng: -74.006 } : undefined); onClose(); } };

  return (
    <Modal visible={isOpen} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
        {/* Header */}
        <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
          <Button variant="ghost" size="icon" onPress={onClose}><X size={20} color={colors.foreground} /></Button>
          <Text className="font-semibold text-foreground">Select Location</Text>
          <Button variant="ghost" size="icon" disabled={!selected} onPress={confirm}><Check size={20} color={selected ? colors.primary : colors.mutedForeground} /></Button>
        </View>

        {/* Search */}
        <View className="border-b border-border p-4">
          <Input placeholder="Search for a place…" value={query} onChangeText={setQuery} leading={<SearchIcon size={16} color={colors.mutedForeground} />} />
        </View>

        <View className="px-4 pb-4 pt-4">
          <Button variant="outline" onPress={detect} disabled={detecting}>
            <View className="flex-row items-center gap-2"><Target size={16} color={colors.foreground} /><Text className="text-sm font-medium text-foreground">{detecting ? 'Detecting Location…' : 'Use Current Location'}</Text></View>
          </Button>
        </View>

        {query.length > 0 && (
          <View className="px-4 pb-4">
            <Card className="p-2">
              <ScrollView style={{ maxHeight: 192 }}>
                {filtered.map((r) => (
                  <Pressable key={r.id} onPress={() => { setSelected(r.name); setQuery(''); setPin({ x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 }); }} className="rounded-lg p-3 active:bg-muted">
                    <View className="flex-row items-start gap-3">
                      <MapPin size={16} color={colors.mutedForeground} />
                      <View className="flex-1">
                        <Text className="font-medium text-foreground" numberOfLines={1}>{r.name}</Text>
                        <Text className="text-sm text-muted-foreground" numberOfLines={1}>{r.address}</Text>
                      </View>
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            </Card>
          </View>
        )}

        {/* Map (tap to place pin) */}
        <Pressable
          className="flex-1 bg-[#f3f4f6]"
          onLayout={(e) => setMapSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
          onPress={(e) => {
            const x = Math.max(5, Math.min(95, (e.nativeEvent.locationX / mapSize.w) * 100));
            const y = Math.max(5, Math.min(95, (e.nativeEvent.locationY / mapSize.h) * 100));
            setPin({ x, y });
            setSelected(`New York, NY (${(40.7 + (y / 100) * 0.1).toFixed(2)}°N, ${(-74.0 + (x / 100) * 0.1).toFixed(2)}°W)`);
          }}
        >
          <View className="absolute bg-gray-300/60" style={{ left: '0%', top: '45%', width: '100%', height: 3 }} />
          <View className="absolute bg-gray-300/60" style={{ left: '35%', top: '0%', width: 3, height: '100%' }} />
          <View className="absolute bg-gray-300/60" style={{ left: '65%', top: '0%', width: 3, height: '100%' }} />
          {buildings.map((b, i) => <View key={i} className="absolute rounded border border-gray-200 bg-white" style={b as any} />)}

          {pin ? (
            <View className="absolute items-center" style={{ left: `${pin.x}%`, top: `${pin.y}%`, marginLeft: -20, marginTop: -20 }}>
              <View className="h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary"><MapPin size={20} color="#fff" /></View>
            </View>
          ) : (
            <View className="flex-1 items-center justify-center">
              <View className="items-center rounded-lg border border-gray-200 bg-white/90 px-6 py-4">
                <MapPin size={32} color={colors.primary} />
                <Text className="mt-2 font-medium text-foreground">Tap on the map</Text>
                <Text className="text-sm text-muted-foreground">to select your location</Text>
              </View>
            </View>
          )}

          <View className="absolute right-4 top-4">
            <Button variant="secondary" size="icon" className="h-10 w-10 bg-white"><Navigation size={16} color={colors.foreground} /></Button>
          </View>
        </Pressable>

        {selected ? (
          <View className="border-t border-border bg-muted/30 p-4" style={{ paddingBottom: (insets.bottom || 8) + 8 }}>
            <View className="flex-row items-center gap-3">
              <View className="rounded-full bg-primary/10 p-2"><MapPin size={16} color={colors.primary} /></View>
              <View className="flex-1">
                <Text className="font-medium text-foreground" numberOfLines={1}>{selected}</Text>
                <Text className="text-sm text-muted-foreground">Selected location</Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </Modal>
  );
}
