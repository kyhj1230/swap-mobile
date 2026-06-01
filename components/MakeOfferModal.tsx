import { useState } from 'react';
import { View, Text } from 'react-native';
import { DollarSign, CircleAlert } from 'lucide-react-native';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { toast } from './ui/Toast';
import { colors } from '../theme/colors';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  itemTitle: string;
  askingPrice: string;
  onSubmitOffer: (offerPrice: string) => void;
}

export function MakeOfferModal({ isOpen, onClose, itemTitle, askingPrice, onSubmitOffer }: Props) {
  const [offer, setOffer] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onChange = (value: string) => {
    const s = value.replace(/[^0-9.]/g, '');
    setOffer(s);
    if (s) {
      const n = parseFloat(s);
      const ask = parseFloat(askingPrice);
      if (isNaN(n) || n <= 0) setError('Please enter a valid amount');
      else if (n > ask * 1.5) setError('Offer seems unusually high');
      else if (n < ask * 0.3) setError('Offer may be too low to be accepted');
      else setError('');
    } else setError('');
  };

  const submit = () => {
    if (!offer || parseFloat(offer) <= 0) { setError('Please enter a valid offer amount'); return; }
    setSubmitting(true);
    setTimeout(() => {
      toast.success('Offer submitted successfully');
      onSubmitOffer(offer);
      setSubmitting(false);
      setOffer('');
      setError('');
      onClose();
    }, 1500);
  };

  const cancel = () => { setOffer(''); setError(''); onClose(); };

  const pct = offer && askingPrice ? ((parseFloat(offer) / parseFloat(askingPrice)) * 100).toFixed(0) : null;

  return (
    <Dialog open={isOpen} onClose={cancel}>
      <DialogHeader>
        <DialogTitle>Make an Offer</DialogTitle>
        <DialogDescription>Submit your offer for "{itemTitle}"</DialogDescription>
      </DialogHeader>

      <View className="gap-4 py-2">
        <View className="rounded-2xl border border-primary/20 bg-primary/5 p-3">
          <Text className="text-sm text-primary">Asking Price: <Text className="font-semibold">${askingPrice} USDC</Text></Text>
        </View>

        <View className="gap-2">
          <Label>Your Offer (USDC)</Label>
          <Input placeholder="0.00" value={offer} onChangeText={onChange} keyboardType="decimal-pad" editable={!submitting} leading={<DollarSign size={16} color={colors.mutedForeground} />} />
          {offer && !error && pct ? <Text className="text-xs text-muted-foreground">{pct}% of asking price</Text> : null}
          {error ? (
            <View className="flex-row items-center gap-1">
              <CircleAlert size={12} color={colors.destructive} />
              <Text className="text-xs text-destructive">{error}</Text>
            </View>
          ) : null}
        </View>

        <View className="rounded-2xl border border-border/20 bg-muted/40 p-3">
          <Text className="text-xs text-muted-foreground"><Text className="font-semibold">Note:</Text> Network fees may apply when the offer is accepted. Offers are binding once submitted.</Text>
        </View>
      </View>

      <View className="mt-2 flex-row gap-3">
        <Button variant="outline" className="flex-1 rounded-full" onPress={cancel} disabled={submitting}>Cancel</Button>
        <Button className="flex-1 rounded-full" onPress={submit} loading={submitting} disabled={submitting || !offer || !!error}>
          {submitting ? 'Submitting…' : 'Submit Offer'}
        </Button>
      </View>
    </Dialog>
  );
}
