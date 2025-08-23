import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Calendar, MessageCircle, Shield, Clock, Package, TrendingUp, Zap, User, Send } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import ItemCard from '../Marketplace/ItemCard';

// Demo seller data - using actual seller IDs from items
const getSellerData = (sellerId: string) => {
  const sellers = {
    // Using actual seller IDs from the demo data
    'user1': {
      id: 'user1',
      name: 'John Smith',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      bio: 'Computer Science major passionate about technology. I sell quality electronics and textbooks at fair prices.',
      location: 'Campus Library Area',
      joinedDate: '2023-09-15',
      rating: 4.9,
      totalReviews: 47,
      totalSales: 32,
      responseTime: 'Usually responds within 2 hours',
      verified: true,
      languages: ['English', 'Korean'],
      bits: 2450,
      university: 'Seoul National University'
    },
    'user2': {
      id: 'user2',
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      bio: 'Business major with a passion for books and study materials. All items are well-maintained and fairly priced.',
      location: 'Student Union Building',
      joinedDate: '2023-10-20',
      rating: 4.8,
      totalReviews: 35,
      totalSales: 28,
      responseTime: 'Usually responds within 1 hour',
      verified: true,
      languages: ['English'],
      bits: 1890,
      university: 'Yonsei University'
    },
    'user3': {
      id: 'user3',
      name: 'Mike Chen',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bio: 'Engineering student specializing in gaming and tech equipment. Quality guaranteed on all items.',
      location: 'Engineering Building',
      joinedDate: '2023-11-05',
      rating: 4.7,
      totalReviews: 23,
      totalSales: 19,
      responseTime: 'Usually responds within 3 hours',
      verified: true,
      languages: ['English', 'Mandarin'],
      bits: 1340,
      university: 'Korea University'
    },
    'user4': {
      id: 'user4',
      name: 'Emma Davis',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      bio: 'Art major with an eye for quality furniture and home decor. Everything is carefully selected and maintained.',
      location: 'Arts Building',
      joinedDate: '2023-12-01',
      rating: 4.6,
      totalReviews: 18,
      totalSales: 15,
      responseTime: 'Usually responds within 4 hours',
      verified: true,
      languages: ['English', 'French'],
      bits: 980,
      university: 'Hanyang University'
    },
    'user5': {
      id: 'user5',
      name: 'Alex Rivera',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
      bio: 'Music major with a collection of instruments and audio equipment. Everything is professionally maintained.',
      location: 'Music Building',
      joinedDate: '2023-08-10',
      rating: 4.9,
      totalReviews: 52,
      totalSales: 41,
      responseTime: 'Usually responds within 1 hour',
      verified: true,
      languages: ['English', 'Spanish'],
      bits: 3120,
      university: 'Sogang University'
    },
    'user6': {
      id: 'user6',
      name: 'Lisa Wong',
      avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg',
      bio: 'Fashion design student with an eye for style. All clothing items are carefully curated and in excellent condition.',
      location: 'Design Building',
      joinedDate: '2023-11-20',
      rating: 4.7,
      totalReviews: 29,
      totalSales: 24,
      responseTime: 'Usually responds within 2 hours',
      verified: true,
      languages: ['English', 'Cantonese'],
      bits: 1650,
      university: 'Sungkyunkwan University'
    },
    'user7': {
      id: 'user7',
      name: 'David Kim',
      avatar: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
      bio: 'Sports science major and fitness enthusiast. All sports equipment is well-maintained and ready for action.',
      location: 'Sports Complex',
      joinedDate: '2023-09-30',
      rating: 4.8,
      totalReviews: 38,
      totalSales: 31,
      responseTime: 'Usually responds within 3 hours',
      verified: true,
      languages: ['English', 'Korean'],
      bits: 2180,
      university: 'Ewha Womans University'
    },
    'user8': {
      id: 'user8',
      name: 'Maria Garcia',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
      bio: 'Interior design student with a passion for home decor. All furniture pieces are selected for quality and style.',
      location: 'Design Studio',
      joinedDate: '2023-10-15',
      rating: 4.6,
      totalReviews: 25,
      totalSales: 20,
      responseTime: 'Usually responds within 4 hours',
      verified: true,
      languages: ['English', 'Spanish'],
      bits: 1420,
      university: 'Hongik University'
    }
  };
  
  return sellers[sellerId as keyof typeof sellers] || null;
};

const demoReviews = [
  {
    id: '1',
    reviewerName: 'Alex Rivera',
    reviewerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    rating: 5,
    comment: 'Excellent seller! The MacBook was exactly as described and John was very responsive.',
    date: '2024-01-10',
    itemTitle: 'MacBook Pro 13"'
  },
  {
    id: '2',
    reviewerName: 'Lisa Wong',
    reviewerAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    rating: 5,
    comment: 'Great communication and fast delivery. Highly recommend!',
    date: '2024-01-05',
    itemTitle: 'iPhone 14 Pro Max'
  },
  {
    id: '3',
    reviewerName: 'David Kim',
    reviewerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    rating: 4,
    comment: 'Good seller, item was in good condition as promised.',
    date: '2023-12-28',
    itemTitle: 'Gaming Monitor'
  }
];

