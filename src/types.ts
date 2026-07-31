export interface Product {
  id: string;
  name: string;
  category: 'Panjabi' | 'Casual Shirts' | 'Ethnic Wear' | 'Pants & Trousers' | 'Outerwear' | 'Footwear';
  price: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  isTrending?: boolean;
  isNewArrival?: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  district: string;
  orderNotes?: string;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  transactionId?: string;
}

export interface OrderConfirmation {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerDetails: OrderDetails;
}
