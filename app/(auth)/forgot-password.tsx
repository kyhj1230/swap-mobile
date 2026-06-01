import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Mail, CircleCheck } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { toast } from '../../components/ui/Toast';
import { colors } from '../../theme/colors';

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleSend = () => {
    if (!email) { toast.error('Please enter your email address'); return; }
    if (!email.includes('@')) { toast.error('Please enter a valid email address'); return; }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsEmailSent(true);
      toast.success('Password reset email sent!');
    }, 1500);
  };

  const Header = (
    <View className="flex-row items-center px-4 pt-12">
      <Button variant="ghost" size="icon" onPress={() => router.back()}>
        <ArrowLeft size={20} color={colors.foreground} />
      </Button>
    </View>
  );

  if (isEmailSent) {
    return (
      <View className="flex-1 bg-background">
        {Header}
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-full max-w-sm items-center">
            <View className="mb-6 h-20 w-20 items-center justify-center rounded-full bg-[#dcfce7]">
              <CircleCheck size={40} color="#16a34a" />
            </View>
            <Text className="mb-4 text-2xl font-bold text-foreground">Email sent!</Text>
            <Text className="mb-2 text-center text-muted-foreground">We've sent a password reset link to:</Text>
            <Text className="mb-8 font-semibold text-foreground">{email}</Text>
            <Text className="mb-4 text-center text-sm text-muted-foreground">
              Check your email and follow the instructions to reset your password. The link will expire in 24 hours.
            </Text>
            <View className="w-full gap-4">
              <Button onPress={() => router.replace('/(auth)/login')}>Back to Sign In</Button>
              <Button variant="outline" onPress={() => { setIsEmailSent(false); setEmail(''); }}>Resend Email</Button>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View className="flex-1 bg-background">
        {Header}
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingBottom: 32 }}>
          <View className="mx-auto w-full max-w-sm">
            <View className="mb-8 items-center">
              <View className="mb-4 h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <Mail size={24} color={colors.primary} />
              </View>
              <Text className="mb-2 text-2xl font-bold text-foreground">Forgot password?</Text>
              <Text className="text-center text-muted-foreground">No worries, we'll send you reset instructions.</Text>
            </View>

            <View className="gap-6">
              <View className="gap-2">
                <Label>Email</Label>
                <Input placeholder="Enter your email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" editable={!isLoading} />
              </View>
              <Button onPress={handleSend} loading={isLoading}>{isLoading ? 'Sending…' : 'Send Reset Email'}</Button>
              <Pressable onPress={() => router.replace('/(auth)/login')} className="items-center">
                <Text className="text-sm font-medium text-primary">← Back to sign in</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
