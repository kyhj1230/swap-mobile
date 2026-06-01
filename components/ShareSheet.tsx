import { useState } from 'react';
import { View, Text, Pressable, ScrollView, Clipboard, Linking, Share as RNShare } from 'react-native';
// lucide v1 dropped brand glyphs (Instagram/Twitter/Facebook); use generic stand-ins.
import { Camera as Instagram, MessageCircle as WhatsApp, Bird as Twitter, AtSign as Facebook, Send, Copy, CircleCheckBig } from 'lucide-react-native';
import { Sheet, SheetHeader, SheetTitle, SheetDescription } from './ui/Sheet';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Avatar } from './ui/Avatar';
import { colors } from '../theme/colors';

interface ShareItem {
  id: string;
  title: string;
  price: string;
  image: string;
  seller?: { name: string; avatar: string; username: string };
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  item: ShareItem;
  onSendDirectly?: (userId: string) => void;
}

const mockUsers = [
  { id: 'alex_style', name: 'Alex Thompson', username: 'alex_style', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: 'sarah_vintage', name: 'Sarah Chen', username: 'sarah_vintage', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150' },
  { id: 'sneaker_mike', name: 'Mike Rodriguez', username: 'sneaker_mike', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
  { id: 'vintage_elena', name: 'Elena Kovač', username: 'vintage_elena', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
  { id: 'jordan_style', name: 'Jordan Kim', username: 'jordan_style', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
];

export function ShareSheet({ isOpen, onClose, item, onSendDirectly }: Props) {
  const [showSend, setShowSend] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://swap.app/item/${item.id}`;
  const shareText = `Check out this item on Swap: ${item.title} for ${item.price} USDC`;

  const reset = () => { setShowSend(false); setQuery(''); setCopied(false); onClose(); };

  const copyLink = () => {
    Clipboard.setString(shareUrl);
    setCopied(true);
    setTimeout(() => { setCopied(false); reset(); }, 1500);
  };

  const social = (platform: 'instagram' | 'whatsapp' | 'twitter' | 'facebook') => {
    const urls: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    };
    if (platform === 'instagram') RNShare.share({ message: `${shareText} ${shareUrl}` });
    else Linking.openURL(urls[platform]);
    setTimeout(reset, 300);
  };

  const filtered = mockUsers.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.username.toLowerCase().includes(query.toLowerCase()));

  return (
    <Sheet open={isOpen} onClose={reset} heightFraction={0.85}>
      <SheetHeader>
        <SheetTitle className="text-center">{showSend ? 'Send to' : 'Share'}</SheetTitle>
        <SheetDescription className="text-center">{showSend ? 'Choose someone to send this item to' : `Share "${item.title}" with others`}</SheetDescription>
      </SheetHeader>

      {!showSend ? (
        <View className="gap-3 px-6 py-6">
          <Button variant="outline" className="h-14 justify-start rounded-2xl" onPress={copyLink} disabled={copied}>
            <View className="flex-row items-center gap-4">
              {copied ? <CircleCheckBig size={20} color="#22c55e" /> : (
                <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10"><Copy size={20} color={colors.primary} /></View>
              )}
              <View>
                <Text className="font-medium text-foreground">{copied ? 'Link copied!' : 'Copy Link'}</Text>
                <Text className="text-xs text-muted-foreground">{copied ? 'Link copied to clipboard' : 'Share via clipboard'}</Text>
              </View>
            </View>
          </Button>

          <View className="flex-row justify-around py-2">
            {[
              { p: 'instagram' as const, Icon: Instagram, bg: '#e1306c', label: 'Instagram' },
              { p: 'whatsapp' as const, Icon: WhatsApp, bg: '#22c55e', label: 'WhatsApp' },
              { p: 'twitter' as const, Icon: Twitter, bg: '#0ea5e9', label: 'Twitter' },
              { p: 'facebook' as const, Icon: Facebook, bg: '#2563eb', label: 'Facebook' },
            ].map(({ p, Icon, bg, label }) => (
              <Pressable key={p} onPress={() => social(p)} className="items-center gap-2">
                <View className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: bg }}><Icon size={24} color="#fff" /></View>
                <Text className="text-xs font-medium text-foreground">{label}</Text>
              </Pressable>
            ))}
          </View>

          <Button variant="outline" className="h-14 justify-start rounded-2xl" onPress={() => setShowSend(true)}>
            <View className="flex-row items-center gap-4">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-blue-500/10"><Send size={20} color="#3b82f6" /></View>
              <View>
                <Text className="font-medium text-foreground">Send Directly</Text>
                <Text className="text-xs text-muted-foreground">Send to someone in the app</Text>
              </View>
            </View>
          </Button>
        </View>
      ) : (
        <View className="flex-1">
          <View className="border-b border-border/50 px-6 py-4">
            <Input placeholder="Search users…" value={query} onChangeText={setQuery} className="rounded-full" />
          </View>
          <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingVertical: 16, gap: 8 }}>
            {filtered.map((u) => (
              <Pressable key={u.id} onPress={() => { onSendDirectly?.(u.id); reset(); }} className="flex-row items-center gap-3 rounded-2xl p-3 active:bg-accent">
                <Avatar uri={u.avatar} fallback={u.name} size={48} />
                <View className="flex-1">
                  <Text className="font-medium text-foreground">{u.name}</Text>
                  <Text className="text-sm text-muted-foreground">@{u.username}</Text>
                </View>
                <Send size={20} color={colors.primary} />
              </Pressable>
            ))}
            {filtered.length === 0 && <Text className="py-12 text-center text-muted-foreground">No users found</Text>}
          </ScrollView>
          <View className="border-t border-border/50 px-6 py-4">
            <Button variant="outline" className="h-11 rounded-full" onPress={() => setShowSend(false)}>Back</Button>
          </View>
        </View>
      )}
    </Sheet>
  );
}
