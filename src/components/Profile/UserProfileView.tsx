import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Calendar, MessageCircle, Shield, Clock } from 'lucide-react';

// Demo user data for profile view
const demoUser = {
  id: 'seller1',
  name: 'Sarah Chen',
  avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
  bio: 'Computer Science major passionate about technology. I sell quality electronics and textbooks at fair prices. Always happy to help fellow students!',
  location: 'Campus Library Area',
  joinedDate: '2023-09-15',
  rating: 4.9,
  totalReviews: 47,
  totalSales: 32,
  responseTime: 'Usually responds within 2 hours',
  verified: true,
  languages: ['English', 'Mandarin', 'Spanish']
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>
        <div className="px-6 pb-6">
          <div className="flex items-end space-x-6 -mt-16">
            <img
              src={demoUser.avatar}
              alt={demoUser.name}
              className="h-32 w-32 rounded-full border-4 border-white object-cover"
            />
            <div className="flex-1 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{demoUser.name}</h1>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(demoUser.rating)}
                      <span className="text-sm font-medium ml-1">{demoUser.rating}</span>
                      <span className="text-sm text-gray-600">({demoUser.totalReviews} reviews)</span>
                    </div>
                    {demoUser.verified && (
                      <div className="flex items-center space-x-1">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-600">Verified</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{demoUser.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(demoUser.joinedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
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
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{review.reviewerName}</h4>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                              {renderStars(review.rating)}
                            </div>
                            <span className="text-sm text-gray-600">
                              for {review.itemTitle}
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
              <div className="flex justify-between">
                <span className="text-gray-600">Total Sales</span>
                <span className="font-semibold">{demoUser.totalSales}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average Rating</span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="font-semibold">{demoUser.rating}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold text-green-600">Fast</span>
              </div>
            </div>
          </div>

          {/* Response Time */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time</h3>
            <div className="flex items-center space-x-2 text-green-600">
              <Clock className="h-5 w-5" />
              <span className="text-sm">{demoUser.responseTime}</span>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trust & Safety</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Email Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Student ID Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-700">Highly Rated Seller</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
