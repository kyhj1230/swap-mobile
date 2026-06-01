import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Clipboard } from 'react-native';
import { Copy, CircleCheckBig } from 'lucide-react-native';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { Label } from './ui/Label';
import { toast } from './ui/Toast';
import { colors } from '../theme/colors';

interface Props {
  isWalletConnected?: boolean;
  onConnectWallet?: () => void;
}

export function WalletSignDemo({ isWalletConnected = false, onConnectWallet }: Props) {
  const [message, setMessage] = useState(`Log in to Swap App at ${new Date().toLocaleString()}`);
  const [signature, setSignature] = useState('');
  const [isSigning, setIsSigning] = useState(false);
  const [copied, setCopied] = useState(false);

  const sign = async () => {
    if (!isWalletConnected) { toast.error('Please connect your wallet first'); onConnectWallet?.(); return; }
    setIsSigning(true);
    setSignature('');
    await new Promise((r) => setTimeout(r, 2000));
    const sig = '0x' + Array.from({ length: 128 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setSignature(sig);
    setIsSigning(false);
    toast.success('Message signed successfully');
  };

  return (
    <Card className="border-border/50">
      <CardContent className="gap-4">
        <View className="flex-row items-center gap-2">
          <Text className="font-semibold text-foreground">Signature Demo</Text>
          {isWalletConnected && <CircleCheckBig size={16} color="#22c55e" />}
        </View>
        <Text className="text-sm text-muted-foreground">Sign a message with your connected wallet to verify ownership</Text>

        <View className="gap-2">
          <Label>Message to Sign</Label>
          <Textarea value={message} onChangeText={setMessage} editable={!isSigning} />
        </View>

        <Button onPress={sign} loading={isSigning} disabled={!message || isSigning || !isWalletConnected}>
          {isSigning ? 'Signing…' : !isWalletConnected ? 'Connect Wallet to Sign' : 'Sign Message'}
        </Button>

        {signature ? (
          <View className="gap-2">
            <Label>Signature</Label>
            <View className="relative">
              <View className="rounded-lg border border-green-200 bg-green-50 p-3 pr-10">
                <Text className="text-xs text-green-900">{signature}</Text>
              </View>
              <Pressable onPress={() => { Clipboard.setString(signature); setCopied(true); toast.success('Signature copied to clipboard'); setTimeout(() => setCopied(false), 2000); }} className="absolute right-2 top-2 h-7 w-7 items-center justify-center">
                {copied ? <CircleCheckBig size={16} color="#22c55e" /> : <Copy size={16} color={colors.foreground} />}
              </Pressable>
            </View>
          </View>
        ) : null}

        {!isWalletConnected ? (
          <View className="rounded-lg border border-blue-200 bg-blue-50 p-3">
            <Text className="text-sm text-blue-800">Connect your wallet to sign messages and verify ownership</Text>
          </View>
        ) : null}
      </CardContent>
    </Card>
  );
}
