import { useState, ReactNode } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft, ChevronRight, User, Globe, Wallet, DollarSign, Bell, MessageCircle,
  MapPin, Eye, CircleHelp, Mail, Moon, Smartphone, Camera,
} from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';
import { Separator } from '../components/ui/Separator';
import { Avatar } from '../components/ui/Avatar';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/Dialog';
import { AlertDialog } from '../components/ui/AlertDialog';
import { GlassView } from '../components/glass/GlassView';
import { WalletConnection } from '../components/WalletConnection';
import { useAuth } from '../providers/AuthProvider';
import { colors } from '../theme/colors';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="mb-6">
      <Text className="px-4 pb-3 text-sm font-semibold uppercase tracking-wider text-[#6B7280]">{title}</Text>
      <GlassView card className="mx-4 overflow-hidden rounded-2xl border border-border/50">{children}</GlassView>
    </View>
  );
}

interface RowProps {
  icon: ReactNode; label: string; value?: string;
  showChevron?: boolean; switchValue?: boolean; onSwitchChange?: (v: boolean) => void; onPress?: () => void;
}
function Row({ icon, label, value, showChevron, switchValue, onSwitchChange, onPress }: RowProps) {
  const hasSwitch = onSwitchChange !== undefined;
  return (
    <Pressable onPress={hasSwitch ? undefined : onPress} className="min-h-[60px] flex-row items-center px-4 py-4 active:bg-accent/30">
      <View className="mr-4">{icon}</View>
      <View className="flex-1">
        <Text className="text-base font-semibold text-foreground">{label}</Text>
        {value ? <Text className="mt-0.5 text-sm text-[#6B7280]">{value}</Text> : null}
      </View>
      {hasSwitch ? <Switch checked={switchValue} onCheckedChange={onSwitchChange} /> : showChevron ? <ChevronRight size={20} color="#6B7280" /> : null}
    </Pressable>
  );
}

