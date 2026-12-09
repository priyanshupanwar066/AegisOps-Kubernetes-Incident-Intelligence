
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'customer';
  addresses?: Array<{ label: string; address: string }>;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  category: { _id: string; name: string; slug: string };
  brand: string;
  price: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  images: string[];
  specs: Record<string, string>;
  badges: string[];
  slug: string;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
}

export interface Coupon {
  _id: string;
  code: string;
  discount: number;
  expiresAt: string;
}
