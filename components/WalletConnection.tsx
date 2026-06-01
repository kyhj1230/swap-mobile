import { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Clipboard, Linking } from 'react-native';
import { Wallet, Shield, CircleCheck, ExternalLink, Copy } from 'lucide-react-native';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from './ui/Dialog';
import { AlertDialog } from './ui/AlertDialog';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { toast } from './ui/Toast';
import { colors } from '../theme/colors';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onWalletConnected?: (address: string, chainId: number) => void;
  onWalletDisconnected?: () => void;
}

const MOCK_ADDRESS = '0x1234567890ABCDEFabcdef1234567890ABCDEF12';
const MOCK_BALANCE = '1,250.00';
const MOCK_CHAIN_ID = 8453;

const truncate = (a: string) => `${a.slice(0, 6)}...${a.slice(-4)}`;
const chainName = (id: number) => (id === 8453 ? 'Base' : id === 84532 ? 'Base Sepolia Testnet' : `Chain ${id}`);

/** RN port of WalletConnection — mock Base wallet connect flow. */
export function WalletConnection({ isOpen, onClose, onWalletConnected, onWalletDisconnected }: Props) {
  const [connected, setConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [showDisconnect, setShowDisconnect] = useState(false);

  const connect = async () => {
    setIsConnecting(true);
    toast('Connecting wallet…');
    await new Promise((r) => setTimeout(r, 1500));
    toast('Waiting for signature…');
    await new Promise((r) => setTimeout(r, 1500));
    setConnected(true);
    setIsConnecting(false);
    toast.success('Wallet connected');
    onWalletConnected?.(MOCK_ADDRESS, MOCK_CHAIN_ID);
  };

  const disconnect = () => {
    setConnected(false);
    toast.success('Wallet disconnected');
    onWalletDisconnected?.();
  };

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogHeader>
          <DialogTitle>
            <View className="flex-row items-center gap-2">
              <Wallet size={20} color={colors.primary} />
              <Text className="text-lg font-semibold text-foreground">Connect Wallet</Text>
            </View>
          </DialogTitle>
          <DialogDescription>Connect your wallet to buy and sell items with stablecoins</DialogDescription>
        </DialogHeader>

        <View className="mt-2 gap-4">
          {connected ? (
            <>
              <View className="rounded-xl border border-green-200 bg-green-50 p-4">
                <View className="flex-row items-center gap-2">
                  <CircleCheck size={16} color="#16a34a" />
                  <Text className="text-sm font-semibold text-green-800">Wallet Connected · Base Wallet</Text>
                </View>
              </View>

              <View className="flex-row items-center justify-between rounded-xl border border-border/50 bg-accent/50 p-4">
                <View className="flex-1 pr-3">
                  <Text className="mb-1 text-sm font-semibold text-foreground">Wallet Address</Text>
                  <Text className="text-xs text-muted-foreground">{truncate(MOCK_ADDRESS)}</Text>
                  <Text className="mt-1 text-xs text-muted-foreground">Chain: {chainName(MOCK_CHAIN_ID)}</Text>
                </View>
                <Button variant="ghost" size="icon" onPress={() => { Clipboard.setString(MOCK_ADDRESS); toast.success('Address copied to clipboard'); }}>
                  <Copy size={16} color={colors.foreground} />
                </Button>
              </View>

              <View className="flex-row items-center justify-between rounded-xl border border-border/50 bg-accent/50 p-4">
                <View className="flex-1">
                  <Text className="mb-1 text-sm font-semibold text-foreground">Balance</Text>
                  <Text className="text-xs text-muted-foreground">{MOCK_BALANCE} USDC</Text>
                </View>
                <Button variant="ghost" size="icon" onPress={() => Linking.openURL(`https://basescan.org/address/${MOCK_ADDRESS}`)}>
                  <ExternalLink size={16} color={colors.foreground} />
                </Button>
              </View>

              <View className="flex-row gap-3 pt-2">
                <Button variant="outline" className="flex-1" onPress={() => setShowDisconnect(true)}>Disconnect</Button>
                <Button className="flex-1" onPress={onClose}>Done</Button>
              </View>
            </>
          ) : (
            <>
              <Pressable
                onPress={connect}
                disabled={isConnecting}
                className="rounded-xl border border-border p-4 active:bg-accent/50"
                style={{ opacity: isConnecting ? 0.6 : 1 }}
              >
                <View className="flex-row items-center gap-3">
                  <Wallet size={20} color={colors.primary} />
                  <View className="flex-1">
                    <View className="mb-0.5 flex-row items-center gap-2">
                      <Text className="font-semibold text-foreground">Base Wallet</Text>
                      <Badge variant="secondary">Popular</Badge>
                    </View>
                    <Text className="text-sm text-muted-foreground">Connect using Base wallet</Text>
                  </View>
                  {isConnecting && <ActivityIndicator size="small" color={colors.primary} />}
                </View>
              </Pressable>

              <View className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <View className="flex-row items-start gap-3">
                  <Shield size={20} color="#2563eb" />
                  <View className="flex-1">
                    <Text className="mb-1 text-sm font-semibold text-blue-800">Secure Connection</Text>
                    <Text className="text-xs text-blue-700">Your wallet is encrypted and secure. We never store your private keys.</Text>
                  </View>
                </View>
              </View>
            </>
          )}
        </View>
      </Dialog>

      <AlertDialog
        open={showDisconnect}
        onClose={() => setShowDisconnect(false)}
        title="Disconnect Wallet?"
        description="Are you sure you want to disconnect your wallet?"
        actionLabel="Disconnect"
        destructive
        onAction={disconnect}
      />
    </>
  );
}
