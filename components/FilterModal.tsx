import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { X, MapPin, DollarSign, Star, ArrowUpDown } from 'lucide-react-native';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Input } from './ui/Input';
import { Slider } from './ui/Slider';
import { Label } from './ui/Label';
import { Separator } from './ui/Separator';
import { Sheet } from './ui/Sheet';
import { colors } from '../theme/colors';

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  maxDistance: number;
  condition: string;
  sortBy: string;
  location: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
}

const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Toys', 'Automotive', 'Beauty', 'Art', 'Music'];
const conditions = [
  { value: 'any', label: 'Any Condition' }, { value: 'new', label: 'New' }, { value: 'like-new', label: 'Like New' },
  { value: 'excellent', label: 'Excellent' }, { value: 'good', label: 'Good' }, { value: 'fair', label: 'Fair' }, { value: 'for-parts', label: 'For Parts/Not Working' },
];
const sortOptions = [
  { value: 'relevance', label: 'Most Relevant' }, { value: 'price-low', label: 'Price: Low to High' }, { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' }, { value: 'closest', label: 'Closest First' }, { value: 'popular', label: 'Most Popular' },
];

const DEFAULTS: FilterState = { categories: [], priceRange: [0, 1000], maxDistance: 25, condition: 'any', sortBy: 'relevance', location: 'New York, NY' };

export function FilterModal({ isOpen, onClose, filters, onFiltersChange, onApplyFilters, onClearFilters }: Props) {
  const [local, setLocal] = useState<FilterState>(filters);

  const toggleCategory = (c: string) =>
    setLocal((p) => ({ ...p, categories: p.categories.includes(c) ? p.categories.filter((x) => x !== c) : [...p.categories, c] }));

  const activeCount = (() => {
    let n = 0;
    if (local.categories.length) n++;
    if (local.priceRange[0] > 0 || local.priceRange[1] < 1000) n++;
    if (local.maxDistance < 25) n++;
    if (local.condition !== 'any') n++;
    if (local.sortBy !== 'relevance') n++;
    return n;
  })();

  return (
    <Sheet open={isOpen} onClose={onClose} heightFraction={0.9}>
      {/* Header */}
      <View className="flex-row items-center justify-between border-b border-border p-4">
        <View className="flex-row items-center gap-2">
          <Text className="font-semibold text-foreground">Filters</Text>
          {activeCount > 0 && <Badge variant="secondary">{`${activeCount} active`}</Badge>}
        </View>
        <Button variant="ghost" size="icon" onPress={onClose}><X size={18} color={colors.foreground} /></Button>
      </View>

      <ScrollView className="flex-1 p-4" contentContainerStyle={{ gap: 20, paddingBottom: 20 }}>
        {/* Location */}
        <View className="gap-3">
          <View className="flex-row items-center gap-2"><MapPin size={16} color={colors.primary} /><Label className="font-medium">Location</Label></View>
          <Input placeholder="Enter location…" value={local.location} onChangeText={(v) => setLocal((p) => ({ ...p, location: v }))} />
        </View>
        <Separator />

        {/* Categories */}
        <View className="gap-3">
          <Label className="font-medium">Categories</Label>
          <View className="flex-row flex-wrap gap-2">
            {categories.map((c) => (
              <Pressable key={c} onPress={() => toggleCategory(c)}>
                <Badge variant={local.categories.includes(c) ? 'default' : 'secondary'} className="px-3 py-1">{c}</Badge>
              </Pressable>
            ))}
          </View>
        </View>
        <Separator />

        {/* Price */}
        <View className="gap-3">
          <View className="flex-row items-center gap-2"><DollarSign size={16} color={colors.primary} /><Label className="font-medium">Price Range (USDC)</Label></View>
          <Text className="text-xs text-muted-foreground">Min: ${local.priceRange[0]}</Text>
          <Slider value={local.priceRange[0]} min={0} max={1000} step={5} onValueChange={(v) => setLocal((p) => ({ ...p, priceRange: [Math.min(v, p.priceRange[1]), p.priceRange[1]] }))} />
          <Text className="text-xs text-muted-foreground">Max: ${local.priceRange[1]}</Text>
          <Slider value={local.priceRange[1]} min={0} max={1000} step={5} onValueChange={(v) => setLocal((p) => ({ ...p, priceRange: [p.priceRange[0], Math.max(v, p.priceRange[0])] }))} />
        </View>
        <Separator />

        {/* Distance */}
        <View className="gap-3">
          <View className="flex-row items-center gap-2"><MapPin size={16} color={colors.primary} /><Label className="font-medium">Max Distance</Label></View>
          <Slider value={local.maxDistance} min={1} max={50} step={1} onValueChange={(v) => setLocal((p) => ({ ...p, maxDistance: v }))} />
          <View className="flex-row justify-between">
            <Text className="text-sm text-muted-foreground">1 mile</Text>
            <Text className="text-sm font-medium text-foreground">{local.maxDistance} miles</Text>
            <Text className="text-sm text-muted-foreground">50+ miles</Text>
          </View>
        </View>
        <Separator />

        {/* Condition */}
        <View className="gap-3">
          <View className="flex-row items-center gap-2"><Star size={16} color={colors.primary} /><Label className="font-medium">Condition</Label></View>
          <View className="flex-row flex-wrap gap-2">
            {conditions.map((c) => (
              <Pressable key={c.value} onPress={() => setLocal((p) => ({ ...p, condition: c.value }))}>
                <Badge variant={local.condition === c.value ? 'default' : 'secondary'} className="px-3 py-1.5">{c.label}</Badge>
              </Pressable>
            ))}
          </View>
        </View>
        <Separator />

        {/* Sort */}
        <View className="gap-3">
          <View className="flex-row items-center gap-2"><ArrowUpDown size={16} color={colors.primary} /><Label className="font-medium">Sort By</Label></View>
          {sortOptions.map((o) => {
            const active = local.sortBy === o.value;
            return (
              <Pressable key={o.value} onPress={() => setLocal((p) => ({ ...p, sortBy: o.value }))} className="flex-row items-center gap-2 py-1">
                <View className="h-5 w-5 items-center justify-center rounded-full border-2" style={{ borderColor: active ? colors.primary : colors.switchBackground }}>
                  {active && <View className="h-2.5 w-2.5 rounded-full bg-primary" />}
                </View>
                <Text className="text-sm text-foreground">{o.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer */}
      <View className="border-t border-border bg-background p-4">
        <View className="flex-row gap-3">
          <Button variant="outline" className="flex-1" onPress={() => { setLocal(DEFAULTS); onClearFilters(); }}>Clear All</Button>
          <Button className="flex-1" onPress={() => { onFiltersChange(local); onApplyFilters(); onClose(); }}>Apply Filters</Button>
        </View>
      </View>
    </Sheet>
  );
}
