import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Separator } from '../../components/ui/Separator';
import { toast } from '../../components/ui/Toast';
import { useAuth } from '../../providers/AuthProvider';
import { colors } from '../../theme/colors';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = () => {
    setEmailError('');
    setPasswordError('');
    let hasError = false;

    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!email.includes('@')) {
      setEmailError('Invalid email format');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password too short');
      hasError = true;
    }
    if (hasError) return;

    setIsLoading(true);
    setTimeout(async () => {
      if (Math.random() < 0.2) {
        setIsLoading(false);
        toast.error('Invalid credentials');
        return;
      }
      setIsLoading(false);
      toast.success('Welcome back!');
      await login();
    }, 1500);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: 56, paddingHorizontal: 24, paddingBottom: 32 }}>
        <View className="mx-auto w-full max-w-sm">
          {/* Logo */}
          <View className="mb-8 items-center">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-xl bg-primary">
              <Text className="text-3xl font-bold text-primary-foreground">S</Text>
            </View>
            <Text className="mb-2 text-2xl font-bold text-foreground">Welcome back</Text>
            <Text className="text-muted-foreground">Sign in to your account</Text>
          </View>

          {/* Form */}
          <View className="gap-6">
            <View className="gap-2">
              <Label>Email</Label>
              <Input
                placeholder="Enter your email"
                value={email}
                onChangeText={(v) => { setEmail(v); setEmailError(''); }}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!isLoading}
                className={emailError ? 'border border-[#ef4444]' : ''}
              />
              {!!emailError && <Text className="text-xs text-[#ef4444]">{emailError}</Text>}
            </View>

            <View className="gap-2">
              <Label>Password</Label>
              <Input
                placeholder="Enter your password"
                value={password}
                onChangeText={(v) => { setPassword(v); setPasswordError(''); }}
                secureTextEntry={!showPassword}
                editable={!isLoading}
                className={passwordError ? 'border border-[#ef4444]' : ''}
                trailing={
                  <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
                    {showPassword ? <EyeOff size={16} color={colors.mutedForeground} /> : <Eye size={16} color={colors.mutedForeground} />}
                  </Pressable>
                }
              />
              {!!passwordError && <Text className="text-xs text-[#ef4444]">{passwordError}</Text>}
            </View>

            <Pressable onPress={() => router.push('/(auth)/forgot-password')} className="self-end">
              <Text className="text-sm font-medium text-primary">Forgot password?</Text>
            </Pressable>

            <Button onPress={handleLogin} loading={isLoading}>
              {isLoading ? 'Signing in…' : 'Sign In'}
            </Button>

            {/* Divider */}
            <View className="flex-row items-center gap-3">
              <Separator className="flex-1" />
              <Text className="text-xs text-muted-foreground">Or continue with</Text>
              <Separator className="flex-1" />
            </View>

            <View className="flex-row gap-3">
              <Button variant="outline" className="h-12 flex-1 rounded-2xl bg-input-background" onPress={() => toast('Google login coming soon')}>
                Google
              </Button>
              <Button variant="outline" className="h-12 flex-1 rounded-2xl bg-input-background" onPress={() => toast('Apple login coming soon')}>
                Apple
              </Button>
            </View>

            <View className="flex-row justify-center">
              <Text className="text-muted-foreground">Don't have an account? </Text>
              <Pressable onPress={() => router.push('/(auth)/signup')}>
                <Text className="font-semibold text-primary">Sign up</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
