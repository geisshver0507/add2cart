import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Calendar, MessageCircle, Shield, Clock, Camera, MoreHorizontal, Package, TrendingUp, Zap } from 'lucide-react';

// Demo user data for profile view
const demoUser = {
  id: 'seller1',
  name: 'Sarah Chen',
  avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
  bio: 'Computer Science major passionate about technology. I sell quality electronics and textbooks at fair prices.',
  location: 'Campus Library Area',
  joinedDate: '2023-09-15',
  rating: 4.9,
  totalReviews: 47,
  totalSales: 32,
  responseTime: 'Usually responds within 2 hours',
  verified: true,
  languages: ['English', 'Mandarin', 'Spanish'],
  bits: 1250
};

const demoReviews = [
  {
    id: '1',
    reviewerName: 'Mike Johnson',
    reviewerAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    rating: 5,
    comment: 'Excellent seller! The MacBook was exactly as described and Sarah was very responsive.',
    date: '2024-01-10',
    itemTitle: 'MacBook Pro 13"'
  },
  {
    id: '2',
    reviewerName: 'Emma Davis',
    reviewerAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    rating: 5,
    comment: 'Great communication and fast delivery. Highly recommend!',
    date: '2024-01-05',
    itemTitle: 'Calculus Textbook'
  },
  {
    id: '3',
    reviewerName: 'Alex Rivera',
    reviewerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    rating: 4,
    comment: 'Good seller, item was in good condition as promised.',
    date: '2023-12-28',
    itemTitle: 'Study Lamp'
  }
];

export default function UserProfileView() {
  const { userId } = useParams<{ userId: string }>();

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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Clean Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
        {/* Profile Info Section */}
        <div className="px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-6">
            {/* Profile Picture */}
            <div className="relative mb-6 sm:mb-0">
              <img
                src={demoUser.avatar}
                alt={demoUser.name}
                className="h-24 w-24 rounded-full object-cover shadow-lg bg-white"
              />
            </div>

            {/* Name and Basic Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div className="mb-4 sm:mb-0">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{demoUser.name}</h1>
                  <p className="text-lg text-gray-600 mb-3">{demoUser.bio}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{demoUser.location}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(demoUser.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-amber-500 fill-current" />
                      <span className="font-semibold text-gray-900">{demoUser.rating}</span>
                      <span className="text-gray-600 text-sm">({demoUser.totalReviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-green-700 font-medium">Verified</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-purple-50 px-3 py-1 rounded-full">
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold text-gray-900">{demoUser.bits}</span>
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
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <MoreHorizontal className="h-5 w-5" />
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
                <span className="text-green-600 font-medium">{demoUser.responseTime}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Package className="h-4 w-4" />
                <span><strong>15</strong> active listings</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <TrendingUp className="h-4 w-4" />
                <span><strong>{demoUser.totalSales}</strong> successful sales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 mb-4">{demoUser.bio}</p>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {demoUser.languages.map((lang) => (
                  <span
                    key={lang}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Reviews ({demoUser.totalReviews})
            </h2>
            <div className="space-y-6">
              {demoReviews.map((review) => (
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
                <span className="font-semibold text-gray-900">{demoUser.totalSales}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Rating</span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="font-semibold text-gray-900">{demoUser.rating}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold text-green-600">Fast</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Bits Balance</span>
                <div className="flex items-center space-x-1">
                  <Zap className="h-4 w-4 text-purple-600" />
                  <span className="font-semibold text-gray-900">{demoUser.bits}</span>
                </div>
              </div>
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
