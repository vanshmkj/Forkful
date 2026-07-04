export type Cuisine = 'Italian' | 'Indian' | 'Japanese' | 'Mexican' | 'American' | 'Thai' | 'Chinese' | 'Mediterranean' | 'Korean' | 'French';

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisines: Cuisine[];
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  priceLevel: 1 | 2 | 3;
  promoted?: boolean;
  badge?: string;
  distance: string;
  tags: string[];
  description: string;
  address: string;
  phone: string;
  hours: string;
  menu: MenuCategory[];
  offers: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  items: FoodItem[];
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  isVeg: boolean;
  isBestseller?: boolean;
  isPopular?: boolean;
  spiceLevel?: 'mild' | 'medium' | 'hot';
  customizable?: boolean;
  restaurantId?: string;
  restaurantName?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  restaurantName?: string;
  helpful: number;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  discount: string;
  color: string;
  icon: string;
  minOrder: number;
  expiry: string;
  type: 'coupon' | 'promo' | 'festival' | 'combo';
}

export interface CartItem {
  id: string;
  food: FoodItem;
  quantity: number;
  customizations?: Record<string, string>;
}

export interface Address {
  id: string;
  label: string;
  line: string;
  city: string;
  pincode: string;
  isDefault?: boolean;
}

export interface OrderStep {
  status: 'confirmed' | 'preparing' | 'picked' | 'onway' | 'delivered';
  label: string;
  time: string;
  done: boolean;
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  count: number;
  gradient: string;
}
