import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Item, Message, BitsTransaction, Purchase, Review } from '../types';

interface AppContextType {
  items: Item[];
  messages: Message[];
  bitsTransactions: BitsTransaction[];
  purchases: Purchase[];
  reviews: Review[];
  addItem: (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  addMessage: (message: Omit<Message, 'id' | 'createdAt'>) => void;
  addBitsTransaction: (transaction: Omit<BitsTransaction, 'id' | 'createdAt'>) => void;
  addPurchase: (purchase: Omit<Purchase, 'id' | 'createdAt'>) => void;
  addReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock data
const mockItems: Item[] = [
  {
    id: '1',
    title: 'MacBook Pro 13" M2',
    description: 'Excellent condition MacBook Pro with M2 chip. Perfect for students and professionals. Includes original charger and box.',
    price: 1299,
    category: 'Electronics',
    condition: 'like-new',
    images: [
      'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      'https://images.pexels.com/photos/18105/pexels-photo.jpg'
    ],
    sellerId: 'seller1',
    sellerName: 'John Smith',
    university: 'Stanford University',
    status: 'approved',
    views: 245,
    messages: 12,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Chemistry Textbook Bundle',
    description: 'Complete set of chemistry textbooks for undergraduate courses. All books are in great condition with minimal highlighting.',
    price: 150,
    category: 'Books',
    condition: 'good',
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg'
    ],
    sellerId: 'seller2',
    sellerName: 'Sarah Johnson',
    university: 'MIT',
    status: 'approved',
    views: 89,
    messages: 5,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    title: 'Gaming Setup - Monitor & Keyboard',
    description: '27" 4K gaming monitor with mechanical keyboard. Perfect for gaming and productivity. Monitor has excellent color accuracy.',
    price: 450,
    category: 'Electronics',
    condition: 'like-new',
    images: [
      'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg',
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg'
    ],
    sellerId: 'seller3',
    sellerName: 'Mike Chen',
    university: 'UC Berkeley',
    status: 'approved',
    views: 156,
    messages: 8,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  },
  {
    id: '4',
    title: 'Study Desk with Drawers',
    description: 'Spacious wooden study desk with multiple drawers for storage. Perfect for dorm rooms or apartments.',
    price: 120,
    category: 'Furniture',
    condition: 'good',
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg'
    ],
    sellerId: 'seller4',
    sellerName: 'Emma Davis',
    university: 'Harvard University',
    status: 'approved',
    views: 78,
    messages: 3,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  }
];

const mockMessages: Message[] = [
  {
    id: '1',
    itemId: '1',
    senderId: 'user1',
    senderName: 'Alex Rivera',
    receiverId: 'seller1',
    content: 'Hi! Is this MacBook still available?',
    createdAt: new Date('2024-01-16T10:30:00')
  },
  {
    id: '2',
    itemId: '1',
    senderId: 'seller1',
    senderName: 'John Smith',
    receiverId: 'user1',
    content: 'Yes, it\'s still available! Would you like to see it in person?',
    createdAt: new Date('2024-01-16T10:45:00')
  },
  {
    id: '3',
    itemId: '1',
    senderId: 'user1',
    senderName: 'Alex Rivera',
    receiverId: 'seller1',
    content: 'That would be great! When would be a good time to meet?',
    createdAt: new Date('2024-01-16T11:00:00')
  },
  {
    id: '4',
    itemId: '2',
    senderId: 'user2',
    senderName: 'Lisa Wong',
    receiverId: 'seller2',
    content: 'Are all the textbooks included in this bundle?',
    createdAt: new Date('2024-01-15T14:20:00')
  },
  {
    id: '5',
    itemId: '2',
    senderId: 'seller2',
    senderName: 'Sarah Johnson',
    receiverId: 'user2',
    content: 'Yes! It includes all 5 textbooks listed in the description.',
    createdAt: new Date('2024-01-15T14:35:00')
  },
  {
    id: '6',
    itemId: '3',
    senderId: 'user3',
    senderName: 'David Kim',
    receiverId: 'seller3',
    content: 'Does the monitor come with all cables?',
    createdAt: new Date('2024-01-14T16:10:00')
  },
  {
    id: '7',
    itemId: '3',
    senderId: 'seller3',
    senderName: 'Mike Chen',
    receiverId: 'user3',
    content: 'Yes, it comes with HDMI, USB-C, and power cables.',
    createdAt: new Date('2024-01-14T16:25:00')
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [bitsTransactions, setBitsTransactions] = useState<BitsTransaction[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const addItem = (itemData: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newItem: Item = {
      ...itemData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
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
      addItem,
      updateItem,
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
