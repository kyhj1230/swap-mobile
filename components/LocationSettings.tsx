import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { MapPin, Search as SearchIcon, Navigation } from 'lucide-react-native';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { colors } from '../theme/colors';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: string;
  onLocationChange: (location: string) => void;
}

const popular = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ', 'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA'];

export function LocationSettings({ isOpen, onClose, currentLocation, onLocationChange }: Props) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(currentLocation);

  const filtered = popular.filter((l) => l.toLowerCase().includes(query.toLowerCase()));

  return (
    <Dialog open={isOpen} onClose={onClose}>
      <DialogHeader>
        <DialogTitle>
          <View className="flex-row items-center gap-2">
            <MapPin size={20} color={colors.primary} />
            <Text className="text-lg font-semibold text-foreground">Location Settings</Text>
          </View>
        </DialogTitle>
        <DialogDescription>Set your location to find items nearby and filter results by area.</DialogDescription>
      </DialogHeader>

      <View className="gap-4">
        <View className="gap-2">
          <Label>Use Current Location</Label>
          <Button variant="outline" className="justify-start" onPress={() => setSelected('Brooklyn, NY')}>
            <View className="flex-row items-center gap-2">
              <Navigation size={16} color={colors.foreground} />
              <Text className="text-sm font-medium text-foreground">Detect my location</Text>
            </View>
          </Button>
        </View>

        <View className="gap-2">
          <Label>Search Location</Label>
          <Input placeholder="Enter city, state…" value={query} onChangeText={setQuery} leading={<SearchIcon size={16} color={colors.mutedForeground} />} />
        </View>

        <View className="gap-2">
          <Label>Popular Locations</Label>
          <ScrollView style={{ maxHeight: 180 }}>
            {filtered.map((loc) => {
              const active = selected === loc;
              return (
                <Pressable key={loc} onPress={() => setSelected(loc)} className="rounded-md p-2" style={{ backgroundColor: active ? colors.primary : 'transparent' }}>
                  <Text style={{ color: active ? '#fff' : colors.foreground }}>{loc}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View className="rounded-md bg-accent p-3">
          <Text className="text-sm text-muted-foreground">Selected Location</Text>
          <Text className="font-medium text-foreground">{selected}</Text>
        </View>

        <View className="flex-row gap-3">
          <Button variant="outline" className="flex-1" onPress={onClose}>Cancel</Button>
          <Button className="flex-1" onPress={() => { onLocationChange(selected); onClose(); }}>Save Location</Button>
        </View>
      </View>
    </Dialog>
  );
}
