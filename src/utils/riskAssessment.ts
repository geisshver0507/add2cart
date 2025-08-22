import { Item, User, RiskAssessment } from '../types';

// Suspicious keywords database
const SUSPICIOUS_KEYWORDS = {
  scam: ['fake', 'replica', 'copy', 'counterfeit', 'stolen', 'urgent sale', 'must sell today'],
  quality: ['broken', 'damaged', 'not working', 'defective', 'cracked screen'],
  pricing: ['cheap', 'bargain', 'steal', 'too good to be true', 'limited time'],
  contact: ['whatsapp only', 'cash only', 'no returns', 'final sale', 'as is']
};

// Stock image patterns (simplified detection)
const STOCK_IMAGE_PATTERNS = [
  'unsplash.com',
  'pexels.com',
  'shutterstock.com',
  'getty',
  'stock'
];

// Category price ranges (KRW)
const CATEGORY_PRICE_RANGES = {
  'Electronics': { min: 50000, max: 3000000, average: 800000 },
  'Books': { min: 5000, max: 100000, average: 25000 },
  'Clothing': { min: 10000, max: 500000, average: 80000 },
  'Furniture': { min: 20000, max: 1000000, average: 200000 },
  'Sports': { min: 15000, max: 800000, average: 150000 },
  'Other': { min: 5000, max: 500000, average: 100000 }
};

export function calculateRiskScore(
  item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>,
  seller: User,
  existingItems: Item[]
): RiskAssessment {
  let totalScore = 0;
  const factors: string[] = [];
  const breakdown = {
    suspiciousKeywords: 0,
    priceAnomalies: 0,
    imageRisk: 0,
    sellerRisk: 0
  };

  // 1. Suspicious Keywords Analysis (0-30 points)
  const keywordScore = analyzeSuspiciousKeywords(item.title, item.description);
  breakdown.suspiciousKeywords = keywordScore;
  totalScore += keywordScore;
  
  if (keywordScore > 0) {
    factors.push(`Suspicious keywords detected (${keywordScore} points)`);
  }

  // 2. Price Anomaly Detection (0-25 points)
  const priceScore = analyzePriceAnomalies(item.price, item.category, item.condition);
  breakdown.priceAnomalies = priceScore;
  totalScore += priceScore;
  
  if (priceScore > 0) {
    factors.push(`Price anomaly detected (${priceScore} points)`);
  }

  // 3. Image Risk Assessment (0-20 points)
  const imageScore = analyzeImageRisk(item.images, existingItems);
  breakdown.imageRisk = imageScore;
  totalScore += imageScore;
  
  if (imageScore > 0) {
    factors.push(`Image risk detected (${imageScore} points)`);
  }

  // 4. Seller Risk Assessment (0-25 points)
  const sellerScore = analyzeSellerRisk(seller, existingItems);
  breakdown.sellerRisk = sellerScore;
  totalScore += sellerScore;
  
  if (sellerScore > 0) {
    factors.push(`Seller risk factors (${sellerScore} points)`);
  }

  // Determine decision based on score
  let decision: 'auto-approved' | 'admin-review' | 'auto-rejected';
  if (totalScore < 30) {
    decision = 'auto-approved';
  } else if (totalScore <= 70) {
    decision = 'admin-review';
  } else {
    decision = 'auto-rejected';
  }

  return {
    score: Math.min(totalScore, 100),
    factors,
    decision,
    breakdown
  };
}

function analyzeSuspiciousKeywords(title: string, description: string): number {
  const text = `${title} ${description}`.toLowerCase();
  let score = 0;

  // Check each category of suspicious keywords
  Object.entries(SUSPICIOUS_KEYWORDS).forEach(([category, keywords]) => {
    keywords.forEach(keyword => {
      if (text.includes(keyword.toLowerCase())) {
        switch (category) {
          case 'scam':
            score += 15; // High risk
            break;
          case 'quality':
            score += 8; // Medium risk
            break;
          case 'pricing':
            score += 5; // Low-medium risk
            break;
          case 'contact':
            score += 10; // Medium-high risk
            break;
        }
      }
    });
  });

  return Math.min(score, 30);
}

