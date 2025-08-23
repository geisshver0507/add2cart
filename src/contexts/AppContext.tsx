import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Item, Message, BitsTransaction, Purchase, Review, LeaderboardEntry, User } from '../types';

interface AppContextType {
  items: Item[];
  messages: Message[];
  bitsTransactions: BitsTransaction[];
  purchases: Purchase[];
  reviews: Review[];
  leaderboard: LeaderboardEntry[];
  addItem: (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  updateItemPrice: (id: string, newPrice: number, bidder?: string, validUntil?: Date) => void;
  deleteItem: (id: string) => void;
  addMessage: (message: Omit<Message, 'id' | 'createdAt'>) => void;
  addBitsTransaction: (transaction: Omit<BitsTransaction, 'id' | 'createdAt'>) => void;
  addPurchase: (purchase: Omit<Purchase, 'id' | 'createdAt'>) => void;
  addReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Enhanced mock data with demo user items
const mockItems: Item[] = [
  // Alex Rivera's items (user1)
  {
    id: '1',
    title: 'MacBook Pro 13" M2',
    description: 'Excellent condition MacBook Pro with M2 chip. Perfect for students and professionals. Includes original charger and box.',
    price: 1299000,
    category: 'Electronics',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      'https://images.pexels.com/photos/18105/pexels-photo.jpg'
    ],
    sellerId: 'user1',
    sellerName: 'Alex Rivera',
    university: 'Seoul National University',
    status: 'approved',
    views: 245,
    messages: 12,
    likes: 18,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    currentBid: null
  },
  {
    id: '5',
    title: 'iPhone 14 Pro Max',
    description: 'Brand new iPhone 14 Pro Max 256GB in Space Black. Still sealed in original packaging with full warranty.',
    price: 1099000,
    category: 'Electronics',
    condition: 'new',
    images: [
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg'
    ],
    sellerId: 'user1',
    sellerName: 'Alex Rivera',
    university: 'Seoul National University',
    status: 'approved',
    views: 312,
    messages: 24,
    likes: 45,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    currentBid: null
  },
  {
    id: '7',
    title: 'Programming Textbook Bundle',
    description: 'Complete set of computer science textbooks including algorithms, data structures, and software engineering.',
    price: 250000,
    category: 'Books',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg'
    ],
    sellerId: 'user1',
    sellerName: 'Alex Rivera',
    university: 'Seoul National University',
    status: 'approved',
    views: 89,
    messages: 5,
    likes: 12,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    currentBid: null
  },

  // Sarah Chen's items (user2)
  {
    id: '2',
    title: 'Ergonomic Office Chair',
    description: 'High-quality ergonomic office chair with lumbar support. Perfect for long study sessions. Adjustable height and armrests.',
    price: 280000,
    category: 'Furniture',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/586996/pexels-photo-586996.jpeg',
      'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg'
    ],
    sellerId: 'user2',
    sellerName: 'Sarah Chen',
    university: 'Yonsei University',
    status: 'approved',
    views: 134,
    messages: 9,
    likes: 16,
    createdAt: new Date('2024-01-09'),
    updatedAt: new Date('2024-01-09'),
    currentBid: null
  },
  {
    id: '4',
    title: 'Study Desk with Drawers',
    description: 'Spacious wooden study desk with multiple drawers for storage. Perfect for dorm rooms or apartments.',
    price: 120000,
    category: 'Furniture',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg'
    ],
    sellerId: 'user2',
    sellerName: 'Sarah Chen',
    university: 'Yonsei University',
    status: 'approved',
    views: 78,
    messages: 3,
    likes: 5,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    currentBid: null
  },
  {
    id: '8',
    title: 'Business Textbooks Set',
    description: 'Complete business administration textbook collection. Marketing, Finance, Management, and Economics.',
    price: 180000,
    category: 'Books',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg'
    ],
    sellerId: 'user2',
    sellerName: 'Sarah Chen',
    university: 'Yonsei University',
    status: 'approved',
    views: 67,
    messages: 4,
    likes: 8,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    currentBid: null
  },

  // Mike Johnson's items (user3)
  {
    id: '3',
    title: 'Gaming Setup - Monitor & Keyboard',
    description: '27" 4K gaming monitor with mechanical keyboard. Perfect for gaming and productivity. Monitor has excellent color accuracy.',
    price: 450000,
    category: 'Electronics',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg',
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg'
    ],
    sellerId: 'user3',
    sellerName: 'Mike Johnson',
    university: 'Korea University',
    status: 'approved',
    views: 156,
    messages: 8,
    likes: 12,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    currentBid: null
  },
  {
    id: '9',
    title: 'Gaming Headset - Wireless',
    description: 'Premium wireless gaming headset with noise cancellation. Perfect for gaming and online classes.',
    price: 85000,
    category: 'Electronics',
    condition: 'used',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg'
    ],
    sellerId: 'user3',
    sellerName: 'Mike Johnson',
    university: 'Korea University',
    status: 'approved',
    views: 92,
    messages: 6,
    likes: 9,
    createdAt: new Date('2024-01-06'),
    updatedAt: new Date('2024-01-06'),
    currentBid: null
  }
];

