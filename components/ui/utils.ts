import { clsx, type ClassValue } from 'clsx';

// Lightweight className combiner. NativeWind handles dedupe well enough that we
// don't need tailwind-merge here.
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
