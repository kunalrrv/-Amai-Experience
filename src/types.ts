export type DietaryTag = 'veg' | 'non-veg' | 'vegan' | 'gluten-free' | 'chef-special' | 'spicy';

export interface CustomizationOption {
  id: string;
  name: string;
  options: { label: string; extraPrice: number }[];
}

export interface MenuItem {
  id: string;
  name: string;
  japaneseName?: string;
  category: 'sushi' | 'dimsum' | 'bowls' | 'boba' | 'desserts' | 'combos' | 'refreshers';
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  dietary: DietaryTag;
  isBestSeller?: boolean;
  isSwiggyChoice?: boolean;
  calories?: number;
  prepTimeMinutes?: number;
  customizations?: CustomizationOption[];
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  selectedSize?: string;
  selectedSpiceLevel?: string;
  selectedSweetness?: string;
  selectedIceLevel?: string;
  selectedAddOns: { name: string; price: number }[];
  specialInstructions?: string;
  itemTotal: number;
}

export interface SwiggyVoucher {
  code: string;
  discountPercentage: number;
  description: string;
  minOrder: number;
}

export interface TableBookingRequest {
  guestName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  seatingZone: 'Zen Indoor Booth' | "Chef's Omakase Counter" | 'Terrace Garden' | 'Private Dining Pod';
  occasion: string;
  specialNotes?: string;
}

export interface TableBookingConfirmation {
  bookingId: string;
  partner: string;
  guestName: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  seatingZone: string;
  occasion: string;
  cashbackBenefit: string;
  qrCodeData: string;
  createdAt: string;
}

export interface OrderState {
  orderId: string;
  items: CartItem[];
  orderType: 'delivery' | 'pickup';
  address?: string;
  customerName: string;
  customerPhone: string;
  paymentMethod: 'UPI' | 'Swiggy Pay' | 'Card' | 'COD';
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  total: number;
  status: 'confirmed' | 'preparing' | 'rider_assigned' | 'out_for_delivery' | 'delivered';
  estimatedMinutes: number;
  placedAt: string;
  riderName?: string;
  riderPhone?: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  tag: string;
  date: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  source: 'Google Maps' | 'Swiggy Dineout' | 'TripAdvisor';
  dishRecommended?: string;
}