export default function Settings() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();

  const [pushNotifications, setPushNotifications] = useState(true);
  const [messageAlerts, setMessageAlerts] = useState(true);
  const [itemUpdates, setItemUpdates] = useState(true);
  const [transactionUpdates, setTransactionUpdates] = useState(true);
  const [showLocation, setShowLocation] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [logoutOpen, setLogoutOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [stablecoinOpen, setStablecoinOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const ic = (Icon: any) => <Icon size={20} color="#6B7280" />;

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: insets.bottom + 24 }}>
        <View className="h-2" />

        <Section title="Account">
          <View className="flex-row items-center justify-between border-l-4 border-primary px-4 py-4">
            <Text className="flex-1 text-sm font-semibold text-foreground">Signed in as john@example.com</Text>
            <Button variant="outline" size="sm" className="border-destructive/50" textClassName="text-destructive" onPress={() => setLogoutOpen(true)}>Logout</Button>
          </View>
          <Separator />
          <Row icon={ic(User)} label="Edit Profile" value="Avatar • Username • Email" showChevron onPress={() => setEditProfileOpen(true)} />
          <Separator />
          <Row icon={ic(Globe)} label="Language & Region" value="English (US)" showChevron onPress={() => setLanguageOpen(true)} />
        </Section>

        <Section title="Payments">
          <Row icon={ic(Wallet)} label="Connect Wallet" value="Not Connected" showChevron onPress={() => setWalletOpen(true)} />
          <Separator />
          <Row icon={ic(DollarSign)} label="Stablecoin Preference" value="USDC (default)" showChevron onPress={() => setStablecoinOpen(true)} />
        </Section>

        <Section title="Notifications">
          <Row icon={ic(Bell)} label="Push Notifications" switchValue={pushNotifications} onSwitchChange={setPushNotifications} />
          <Separator />
          <Row icon={ic(MessageCircle)} label="Messages & Chat Alerts" switchValue={messageAlerts} onSwitchChange={setMessageAlerts} />
          <Separator />
          <Row icon={ic(Smartphone)} label="Item Updates" value="Saved Searches • Nearby" switchValue={itemUpdates} onSwitchChange={setItemUpdates} />
          <Separator />
          <Row icon={ic(DollarSign)} label="Transaction Updates" switchValue={transactionUpdates} onSwitchChange={setTransactionUpdates} />
        </Section>

        <Section title="Privacy & Security">
          <Row icon={ic(MapPin)} label="Show Location" value="Allow others to see your general area" switchValue={showLocation} onSwitchChange={setShowLocation} />
          <Separator />
          <Row icon={ic(Eye)} label="Show Online Status" switchValue={showOnlineStatus} onSwitchChange={setShowOnlineStatus} />
        </Section>

        <Section title="Support & Legal">
          <Row icon={ic(CircleHelp)} label="Help Center / FAQ" showChevron onPress={() => setHelpOpen(true)} />
          <Separator />
          <Row icon={ic(Mail)} label="Contact Support" showChevron onPress={() => setContactOpen(true)} />
        </Section>

        <Section title="Developer">
          <Row icon={ic(Smartphone)} label="Component Demo" value="View all wallet & auth components" showChevron onPress={() => router.push('/developers-demo')} />
        </Section>

        <Section title="App Controls">
          <Row icon={ic(Moon)} label="Dark Mode" switchValue={darkMode} onSwitchChange={setDarkMode} />
        </Section>
      </ScrollView>

      {/* Header */}
      <GlassView glow className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center px-4 py-4">
          <Button variant="ghost" size="icon" className="mr-3" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
          <Text className="text-lg font-semibold text-foreground">Settings</Text>
        </View>
      </GlassView>

      {/* Dialogs */}
      <AlertDialog open={logoutOpen} onClose={() => setLogoutOpen(false)} title="Logout" description="Are you sure you want to logout? You'll need to sign in again to access your account." actionLabel="Logout" destructive onAction={logout} />

      <WalletConnection isOpen={walletOpen} onClose={() => setWalletOpen(false)} />

      <Dialog open={languageOpen} onClose={() => setLanguageOpen(false)}>
        <DialogHeader><DialogTitle>Language & Region</DialogTitle><DialogDescription>Select your preferred language and region settings.</DialogDescription></DialogHeader>
        <View className="mt-2 gap-3">
          {['🇺🇸 English (US)', '🇬🇧 English (UK)', '🇪🇸 Español', '🇫🇷 Français'].map((l) => (
            <Button key={l} variant="outline" className="h-12 justify-start" onPress={() => setLanguageOpen(false)}>{l}</Button>
          ))}
        </View>
      </Dialog>

      <Dialog open={stablecoinOpen} onClose={() => setStablecoinOpen(false)}>
        <DialogHeader><DialogTitle>Stablecoin Preference</DialogTitle><DialogDescription>Choose your preferred stablecoin for transactions.</DialogDescription></DialogHeader>
        <Button variant="outline" className="mt-2 h-12 justify-between border-primary" onPress={() => setStablecoinOpen(false)}>
          <View className="flex-row items-center"><View className="mr-3 h-6 w-6 rounded-full bg-blue-500" /><Text className="font-semibold text-primary">USDC</Text></View>
          <Text className="text-xs text-[#6B7280]">Default</Text>
        </Button>
      </Dialog>

      <Dialog open={editProfileOpen} onClose={() => setEditProfileOpen(false)}>
        <DialogHeader><DialogTitle>Edit Profile</DialogTitle><DialogDescription>Update your profile information and avatar.</DialogDescription></DialogHeader>
        <View className="mt-2 gap-4">
          <View className="flex-row items-center gap-4">
            <Avatar uri="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" fallback="JD" size={64} />
            <Button variant="outline" size="sm"><View className="flex-row items-center gap-2"><Camera size={16} color={colors.foreground} /><Text className="text-sm font-medium text-foreground">Change Avatar</Text></View></Button>
          </View>
          <View className="gap-2"><Label>Username</Label><Input defaultValue="john_doe" /></View>
          <View className="gap-2"><Label>Email</Label><Input defaultValue="john@example.com" keyboardType="email-address" autoCapitalize="none" /></View>
          <View className="gap-2"><Label>Bio</Label><Input defaultValue="Collector of unique items" /></View>
        </View>
        <View className="mt-6 flex-row gap-3">
          <Button variant="outline" className="flex-1" onPress={() => setEditProfileOpen(false)}>Cancel</Button>
          <Button className="flex-1" onPress={() => setEditProfileOpen(false)}>Save Changes</Button>
        </View>
      </Dialog>

      <Dialog open={helpOpen} onClose={() => setHelpOpen(false)}>
        <DialogHeader><DialogTitle>Help Center</DialogTitle><DialogDescription>Browse FAQs and guides to find answers.</DialogDescription></DialogHeader>
        <Button className="mt-6" onPress={() => setHelpOpen(false)}>Close</Button>
      </Dialog>

      <Dialog open={contactOpen} onClose={() => setContactOpen(false)}>
        <DialogHeader><DialogTitle>Contact Support</DialogTitle><DialogDescription>Reach out to us for assistance with your account or app issues.</DialogDescription></DialogHeader>
        <Button className="mt-6" onPress={() => setContactOpen(false)}>Close</Button>
      </Dialog>
    </View>
  );
}
