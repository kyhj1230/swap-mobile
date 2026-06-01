import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Separator } from '../components/ui/Separator';
import { GlassView } from '../components/glass/GlassView';
import { WalletConnection } from '../components/WalletConnection';
import { WalletSignDemo } from '../components/WalletSignDemo';
import { colors } from '../theme/colors';

const docs = [
  ['1. Wallet Disconnect Modal', 'Layer IDs: Modal—DisconnectConfirm, Button—DisconnectCancel, Button—DisconnectConfirm'],
  ['2. Chain Warning Banner', 'Layer ID: Banner—ChainWarning'],
  ['3. Loading & Toast States', 'Layer IDs: Loader—WalletConnecting, Toast—Success, Toast—Error, Toast—Info'],
  ['4. Testnet Badge', 'Layer ID: Badge—Testnet'],
  ['5. Sign Message Demo', 'Layer IDs: Section—SignDemo, Button—SignMessage, Text—SignatureOutput'],
  ['6. Auth: Post-login Status', 'Layer IDs: Text—UserEmail, Button—Logout (in Settings)'],
  ['7. Input Validation & Errors', 'Layer IDs: Error—Email, Error—Password, Toast—AuthError (in Login/SignUp)'],
  ['8. Social Login Buttons', 'Layer IDs: Button—LoginGoogle, Button—LoginApple (in Login/SignUp)'],
  ['9. Action Guards', 'Layer IDs: Guard—LoginRequired, Guard—WalletRequired'],
  ['10. Dark Mode Support', 'All components support dark mode with proper color variants'],
];

export default function DevelopersDemo() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [walletOpen, setWalletOpen] = useState(false);
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);

  const truncate = (a: string) => `${a.slice(0, 6)}...${a.slice(-4)}`;

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 56, paddingBottom: insets.bottom + 24 }}>
        <View className="gap-6 p-4">
          {/* Wallet status */}
          <View className="rounded-xl border border-border/50 bg-card p-4">
            <Text className="mb-3 font-semibold text-foreground">Wallet Connection</Text>
            {connected && address ? (
              <View className="gap-2">
                <View className="rounded-lg border border-green-200 bg-green-50 p-3">
                  <Text className="text-sm font-semibold text-green-800">Connected: {truncate(address)}</Text>
                  <Text className="mt-1 text-xs text-green-700">Chain ID: {chainId}</Text>
                </View>
                <Button variant="outline" onPress={() => setWalletOpen(true)}>Manage Wallet</Button>
              </View>
            ) : (
              <Button onPress={() => setWalletOpen(true)}>Connect Wallet</Button>
            )}
          </View>

          <Separator />

          <WalletSignDemo isWalletConnected={connected} onConnectWallet={() => setWalletOpen(true)} />

          <Separator />

          {/* Docs */}
          <View className="rounded-xl border border-border/50 bg-card p-4">
            <Text className="mb-3 font-semibold text-foreground">New Components & Features</Text>
            <View className="gap-4">
              {docs.map(([title, desc]) => (
                <View key={title}>
                  <Text className="mb-1 font-semibold text-primary">{title}</Text>
                  <Text className="text-sm text-muted-foreground">{desc}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Header */}
      <GlassView className="absolute left-0 right-0 top-0 border-b border-border/30" style={{ paddingTop: insets.top }}>
        <View className="flex-row items-center px-4 py-4">
          <Button variant="ghost" size="icon" className="mr-3" onPress={() => router.back()}><ArrowLeft size={20} color={colors.foreground} /></Button>
          <Text className="text-lg font-semibold text-foreground">Developer Components Demo</Text>
        </View>
      </GlassView>

      <WalletConnection
        isOpen={walletOpen}
        onClose={() => setWalletOpen(false)}
        onWalletConnected={(addr, chain) => { setConnected(true); setAddress(addr); setChainId(chain); }}
        onWalletDisconnected={() => { setConnected(false); setAddress(null); setChainId(null); }}
      />
    </View>
  );
}
