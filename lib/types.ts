export interface Seller {
  name: string;
  avatar: string;
  username: string;
  location?: string;
  bio?: string;
  rating?: number;
  totalSales?: number;
  followers?: number;
  joinedDate?: string;
  isVerified?: boolean;
}

export interface Item {
  id: string;
  image: string;
  title: string;
  price: string;
  location: string;
  brand?: string;
  condition?: string;
  description?: string;
  seller: Seller;
  likes: number;
  comments: number;
  views: number;
  isLiked: boolean;
  status?: string;
  datePosted?: string;
  distance?: string;
}

// Helpers to pass JSON-serializable objects through expo-router params.
export function encode(obj: unknown): string {
  return encodeURIComponent(JSON.stringify(obj));
}

export function decode<T>(value?: string | string[]): T | null {
  if (!value) return null;
  const raw = Array.isArray(value) ? value[0] : value;
  try {
    return JSON.parse(decodeURIComponent(raw)) as T;
  } catch {
    return null;
  }
}