function analyzePriceAnomalies(price: number, category: string, condition: string): number {
  const categoryRange = CATEGORY_PRICE_RANGES[category as keyof typeof CATEGORY_PRICE_RANGES] || CATEGORY_PRICE_RANGES.Other;
  let score = 0;

  // Condition multipliers
  const conditionMultipliers = {
    'new': 1.0,
    'like-new': 0.85,
    'good': 0.7,
    'fair': 0.5,
    'poor': 0.3
  };

  const expectedMax = categoryRange.max * conditionMultipliers[condition as keyof typeof conditionMultipliers];
  const expectedMin = categoryRange.min * conditionMultipliers[condition as keyof typeof conditionMultipliers];

  // Too cheap (potential scam)
  if (price < expectedMin * 0.3) {
    score += 20;
  } else if (price < expectedMin * 0.5) {
    score += 10;
  }

  // Too expensive (unrealistic)
  if (price > expectedMax * 2) {
    score += 15;
  } else if (price > expectedMax * 1.5) {
    score += 8;
  }

  // Suspiciously round numbers
  if (price % 100000 === 0 && price > 100000) {
    score += 3;
  }

  return Math.min(score, 25);
}

function analyzeImageRisk(images: string[], existingItems: Item[]): number {
  let score = 0;

  // Check for stock images
  images.forEach(image => {
    STOCK_IMAGE_PATTERNS.forEach(pattern => {
      if (image.toLowerCase().includes(pattern)) {
        score += 8;
      }
    });
  });

  // Check for duplicate images in existing listings
  const duplicateCount = existingItems.filter(item => 
    item.images.some(existingImage => 
      images.some(newImage => newImage === existingImage)
    )
  ).length;

  if (duplicateCount > 0) {
    score += duplicateCount * 5;
  }

  // No images penalty
  if (images.length === 0) {
    score += 10;
  }

  return Math.min(score, 20);
}

function analyzeSellerRisk(seller: User, existingItems: Item[]): number {
  let score = 0;
  const sellerItems = existingItems.filter(item => item.sellerId === seller.id);
  const accountAge = Date.now() - seller.createdAt.getTime();
  const daysSinceCreation = accountAge / (1000 * 60 * 60 * 24);

  // New account risk
  if (daysSinceCreation < 1) {
    score += 15;
  } else if (daysSinceCreation < 7) {
    score += 10;
  } else if (daysSinceCreation < 30) {
    score += 5;
  }

  // Seller history
  const rejectedItems = sellerItems.filter(item => item.status === 'rejected').length;
  const totalItems = sellerItems.length;

  if (totalItems > 0) {
    const rejectionRate = rejectedItems / totalItems;
    if (rejectionRate > 0.5) {
      score += 10;
    } else if (rejectionRate > 0.3) {
      score += 5;
    }
  }

  // High volume posting (potential spam)
  const recentItems = sellerItems.filter(item => {
    const itemAge = Date.now() - item.createdAt.getTime();
    return itemAge < (24 * 60 * 60 * 1000); // Last 24 hours
  });

  if (recentItems.length > 10) {
    score += 15;
  } else if (recentItems.length > 5) {
    score += 8;
  }

  return Math.min(score, 25);
}

export function getRiskLevel(score: number): 'low' | 'medium' | 'high' {
  if (score < 30) return 'low';
  if (score <= 70) return 'medium';
  return 'high';
}

export function getRiskColor(score: number): string {
  if (score < 30) return 'text-green-600 bg-green-50';
  if (score <= 70) return 'text-yellow-600 bg-yellow-50';
  return 'text-red-600 bg-red-50';
}
