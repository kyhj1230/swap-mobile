import type { ProfileItem } from '../components/ProfileItemCard';

// Shared mock data used by Profile, ItemsPreview, EditItem.
export const mockUserItems: ProfileItem[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1626256226202-7989ae22548e?w=1080', title: 'Vintage Film Camera', price: '125', status: 'active', location: 'Brooklyn, NY', description: 'Beautifully maintained vintage film camera in excellent working condition. Perfect for photography enthusiasts.', condition: 'excellent', category: 'electronics', brand: 'Canon', datePosted: '2 days ago', views: 142, likes: 24, comments: 8 },
  { id: '2', image: 'https://images.unsplash.com/photo-1625622176700-e55445383b85?w=1080', title: 'Designer Sneakers', price: '89', status: 'sold', location: 'Manhattan, NY', description: 'Stylish designer sneakers, barely worn. Size 9, comes with original box and dust bag.', condition: 'like-new', category: 'fashion', brand: 'Nike', datePosted: '1 week ago', views: 238, likes: 42, comments: 15 },
  { id: '3', image: 'https://images.unsplash.com/photo-1709346739762-e8ecacc96e0a?w=1080', title: 'Modern Accent Chair', price: '180', status: 'active', location: 'Queens, NY', description: 'Beautiful modern accent chair with comfortable cushioning. Perfect for any contemporary living space.', condition: 'excellent', category: 'furniture', brand: 'West Elm', datePosted: '3 days ago', views: 89, likes: 18, comments: 5 },
];

export const mockSavedItems: ProfileItem[] = [
  { id: '4', image: 'https://images.unsplash.com/photo-1580284795727-88d181ff019d?w=1080', title: 'Succulent Collection', price: '35', status: 'saved', location: 'Bronx, NY', description: 'Beautiful collection of various succulents in decorative pots. Perfect for indoor gardening.', condition: 'excellent', category: 'home', brand: '', datePosted: '5 days ago', views: 167, likes: 31, comments: 12 },
  { id: '5', image: 'https://images.unsplash.com/photo-1676173646307-d050e097d181?w=1080', title: 'iPhone 14 Pro', price: '650', status: 'saved', location: 'Staten Island, NY', description: 'iPhone 14 Pro in excellent condition with minimal usage. Includes charger and case.', condition: 'excellent', category: 'electronics', brand: 'Apple', datePosted: '1 week ago', views: 312, likes: 67, comments: 23 },
];
