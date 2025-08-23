import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera, Edit, Save, X, MapPin, Calendar, Star, Shield, Package,
  ShoppingBag, MessageSquare, Eye, Heart, TrendingUp, Award,
  Clock, Sparkles, Zap, Plus, MoreHorizontal, BarChart3, CheckCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { formatKRW, convertToKRW } from '../../utils/currency';
import NewListingForm from './NewListingForm';

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const { items } = useApp();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showNewListing, setShowNewListing] = useState(false);
  const [activeTab, setActiveTab] = useState('listings');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    languages: user?.languages || []
  });

  if (!user) return null;

  // Demo listings for the current user
  const demoUserListings = [
    {
      id: 'demo-1',
      title: 'MacBook Pro 13" M2 (2022)',
      description: 'Excellent condition MacBook Pro with M2 chip. Perfect for students and professionals. Includes original charger and box. Battery health at 95%. No scratches or dents.',
      price: 1200,
      category: 'Electronics',
      condition: 'used' as const,
      images: ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg'],
      sellerId: user.id,
      sellerName: user.name,
      university: 'snu',
      status: 'approved' as const,
      views: 234,
      messages: 12,
      likes: 18,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
      currentBid: {
        price: 1150,
        bidder: 'Sarah Kim',
        validUntil: new Date('2024-02-01')
      }
    },
    {
      id: 'demo-2',
      title: 'Organic Chemistry Textbook Bundle',
      description: 'Complete set of organic chemistry textbooks including Clayden 2nd edition, practice problems book, and molecular model kit. All in excellent condition with minimal highlighting.',
      price: 85,
      category: 'Books',
      condition: 'used' as const,
      images: ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg'],
      sellerId: user.id,
      sellerName: user.name,
      university: 'snu',
      status: 'approved' as const,
      views: 89,
      messages: 5,
      likes: 7,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20'),
      currentBid: null
    }
  ];

  // Combine real listings with demo listings, filter out sold items for display
  const allUserListings = [...items.filter(item => item.sellerId === user?.id), ...demoUserListings];
  const userListings = allUserListings.filter(item => item.status !== 'sold');
  const soldListings = allUserListings.filter(item => item.status === 'sold');

  const userPurchases = [
    {
      id: '1',
      itemTitle: 'iPhone 13 Pro',
      price: 899,
      purchaseDate: '2024-01-10',
      status: 'delivered',
      sellerName: 'John Doe',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg'
    },
    {
      id: '2',
      itemTitle: 'Chemistry Textbook',
      price: 45,
      purchaseDate: '2024-01-05',
      status: 'completed',
      sellerName: 'Sarah Kim',
      image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg'
    }
  ];

  const userReviews = [
    {
      id: '1',
      reviewerName: 'Mike Johnson',
      reviewerAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      rating: 5,
      comment: 'Excellent seller! The MacBook was exactly as described and communication was perfect.',
      date: '2024-01-10',
      itemTitle: 'MacBook Pro 13"',
      type: 'seller'
    },
    {
      id: '2',
      reviewerName: 'Emma Davis',
      reviewerAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      rating: 5,
      comment: 'Great buyer! Quick payment and smooth transaction.',
      date: '2024-01-05',
      itemTitle: 'Study Desk',
      type: 'buyer'
    },
    {
      id: '3',
      reviewerName: 'Alex Rivera',
      reviewerAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      rating: 4,
      comment: 'Good communication and fair pricing. Would recommend!',
      date: '2023-12-28',
      itemTitle: 'Gaming Chair',
      type: 'seller'
    }
  ];

  const handleSave = () => {
    if (user) {
      updateUser(formData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      bio: user?.bio || '',
      location: user?.location || '',
      languages: user?.languages || []
    });
    setIsEditing(false);
  };

  const handleNewListingSuccess = () => {
    setShowNewListing(false);
    setActiveTab('listings'); // Switch to listings tab to show the new item
  };

  const handleListingClick = (listingId: string) => {
    navigate(`/analytics/${listingId}`);
  };

  const renderStars = (rating: number) => (
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'completed': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'cancelled': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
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
                src={user.avatar}
                alt={user.name}
                className="h-24 w-24 rounded-full object-cover shadow-lg bg-white"
              />
              <button className="absolute bottom-1 right-1 bg-gray-800 text-white p-1.5 rounded-full hover:bg-gray-700 transition-colors">
                <Camera className="h-3 w-3" />
              </button>
            </div>

            {/* Name and Basic Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div className="mb-4 sm:mb-0">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
                  <p className="text-lg text-gray-600 mb-3">{user.bio || 'Student at University'}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{user.location}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(user.joinedDate || '2023-09-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-amber-500 fill-current" />
                      <span className="font-semibold text-gray-900">{user.reputation || '4.8'}</span>
                      <span className="text-gray-600 text-sm">(47 reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-green-700 font-medium">Verified</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-purple-50 px-3 py-1 rounded-full">
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold text-gray-900">{user.bits}</span>
                      <span className="text-gray-600 text-sm">bits</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-4 sm:mt-0">
                  <button
                    onClick={() => setShowNewListing(true)}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Listing</span>
                  </button>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Edit Profile</span>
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
                <span className="text-green-600 font-medium">Usually responds within 2 hours</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Package className="h-4 w-4" />
                <span><strong>{userListings.length}</strong> active listings</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <TrendingUp className="h-4 w-4" />
                <span><strong>{soldListings.length + 32}</strong> successful sales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Listing Form Modal */}
      {showNewListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Create New Listing</h2>
              <button
                onClick={() => setShowNewListing(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              <NewListingForm onSuccess={handleNewListingSuccess} />
            </div>
          </div>
        </div>
      )}

      {/* Edit Form */}
      {isEditing && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Edit Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tell others about yourself..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={handleSave} 
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
              <button 
                onClick={handleCancel} 
                className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'listings', label: 'Active Listings', icon: Package, count: userListings.length },
              { id: 'sold', label: 'Sold Items', icon: CheckCircle, count: soldListings.length },
              { id: 'purchases', label: 'Purchases', icon: ShoppingBag, count: userPurchases.length },
              { id: 'reviews', label: 'Reviews', icon: MessageSquare, count: userReviews.length }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  activeTab === tab.id ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Active Listings Tab */}
          {activeTab === 'listings' && (
            <div className="space-y-4">
              {userListings.length ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userListings.map(item => {
                    const displayPrice = item.currentBid?.price || item.price;
                    const hasBid = !!item.currentBid;
                    return (
                      <div 
                        key={item.id} 
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer group"
                        onClick={() => handleListingClick(item.id)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          {hasBid && <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Highest Offer</div>}
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-blue-100 text-blue-600 p-1.5 rounded-lg hover:bg-blue-200">
                            <BarChart3 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex space-x-3">
                          <img src={item.images[0]} alt={item.title} className="h-16 w-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                            <p className="text-lg font-semibold text-gray-900 mb-2">{formatKRW(convertToKRW(displayPrice))}</p>
                            {hasBid && <p className="text-sm text-green-600 mb-2">Bid by {item.currentBid?.bidder}</p>}
                            <div className="flex items-center space-x-3 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{item.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Heart className="h-4 w-4" />
                                <span>{item.likes}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MessageSquare className="h-4 w-4" />
                                <span>{item.messages}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active listings</h3>
                  <p className="text-gray-600 mb-4">Start selling by creating your first listing!</p>
                  <button
                    onClick={() => setShowNewListing(true)}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2 mx-auto transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Create First Listing</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sold Items Tab */}
          {activeTab === 'sold' && (
            <div className="space-y-4">
              {soldListings.length ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {soldListings.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">SOLD</div>
                        <button 
                          onClick={() => handleListingClick(item.id)}
                          className="bg-blue-100 text-blue-600 p-1.5 rounded-lg hover:bg-blue-200"
                        >
                          <BarChart3 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex space-x-3">
                        <img src={item.images[0]} alt={item.title} className="h-16 w-16 rounded-lg object-cover opacity-75" />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-700 mb-1">{item.title}</h3>
                          <p className="text-lg font-semibold text-gray-700 mb-2">{formatKRW(convertToKRW(item.price))}</p>
                          <p className="text-sm text-gray-500">Sold on {item.updatedAt.toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No sold items yet</h3>
                  <p className="text-gray-600">Items you've successfully sold will appear here.</p>
                </div>
              )}
            </div>
          )}

          {/* Purchases Tab */}
          {activeTab === 'purchases' && (
            <div className="space-y-4">
              {userPurchases.map(purchase => (
                <div key={purchase.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    <img src={purchase.image} alt={purchase.itemTitle} className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{purchase.itemTitle}</h3>
                      <p className="text-gray-600 text-sm">Sold by {purchase.sellerName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-gray-900">{formatKRW(convertToKRW(purchase.price))}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(purchase.status)}`}>
                          {purchase.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{new Date(purchase.purchaseDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {userReviews.map(review => (
                <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start space-x-4">
                    <img src={review.reviewerAvatar} alt={review.reviewerName} className="h-12 w-12 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{review.reviewerName}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center space-x-1">{renderStars(review.rating)}</div>
                            <span className="text-sm text-gray-600">• {review.type === 'seller' ? 'as seller' : 'as buyer'} • {review.itemTitle}</span>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