const mockMessages: Message[] = [
  {
    id: '1',
    itemId: '1',
    senderId: 'user2',
    senderName: 'Sarah Chen',
    receiverId: 'user1',
    content: 'Hi! Is this MacBook still available?',
    createdAt: new Date('2024-01-16T10:30:00')
  },
  {
    id: '2',
    itemId: '1',
    senderId: 'user1',
    senderName: 'Alex Rivera',
    receiverId: 'user2',
    content: 'Yes, it\'s still available! Would you like to see it in person?',
    createdAt: new Date('2024-01-16T10:45:00')
  },
  {
    id: '3',
    itemId: '2',
    senderId: 'user3',
    senderName: 'Mike Johnson',
    receiverId: 'user2',
    content: 'Does this chair come with a warranty?',
    createdAt: new Date('2024-01-15T14:20:00')
  },
  {
    id: '4',
    itemId: '3',
    senderId: 'user1',
    senderName: 'Alex Rivera',
    receiverId: 'user3',
    content: 'Does the monitor come with all cables?',
    createdAt: new Date('2024-01-14T16:10:00')
  }
];

const mockPurchases: Purchase[] = [
  {
    id: 'purchase1',
    itemId: '6',
    buyerId: 'user1',
    sellerId: 'user2',
    price: 280000,
    status: 'completed',
    createdAt: new Date('2024-01-10'),
    item: {
      id: '6',
      title: 'Ergonomic Office Chair',
      description: 'High-quality ergonomic office chair',
      price: 280000,
      category: 'Furniture',
      condition: 'used',
      images: ['https://images.pexels.com/photos/586996/pexels-photo-586996.jpeg'],
      sellerId: 'user2',
      sellerName: 'Sarah Chen',
      university: 'Yonsei University',
      status: 'approved',
      views: 134,
      messages: 9,
      likes: 16,
      createdAt: new Date('2024-01-09'),
      updatedAt: new Date('2024-01-09'),
      currentBid: null
    }
  },
  {
    id: 'purchase2',
    itemId: '10',
    buyerId: 'user2',
    sellerId: 'user3',
    price: 150000,
    status: 'completed',
    createdAt: new Date('2024-01-08'),
    item: {
      id: '10',
      title: 'Wireless Mouse & Keyboard Set',
      description: 'Premium wireless peripherals',
      price: 150000,
      category: 'Electronics',
      condition: 'used',
      images: ['https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg'],
      sellerId: 'user3',
      sellerName: 'Mike Johnson',
      university: 'Korea University',
      status: 'approved',
      views: 89,
      messages: 5,
      likes: 7,
      createdAt: new Date('2024-01-07'),
      updatedAt: new Date('2024-01-07'),
      currentBid: null
    }
  }
];