export default function SellerProfile() {
  const { sellerId } = useParams<{ sellerId: string }>();
  const { items } = useApp();
  const { user } = useAuth();
  
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: '',
    itemTitle: ''
  });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviews, setReviews] = useState(demoReviews);
  
  const seller = getSellerData(sellerId || '');
  const sellerItems = items.filter(item => item.sellerId === sellerId);

  if (!seller) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center py-12">
          <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Seller Not Found</h2>
          <p className="text-gray-600">The seller profile you're looking for doesn't exist.</p>
          <p className="text-sm text-gray-500 mt-2">Seller ID: {sellerId}</p>
        </div>
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const renderInteractiveStars = (rating: number, onRatingChange: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => onRatingChange(i + 1)}
        className={`h-6 w-6 transition-colors ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300 hover:text-yellow-300'
        }`}
      >
        <Star className="h-full w-full" />
      </button>
    ));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please log in to leave a review');
      return;
    }

    if (!newReview.comment.trim()) {
      alert('Please write a review comment');
      return;
    }

    setIsSubmittingReview(true);

    // Simulate API call
    setTimeout(() => {
      const review = {
        id: Date.now().toString(),
        reviewerName: user.name,
        reviewerAvatar: user.avatar,
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0],
        itemTitle: newReview.itemTitle || 'General Review'
      };

      setReviews(prev => [review, ...prev]);
      setNewReview({ rating: 5, comment: '', itemTitle: '' });
      setIsSubmittingReview(false);
      
      alert('Review submitted successfully!');
    }, 1000);
  };

  const canLeaveReview = user && user.id !== seller.id;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-6">
            {/* Profile Picture */}
            <div className="relative mb-6 sm:mb-0">
              <img
                src={seller.avatar}
                alt={seller.name}
                className="h-24 w-24 rounded-full object-cover shadow-lg bg-white"
              />
              {seller.verified && (
                <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                  <Shield className="h-4 w-4 text-white" />
                </div>
              )}
            </div>

            {/* Name and Basic Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div className="mb-4 sm:mb-0">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{seller.name}</h1>
                  <p className="text-lg text-gray-600 mb-3">{seller.bio}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{seller.location}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(seller.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-amber-500 fill-current" />
                      <span className="font-semibold text-gray-900">{seller.rating}</span>
                      <span className="text-gray-600 text-sm">({reviews.length} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-green-700 font-medium">Verified</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-purple-50 px-3 py-1 rounded-full">
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold text-gray-900">{seller.bits}</span>
                      <span className="text-gray-600 text-sm">bits</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-4 sm:mt-0">
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                    <span>Message</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info Bar */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="h-4 w-4 text-green-500" />
                <span className="text-green-600 font-medium">{seller.responseTime}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Package className="h-4 w-4" />
                <span><strong>{sellerItems.length}</strong> active listings</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <TrendingUp className="h-4 w-4" />
                <span><strong>{seller.totalSales}</strong> successful sales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Seller's Items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Items for Sale ({sellerItems.length})
            </h2>
            {sellerItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sellerItems.map((item) => (
                  <ItemCard key={item.id} item={item} viewMode="grid" />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>No items currently listed</p>
              </div>
            )}
          </div>

          {/* Write Review Section */}
          {canLeaveReview && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Write a Review
              </h2>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating
                  </label>
                  <div className="flex items-center space-x-1">
                    {renderInteractiveStars(newReview.rating, (rating) => 
                      setNewReview(prev => ({ ...prev, rating }))
                    )}
                    <span className="ml-2 text-sm text-gray-600">
                      ({newReview.rating} star{newReview.rating !== 1 ? 's' : ''})
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Item Purchased (Optional)
                  </label>
                  <input
                    type="text"
                    value={newReview.itemTitle}
                    onChange={(e) => setNewReview(prev => ({ ...prev, itemTitle: e.target.value }))}
                    placeholder="e.g., MacBook Pro 13&quot;"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Review *
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder="Share your experience with this seller..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {newReview.comment.length}/500 characters
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmittingReview || !newReview.comment.trim()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
                  >
                    {isSubmittingReview ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Review</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Reviews ({reviews.length})
            </h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                  <div className="flex items-start space-x-4">
                    <img
                      src={review.reviewerAvatar}
                      alt={review.reviewerName}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{review.reviewerName}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center space-x-1">
                              {renderStars(review.rating)}
                            </div>
                            <span className="text-sm text-gray-600">
                              • for {review.itemTitle}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Seller Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Sales</span>
                <span className="font-semibold text-gray-900">{seller.totalSales}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Rating</span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="font-semibold text-gray-900">{seller.rating}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold text-green-600">Fast</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">University</span>
                <span className="font-semibold text-gray-900">{seller.university}</span>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {seller.languages.map((lang) => (
                <span
                  key={lang}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trust & Safety</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 rounded-full p-1">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Email Verified</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 rounded-full p-1">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Student ID Verified</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-yellow-100 rounded-full p-1">
                  <Star className="h-4 w-4 text-yellow-600" />
                </div>
                <span className="text-sm text-gray-700">Highly Rated Seller</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
