import { useState, useEffect } from 'react';
import { View, Text, Pressable, FlatList, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MessageCircle, Search as SearchIcon, MapPin, ArrowLeft, Send } from 'lucide-react-native';
import { Avatar } from '../../components/ui/Avatar';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { GlassView } from '../../components/glass/GlassView';
import { toast } from '../../components/ui/Toast';
import { colors } from '../../theme/colors';

interface Message { id: string; senderId: string; text: string; timestamp: string; isOwn: boolean }
interface Chat {
  id: string; user: { name: string; avatar: string; username: string };
  lastMessage: string; timestamp: string; unread: number;
  item: { title: string; image: string; location: string };
  messages: Message[];
}

const initialChats: Chat[] = [
  { id: '1', user: { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', username: 'mike_kicks' }, lastMessage: 'Is the camera still available?', timestamp: '2m ago', unread: 2, item: { title: 'Vintage Film Camera', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', location: 'Brooklyn, NY' }, messages: [
    { id: 'm1', senderId: 'mike_kicks', text: 'Hi! I saw your vintage camera listing. Is it still available?', timestamp: '10:30 AM', isOwn: false },
    { id: 'm2', senderId: 'you', text: "Yes it is! It's in great condition, barely used.", timestamp: '10:45 AM', isOwn: true },
    { id: 'm3', senderId: 'mike_kicks', text: "Perfect! Can I see more photos? And what's your best price?", timestamp: '10:47 AM', isOwn: false },
    { id: 'm4', senderId: 'mike_kicks', text: 'Is the camera still available?', timestamp: '11:20 AM', isOwn: false },
  ] },
  { id: '2', user: { name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', username: 'emma_home' }, lastMessage: "Perfect! I'll take it. Can we meet tomorrow?", timestamp: '1h ago', unread: 0, item: { title: 'Modern Accent Chair', image: 'https://images.unsplash.com/photo-1709346739762-e8ecacc96e0a?w=1080', location: 'Queens, NY' }, messages: [
    { id: 'm5', senderId: 'emma_home', text: 'Hi! Is this chair still available?', timestamp: 'Yesterday', isOwn: false },
    { id: 'm6', senderId: 'you', text: "Yes! It's in excellent condition.", timestamp: 'Yesterday', isOwn: true },
    { id: 'm7', senderId: 'emma_home', text: "Perfect! I'll take it. Can we meet tomorrow?", timestamp: '2h ago', isOwn: false },
  ] },
  { id: '3', user: { name: 'David Park', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', username: 'dave_plants' }, lastMessage: 'Thanks for the quick delivery!', timestamp: '2h ago', unread: 0, item: { title: 'Succulent Collection', image: 'https://images.unsplash.com/photo-1580284795727-88d181ff019d?w=1080', location: 'Bronx, NY' }, messages: [{ id: 'm8', senderId: 'dave_plants', text: 'Thanks for the quick delivery!', timestamp: '2h ago', isOwn: false }] },
  { id: '4', user: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', username: 'alex_tech' }, lastMessage: 'Could you send more photos of the phone?', timestamp: '1d ago', unread: 0, item: { title: 'iPhone 14 Pro', image: 'https://images.unsplash.com/photo-1676173646307-d050e097d181?w=1080', location: 'Staten Island, NY' }, messages: [{ id: 'm9', senderId: 'alex_tech', text: 'Could you send more photos of the phone?', timestamp: '1d ago', isOwn: false }] },
];

export default function Messages() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { seller } = useLocalSearchParams<{ seller?: string }>();
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!seller) return;
    setChats((prev) => {
      const existing = prev.find((c) => c.user.username === seller);
      if (existing) { setSelectedId(existing.id); return prev; }
      const created: Chat = {
        id: `new_${Date.now()}`,
        user: { name: seller.charAt(0).toUpperCase() + seller.slice(1).replace('_', ' '), avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', username: seller },
        lastMessage: '', timestamp: 'now', unread: 0,
        item: { title: 'Product Inquiry', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150', location: 'New York, NY' },
        messages: [],
      };
      setSelectedId(created.id);
      return [created, ...prev];
    });
  }, [seller]);

  const selected = chats.find((c) => c.id === selectedId) || null;
  const filtered = chats.filter((c) => c.user.name.toLowerCase().includes(query.toLowerCase()) || c.item.title.toLowerCase().includes(query.toLowerCase()));

  const send = () => {
    if (!newMessage.trim() || !selected) return;
    const msg: Message = { id: `m_${Date.now()}`, senderId: 'you', text: newMessage.trim(), timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isOwn: true };
    setChats((prev) => prev.map((c) => (c.id === selected.id ? { ...c, messages: [...c.messages, msg], lastMessage: msg.text, timestamp: 'now' } : c)));
    setNewMessage('');
    toast.success('Message sent!');
  };

  // Chat view
  if (selected) {
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View className="flex-1 bg-background">
          <GlassView className="border-b border-border/30" style={{ paddingTop: insets.top }}>
            <View className="flex-row items-center px-4 py-3">
              <Button variant="ghost" size="icon" className="mr-3" onPress={() => setSelectedId(null)}>
                <ArrowLeft size={20} color={colors.foreground} />
              </Button>
              <Avatar uri={selected.user.avatar} fallback={selected.user.name} size={40} />
              <View className="ml-3">
                <Text className="text-sm font-medium text-foreground">{selected.user.name}</Text>
                <Text className="text-xs text-muted-foreground">@{selected.user.username}</Text>
              </View>
            </View>
          </GlassView>

          <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingVertical: 16, gap: 16 }}>
            {selected.messages.map((m) => (
              <View key={m.id} className={m.isOwn ? 'items-end' : 'items-start'}>
                <View className={`max-w-[80%] rounded-2xl px-4 py-2 ${m.isOwn ? 'bg-primary' : 'bg-muted'}`}>
                  <Text className="text-sm" style={{ color: m.isOwn ? '#fff' : colors.foreground }}>{m.text}</Text>
                  <Text className="mt-1 text-xs" style={{ color: m.isOwn ? 'rgba(255,255,255,0.7)' : colors.mutedForeground }}>{m.timestamp}</Text>
                </View>
              </View>
            ))}
          </ScrollView>

          <View className="flex-row items-center gap-2 border-t border-border/30 p-4" style={{ paddingBottom: (insets.bottom || 8) + 8 }}>
            <Input className="flex-1" placeholder="Type a message…" value={newMessage} onChangeText={setNewMessage} onSubmitEditing={send} />
            <Button size="icon" className="h-11 w-11" disabled={!newMessage.trim()} onPress={send}>
              <Send size={18} color={colors.primaryForeground} />
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    );
  }

  // List view
  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ paddingTop: insets.top + 110, paddingBottom: 110 }}
        ListEmptyComponent={
          <View className="items-center py-12">
            <MessageCircle size={48} color={colors.mutedForeground} />
            <Text className="mt-4 text-muted-foreground">No conversations found</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View className="h-px bg-border/30" />}
        renderItem={({ item: chat }) => (
          <Pressable onPress={() => { setChats((p) => p.map((c) => (c.id === chat.id ? { ...c, unread: 0 } : c))); setSelectedId(chat.id); }} className="flex-row items-center gap-3 p-4 active:bg-accent/40">
            <View>
              <Avatar uri={chat.user.avatar} fallback={chat.user.name} size={48} />
              {chat.unread > 0 && (
                <View className="absolute -right-1 -top-1 h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Text className="text-xs text-primary-foreground">{chat.unread}</Text>
                </View>
              )}
            </View>
            <View className="flex-1">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium text-foreground">{chat.user.name}</Text>
                <Text className="text-xs text-muted-foreground">{chat.timestamp}</Text>
              </View>
              <Text className="mt-1 text-sm text-muted-foreground" numberOfLines={1}>{chat.lastMessage}</Text>
              <View className="mt-1 flex-row items-center justify-between">
                <Text className="text-xs text-muted-foreground/75">About: {chat.item.title}</Text>
                <View className="flex-row items-center gap-1">
                  <MapPin size={10} color={colors.mutedForeground} />
                  <Text className="text-xs text-muted-foreground/75">{chat.item.location}</Text>
                </View>
              </View>
            </View>
            <ImageWithFallback uri={chat.item.image} className="rounded-md" style={{ width: 40, height: 40 }} />
          </Pressable>
        )}
      />

      <GlassView className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
        <View className="px-4 py-3">
          <Text className="mb-3 font-logo text-xl text-primary">Messages</Text>
          <Input placeholder="Search conversations…" value={query} onChangeText={setQuery} leading={<SearchIcon size={16} color={colors.mutedForeground} />} />
        </View>
      </GlassView>
    </View>
  );
}
