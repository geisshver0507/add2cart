export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
  bits: number;
  createdAt: Date;
  totalSales?: number;
  positiveReviews?: number;
  university?: string;
  bio?: string;
  joinedDate?: Date;
  location?: string;
  languages?: string[];
  reputation?: number;
}

export interface CurrentBid {
  price: number;
  bidder: string;
  validUntil: Date;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: 'new' | 'used' | 'refurbished';
  images: string[];
  sellerId: string;
  sellerName: string;
  university: string;
  status: 'pending' | 'approved' | 'rejected' | 'sold';
  views: number;
  messages: number;
  likes?: number;
  reviewedBy?: string;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  currentBid?: CurrentBid | null;
}

export interface Message {
  id: string;
  itemId: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

export interface BitsTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'listing_created' | 'purchase_completed' | 'bonus' | 'penalty';
  description: string;
  createdAt: Date;
}

export interface LeaderboardEntry {
  user: User;
  rank: number;
  score: number;
  badge: string;
}

export interface Purchase {
  id: string;
  itemId: string;
  buyerId: string;
  sellerId: string;
  price: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
  item: Item;
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar?: string;
  reviewedUserId: string;
  itemId?: string;
  rating: number;
  comment: string;
  type: 'buyer' | 'seller';
  createdAt: Date;
}