const mockReviews: Review[] = [
  {
    id: 'review1',
    reviewerId: 'user1',
    reviewerName: 'Alex Rivera',
    reviewerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    reviewedUserId: 'user2',
    itemId: '6',
    rating: 5,
    comment: 'Excellent seller! Chair was exactly as described and Sarah was very responsive.',
    type: 'seller',
    createdAt: new Date('2024-01-11')
  },
  {
    id: 'review2',
    reviewerId: 'user2',
    reviewerName: 'Sarah Chen',
    reviewerAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    reviewedUserId: 'user3',
    itemId: '10',
    rating: 4,
    comment: 'Good quality peripherals. Fast transaction and fair pricing.',
    type: 'seller',
    createdAt: new Date('2024-01-09')
  }
];

const mockLeaderboard: LeaderboardEntry[] = [
  {
    user: {
      id: 'user1',
      email: 'alex.rivera@snu.ac.kr',
      name: 'Alex Rivera',
      role: 'user',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bits: 1250,
      createdAt: new Date('2023-09-15'),
      totalSales: 23,
      positiveReviews: 22,
      university: 'Seoul National University'
    },
    rank: 1,
    score: 1250,
    badge: 'Gold Seller'
  },
  {
    user: {
      id: 'user2',
      email: 'sarah.chen@yonsei.ac.kr',
      name: 'Sarah Chen',
      role: 'user',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      bits: 890,
      createdAt: new Date('2023-10-20'),
      totalSales: 15,
      positiveReviews: 14,
      university: 'Yonsei University'
    },
    rank: 2,
    score: 890,
    badge: 'Silver Seller'
  },
  {
    user: {
      id: 'user3',
      email: 'mike.johnson@korea.ac.kr',
      name: 'Mike Johnson',
      role: 'user',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      bits: 650,
      createdAt: new Date('2023-12-01'),
      totalSales: 8,
      positiveReviews: 7,
      university: 'Korea University'
    },
    rank: 3,
    score: 650,
    badge: 'Bronze Seller'
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [bitsTransactions, setBitsTransactions] = useState<BitsTransaction[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [leaderboard] = useState<LeaderboardEntry[]>(mockLeaderboard);

  const addItem = (itemData: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newItem: Item = {
      ...itemData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      currentBid: null
    };
    setItems(prev => [newItem, ...prev]);
  };

  const updateItem = (id: string, updates: Partial<Item>) => {
    setItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, ...updates, updatedAt: new Date() }
        : item
    ));
  };

  const updateItemPrice = (id: string, newPriceKRW: number, bidder?: string, validUntil?: Date) => {
    setItems(prev => prev.map(item => 
      item.id === id 
        ? { 
            ...item, 
            price: newPriceKRW, // Store directly in KRW - no conversion!
            currentBid: bidder && validUntil ? {
              price: newPriceKRW, // Store bid price in KRW too
              bidder,
              validUntil
            } : item.currentBid,
            updatedAt: new Date()
          }
        : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const addMessage = (messageData: Omit<Message, 'id' | 'createdAt'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addBitsTransaction = (transactionData: Omit<BitsTransaction, 'id' | 'createdAt'>) => {
    const newTransaction: BitsTransaction = {
      ...transactionData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setBitsTransactions(prev => [newTransaction, ...prev]);
  };

  const addPurchase = (purchaseData: Omit<Purchase, 'id' | 'createdAt'>) => {
    const newPurchase: Purchase = {
      ...purchaseData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setPurchases(prev => [newPurchase, ...prev]);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...reviewData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setReviews(prev => [newReview, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      items,
      messages,
      bitsTransactions,
      purchases,
      reviews,
      leaderboard,
      addItem,
      updateItem,
      updateItemPrice,
      deleteItem,
      addMessage,
      addBitsTransaction,
      addPurchase,
      addReview
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
