export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: number; // in PKR
  isFeatured?: boolean;
  isChefSpecial?: boolean;
  isAvailable: boolean;
  image?: string;
  spicyLevel?: 'mild' | 'medium' | 'hot' | 'extra-hot';
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1 to 5
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}
