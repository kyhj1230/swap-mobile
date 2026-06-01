import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Eye, EyeOff, ArrowLeft, Check } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Separator } from '../../components/ui/Separator';
import { toast } from '../../components/ui/Toast';
import { useAuth } from '../../providers/AuthProvider';
import { colors } from '../../theme/colors';

type Field = 'username' | 'email' | 'password' | 'confirmPassword';

export default function SignUp() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (field: Field, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: '' }));
    if (field === 'email' && value && !value.includes('@')) setErrors((p) => ({ ...p, email: 'Invalid email format' }));
    if (field === 'password' && value && value.length < 6) setErrors((p) => ({ ...p, password: 'Password too short' }));
    if (field === 'confirmPassword' && value && form.password && value !== form.password)
      setErrors((p) => ({ ...p, confirmPassword: 'Passwords do not match' }));
  };

  const validate = () => {
    const e = { username: '', email: '', password: '', confirmPassword: '' };
    let bad = false;
    if (!form.username) { e.username = 'Username is required'; bad = true; }
    else if (form.username.length < 3) { e.username = 'Username must be at least 3 characters'; bad = true; }
    if (!form.email) { e.email = 'Email is required'; bad = true; }
    else if (!form.email.includes('@')) { e.email = 'Invalid email format'; bad = true; }
    if (!form.password) { e.password = 'Password is required'; bad = true; }
    else if (form.password.length < 6) { e.password = 'Password too short'; bad = true; }
    if (!form.confirmPassword) { e.confirmPassword = 'Please confirm password'; bad = true; }
    else if (form.password !== form.confirmPassword) { e.confirmPassword = 'Passwords do not match'; bad = true; }
    setErrors(e);
    return !bad;
  };

  const handleSignUp = () => {
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(async () => {
      setIsLoading(false);
      toast.success('Account created successfully!');
      await signUp();
    }, 2000);
  };

  const strength = (() => {
    const p = form.password;
    if (p.length === 0) return { s: 0, label: '' };
    if (p.length < 6) return { s: 1, label: 'Weak' };
    if (p.length < 8) return { s: 2, label: 'Fair' };
    if (p.length >= 8 && /[A-Z]/.test(p) && /[0-9]/.test(p)) return { s: 3, label: 'Strong' };
    return { s: 2, label: 'Fair' };
  })();
  const strengthColor = strength.s === 1 ? '#ef4444' : strength.s === 2 ? '#eab308' : '#22c55e';

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View className="flex-row items-center px-4 pt-12">
        <Button variant="ghost" size="icon" onPress={() => router.back()}>
          <ArrowLeft size={20} color={colors.foreground} />
        </Button>
      </View>
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}>
        <View className="mx-auto w-full max-w-sm">
          <View className="mb-8 items-center">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-xl bg-primary">
              <Text className="text-3xl font-bold text-primary-foreground">S</Text>
            </View>
            <Text className="mb-2 text-2xl font-bold text-foreground">Create account</Text>
            <Text className="text-muted-foreground">Join the Swap community</Text>
          </View>

          <View className="gap-5">
            <View className="gap-2">
              <Label>Username</Label>
              <Input placeholder="Choose a username" value={form.username} onChangeText={(v) => onChange('username', v)} autoCapitalize="none" editable={!isLoading} className={errors.username ? 'border border-[#ef4444]' : ''} />
              {!!errors.username && <Text className="text-xs text-[#ef4444]">{errors.username}</Text>}
            </View>

            <View className="gap-2">
              <Label>Email</Label>
              <Input placeholder="Enter your email" value={form.email} onChangeText={(v) => onChange('email', v)} autoCapitalize="none" keyboardType="email-address" editable={!isLoading} className={errors.email ? 'border border-[#ef4444]' : ''} />
              {!!errors.email && <Text className="text-xs text-[#ef4444]">{errors.email}</Text>}
            </View>

            <View className="gap-2">
              <Label>Password</Label>
              <Input
                placeholder="Create a password" value={form.password} onChangeText={(v) => onChange('password', v)}
                secureTextEntry={!showPassword} editable={!isLoading} className={errors.password ? 'border border-[#ef4444]' : ''}
                trailing={<Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>{showPassword ? <EyeOff size={16} color={colors.mutedForeground} /> : <Eye size={16} color={colors.mutedForeground} />}</Pressable>}
              />
              {!!errors.password && <Text className="text-xs text-[#ef4444]">{errors.password}</Text>}
              {!!form.password && !errors.password && (
                <View className="mt-1 flex-row items-center gap-2">
                  <View className="h-2 flex-1 rounded-full bg-muted">
                    <View style={{ width: `${(strength.s / 3) * 100}%`, backgroundColor: strengthColor }} className="h-2 rounded-full" />
                  </View>
                  <Text className="text-xs" style={{ color: strengthColor }}>{strength.label}</Text>
                </View>
              )}
            </View>

            <View className="gap-2">
              <Label>Confirm Password</Label>
              <Input
                placeholder="Confirm your password" value={form.confirmPassword} onChangeText={(v) => onChange('confirmPassword', v)}
                secureTextEntry={!showConfirm} editable={!isLoading} className={errors.confirmPassword ? 'border border-[#ef4444]' : ''}
                trailing={
                  <View className="flex-row items-center gap-2">
                    {form.confirmPassword && form.password === form.confirmPassword && !errors.confirmPassword && <Check size={16} color="#22c55e" />}
                    <Pressable onPress={() => setShowConfirm(!showConfirm)} hitSlop={8}>{showConfirm ? <EyeOff size={16} color={colors.mutedForeground} /> : <Eye size={16} color={colors.mutedForeground} />}</Pressable>
                  </View>
                }
              />
              {!!errors.confirmPassword && <Text className="text-xs text-[#ef4444]">{errors.confirmPassword}</Text>}
            </View>

            <Button onPress={handleSignUp} loading={isLoading} className="mt-2">
              {isLoading ? 'Creating account…' : 'Create Account'}
            </Button>

            <View className="flex-row items-center gap-3">
              <Separator className="flex-1" />
              <Text className="text-xs text-muted-foreground">Or continue with</Text>
              <Separator className="flex-1" />
            </View>

            <View className="flex-row gap-3">
              <Button variant="outline" className="h-12 flex-1 rounded-2xl bg-input-background" onPress={() => toast('Google sign up coming soon')}>Google</Button>
              <Button variant="outline" className="h-12 flex-1 rounded-2xl bg-input-background" onPress={() => toast('Apple sign up coming soon')}>Apple</Button>
            </View>

            <View className="flex-row justify-center">
              <Text className="text-muted-foreground">Already have an account? </Text>
              <Pressable onPress={() => router.back()}><Text className="font-semibold text-primary">Sign in</Text></Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
