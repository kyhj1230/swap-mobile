import { useState } from 'react';
import { View, Text, Pressable, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Heart, Send, MapPin } from 'lucide-react-native';
import { Avatar } from './ui/Avatar';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Sheet, SheetHeader, SheetTitle } from './ui/Sheet';
import { ImageWithFallback } from './ImageWithFallback';
import { colors } from '../theme/colors';

interface Comment {
  id: string;
  user: { name: string; username: string; avatar: string };
  text: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
}

interface Post {
  id: string;
  image: string;
  title: string;
  price: string;
  location: string;
  seller: { name: string; avatar: string; username: string };
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  post: Post | null;
  onLocationClick?: (location: string, title: string, sellerName: string, sellerAvatar: string) => void;
}

const mockComments: Comment[] = [
  { id: '1', user: { name: 'Alex Rivera', username: 'alex_tech', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }, text: 'Is this still available? Looking for something exactly like this!', timestamp: '2m ago', likes: 3, isLiked: false },
  { id: '2', user: { name: 'Emma Wilson', username: 'emma_home', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' }, text: 'Great condition! Does it come with the original case?', timestamp: '5m ago', likes: 1, isLiked: true },
  { id: '3', user: { name: 'Mike Johnson', username: 'mike_kicks', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }, text: 'Beautiful piece! My dad had one just like this. Brings back memories 📸', timestamp: '12m ago', likes: 8, isLiked: false },
  { id: '4', user: { name: 'David Park', username: 'dave_plants', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }, text: 'Would you consider $100? I can pick up today', timestamp: '1h ago', likes: 0, isLiked: false },
];

export function CommentsModal({ isOpen, onClose, post, onLocationClick }: Props) {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');

  const likeComment = (id: string) =>
    setComments(comments.map((c) => (c.id === id ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 } : c)));

  const addComment = () => {
    if (!newComment.trim()) return;
    setComments([
      { id: Date.now().toString(), user: { name: 'You', username: 'your_username', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150' }, text: newComment, timestamp: 'now', likes: 0, isLiked: false },
      ...comments,
    ]);
    setNewComment('');
  };

  if (!post) return null;

  return (
    <Sheet open={isOpen} onClose={onClose} heightFraction={0.9}>
      <SheetHeader>
        <SheetTitle className="text-center">Comments</SheetTitle>
      </SheetHeader>

      {/* Post preview */}
      <View className="border-b border-border/30 px-4 py-3">
        <View className="flex-row items-start gap-3">
          <ImageWithFallback uri={post.image} className="rounded-lg" style={{ width: 48, height: 48 }} />
          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <Avatar uri={post.seller.avatar} fallback={post.seller.name} size={24} />
              <Text className="text-sm font-medium text-foreground">{post.seller.username}</Text>
            </View>
            <Text className="mt-1 text-sm text-foreground">{post.title}</Text>
            <View className="mt-1 flex-row items-center justify-between">
              <Text className="text-sm font-semibold text-primary">{post.price} USDC</Text>
              <Pressable onPress={() => onLocationClick?.(post.location, post.title, post.seller.name, post.seller.avatar)} className="flex-row items-center gap-1">
                <MapPin size={10} color={colors.mutedForeground} />
                <Text className="text-xs text-muted-foreground">{post.location}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingVertical: 16, gap: 16 }}>
          {comments.map((c) => (
            <View key={c.id} className="flex-row items-start gap-3">
              <Avatar uri={c.user.avatar} fallback={c.user.name} size={32} />
              <View className="flex-1">
                <View className="rounded-2xl bg-muted/60 px-3 py-2">
                  <View className="mb-1 flex-row items-center gap-2">
                    <Text className="text-sm font-medium text-foreground">{c.user.username}</Text>
                    <Text className="text-xs text-muted-foreground">{c.timestamp}</Text>
                  </View>
                  <Text className="text-sm text-foreground">{c.text}</Text>
                </View>
                <View className="ml-3 mt-2 flex-row items-center gap-4">
                  <Pressable onPress={() => likeComment(c.id)} className="flex-row items-center gap-1">
                    <Heart size={12} color={c.isLiked ? '#ef4444' : colors.mutedForeground} fill={c.isLiked ? '#ef4444' : 'transparent'} />
                    {c.likes > 0 && <Text className="text-xs" style={{ color: c.isLiked ? '#ef4444' : colors.mutedForeground }}>{c.likes}</Text>}
                  </Pressable>
                  <Text className="text-xs text-muted-foreground">Reply</Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input */}
        <View className="flex-row items-center gap-3 border-t border-border/30 p-4">
          <Avatar uri="https://images.unsplash.com/photo-1494790108755-2616b612c27e?w=150" fallback="YOU" size={32} />
          <Input
            placeholder="Add a comment…"
            value={newComment}
            onChangeText={setNewComment}
            onSubmitEditing={addComment}
            className="flex-1 rounded-full"
          />
          <Button size="icon" className="h-10 w-10 rounded-full" disabled={!newComment.trim()} onPress={addComment}>
            <Send size={14} color={colors.primaryForeground} />
          </Button>
        </View>
      </KeyboardAvoidingView>
    </Sheet>
  );
}
