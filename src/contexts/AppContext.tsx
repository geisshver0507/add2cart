import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerRating: number;
  location: string;
  university: string;
  postedDate: string;
  views: number;
  likes: number;
  specifications?: Record<string, string>;
}

interface AppContextType {
  items: MarketplaceItem[];
  addItem: (item: Omit<MarketplaceItem, 'id' | 'postedDate' | 'views' | 'likes'>) => void;
  updateItem: (id: string, updates: Partial<MarketplaceItem>) => void;
  deleteItem: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Demo marketplace items with proper university fields
const demoItems: MarketplaceItem[] = [
  {
    id: '1',
    title: 'MacBook Pro 13" M2 2022',
    description: 'Excellent condition MacBook Pro with M2 chip. Perfect for students! Includes original charger and box. Used for light programming and note-taking.',
    price: 1299,
    images: [
      'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg'
    ],
    category: 'Electronics',
    condition: 'like-new',
    sellerId: 'seller-1',
    sellerName: 'Sarah Kim',
    sellerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    sellerRating: 4.9,
    location: 'Seoul National University',
    university: 'snu',
    postedDate: '2024-01-15',
    views: 234,
    likes: 45,
    specifications: {
      'Processor': 'Apple M2',
      'RAM': '8GB',
      'Storage': '256GB SSD',
      'Screen Size': '13.3 inches',
      'Battery Health': '95%'
    }
  },
  {
    id: '2',
    title: 'Calculus Textbook Bundle',
    description: 'Complete set of calculus textbooks for engineering students. Includes solutions manual and study guides. No highlighting or writing inside.',
    price: 89,
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg'
    ],
    category: 'Books',
    condition: 'good',
    sellerId: 'seller-2',
    sellerName: 'Mike Chen',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.7,
    location: 'Yonsei University',
    university: 'yonsei',
    postedDate: '2024-01-14',
    views: 156,
    likes: 23
  },
  {
    id: '3',
    title: 'IKEA Study Desk & Chair Set',
    description: 'White IKEA desk with matching chair. Perfect for dorm room or small apartment. Easy to assemble and disassemble for moving.',
    price: 75,
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg'
    ],
    category: 'Furniture',
    condition: 'good',
    sellerId: 'seller-3',
    sellerName: 'Emma Lee',
    sellerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    sellerRating: 4.8,
    location: 'Korea University',
    university: 'korea',
    postedDate: '2024-01-13',
    views: 189,
    likes: 34
  },
  {
    id: '4',
    title: 'Nintendo Switch OLED',
    description: 'Barely used Nintendo Switch OLED model. Comes with Pro Controller, carrying case, and 3 games: Mario Kart, Zelda, and Animal Crossing.',
    price: 320,
    images: [
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg'
    ],
    category: 'Electronics',
    condition: 'like-new',
    sellerId: 'seller-4',
    sellerName: 'David Park',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.9,
    location: 'Hanyang University',
    university: 'hanyang',
    postedDate: '2024-01-12',
    views: 298,
    likes: 67
  },
  {
    id: '5',
    title: 'Winter Coat - North Face',
    description: 'Authentic North Face winter coat, size M. Perfect for Korean winters! Warm, waterproof, and in excellent condition.',
    price: 120,
    images: [
      'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    category: 'Clothing',
    condition: 'good',
    sellerId: 'seller-5',
    sellerName: 'Lisa Wang',
    sellerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    sellerRating: 4.6,
    location: 'Ewha Womans University',
    university: 'ewha',
    postedDate: '2024-01-11',
    views: 145,
    likes: 28
  },
  {
    id: '6',
    title: 'Coffee Maker & Grinder Set',
    description: 'Perfect for coffee-loving students! Includes automatic drip coffee maker and burr grinder. Makes dorm life so much better.',
    price: 65,
    images: [
      'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
      'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg'
    ],
    category: 'Appliances',
    condition: 'good',
    sellerId: 'seller-6',
    sellerName: 'Tom Johnson',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.8,
    location: 'Seoul National University',
    university: 'snu',
    postedDate: '2024-01-10',
    views: 112,
    likes: 19
  },
  {
    id: '7',
    title: 'Bicycle - Trek Mountain Bike',
    description: 'Great condition Trek mountain bike. Perfect for getting around campus and exploring Seoul. Includes helmet and lock.',
    price: 280,
    images: [
      'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg',
      'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg'
    ],
    category: 'Sports',
    condition: 'good',
    sellerId: 'seller-7',
    sellerName: 'Alex Kim',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.7,
    location: 'Sogang University',
    university: 'sogang',
    postedDate: '2024-01-09',
    views: 203,
    likes: 41
  },
  {
    id: '8',
    title: 'Guitar - Acoustic Yamaha',
    description: 'Beautiful Yamaha acoustic guitar. Great for beginners or experienced players. Comes with case, picks, and beginner songbook.',
    price: 150,
    images: [
      'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg',
      'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg'
    ],
    category: 'Music',
    condition: 'good',
    sellerId: 'seller-8',
    sellerName: 'Jenny Park',
    sellerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    sellerRating: 4.9,
    location: 'Sungkyunkwan University',
    university: 'sungkyunkwan',
    postedDate: '2024-01-08',
    views: 167,
    likes: 32
  },
  {
    id: '9',
    title: 'iPad Pro 11" with Apple Pencil',
    description: 'Perfect for digital note-taking and design work. Includes Apple Pencil 2nd gen and keyboard case. Great for art and engineering students.',
    price: 850,
    images: [
      'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg'
    ],
    category: 'Electronics',
    condition: 'like-new',
    sellerId: 'seller-9',
    sellerName: 'Chris Lee',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.8,
    location: 'Hongik University',
    university: 'hongik',
    postedDate: '2024-01-07',
    views: 312,
    likes: 58
  },
  {
    id: '10',
    title: 'Engineering Textbooks Set',
    description: 'Complete set of mechanical engineering textbooks. Thermodynamics, Fluid Mechanics, and Materials Science. Excellent condition.',
    price: 180,
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg'
    ],
    category: 'Books',
    condition: 'good',
    sellerId: 'seller-10',
    sellerName: 'Kevin Park',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.6,
    location: 'Korea University',
    university: 'korea',
    postedDate: '2024-01-06',
    views: 89,
    likes: 15
  },
  {
    id: '11',
    title: 'Gaming Monitor 27" 144Hz',
    description: 'High refresh rate gaming monitor perfect for competitive gaming and streaming. Excellent color accuracy and minimal input lag.',
    price: 450,
    images: [
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg'
    ],
    category: 'Electronics',
    condition: 'like-new',
    sellerId: 'seller-11',
    sellerName: 'James Park',
    sellerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    sellerRating: 4.8,
    location: 'Seoul National University',
    university: 'snu',
    postedDate: '2024-01-05',
    views: 178,
    likes: 29
  },
  {
    id: '12',
    title: 'Business Textbooks Bundle',
    description: 'Complete business administration textbook set including Marketing, Finance, and Management. Perfect for business majors.',
    price: 120,
    images: [
      'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg'
    ],
    category: 'Books',
    condition: 'good',
    sellerId: 'seller-12',
    sellerName: 'Michelle Kim',
    sellerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    sellerRating: 4.7,
    location: 'Yonsei University',
    university: 'yonsei',
    postedDate: '2024-01-04',
    views: 95,
    likes: 18
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MarketplaceItem[]>(demoItems);

  const addItem = (newItem: Omit<MarketplaceItem, 'id' | 'postedDate' | 'views' | 'likes'>) => {
    const item: MarketplaceItem = {
      ...newItem,
      id: Date.now().toString(),
      postedDate: new Date().toISOString().split('T')[0],
      views: 0,
      likes: 0
    };
    setItems(prev => [item, ...prev]);
  };

  const updateItem = (id: string, updates: Partial<MarketplaceItem>) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <AppContext.Provider value={{ items, addItem, updateItem, deleteItem }}>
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
