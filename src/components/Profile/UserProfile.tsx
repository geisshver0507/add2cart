import React, { useState } from 'react';
import { Camera, Edit, Save, X, MapPin, Calendar, Star, Shield, Package, ShoppingBag, MessageSquare, Eye, Heart, TrendingUp, Award, Clock, Sparkles, Zap } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const { items } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('listings');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    languages: user?.languages || []
  });

  // Get user's listings
  const userListings = items.filter(item => item.sellerId === user?.id);
  
  // Mock data for purchases and reviews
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-amber-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Enhanced Profile Header with Beautiful Banner */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden mb-8 relative">
        {/* Stunning Gradient Banner */}
        <div className="relative h-48 bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-4 left-8 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute top-12 right-12 w-24 h-24 bg-yellow-300/20 rounded-full blur-lg animate-bounce"></div>
            <div className="absolute bottom-8 left-1/3 w-20 h-20 bg-pink-300/20 rounded-full blur-md"></div>
          </div>
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
        </div>

        <div className="px-8 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:space-x-8 -mt-24">
            {/* Profile Picture with Glow Effect */}
            <div className="relative mb-6 lg:mb-0 group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <img
                src={user.avatar}
                alt={user.name}
                className="relative h-48 w-48 rounded-full border-6 border-white object-cover shadow-2xl"
              />
              <button className="absolute bottom-4 right-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white p-4 rounded-full hover:from-violet-700 hover:to-purple-700 shadow-xl transition-all transform hover:scale-110 group">
                <Camera className="h-5 w-5" />
                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
            
            <div className="flex-1 pt-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="mb-6 lg:mb-0">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent mb-3">
                    {user.name}
                  </h1>
                  <p className="text-slate-600 mb-4 text-lg">{user.email}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 rounded-2xl border border-amber-200">
                      <Star className="h-5 w-5 text-amber-500 fill-current" />
                      <span className="font-bold text-amber-800">{user.reputation || '4.8'}</span>
                      <span className="text-amber-600 text-sm font-medium">(47 reviews)</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-3 rounded-2xl border border-emerald-200">
                      <Shield className="h-5 w-5 text-emerald-600" />
                      <span className="text-emerald-800 font-bold">Verified</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-violet-50 to-purple-50 px-4 py-3 rounded-2xl border border-violet-200">
                      <Zap className="h-5 w-5 text-violet-600" />
                      <span className="font-bold text-violet-800">{user.bits}</span>
                      <span className="text-violet-600 text-sm font-medium">bits</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-slate-500" />
                      <span className="font-medium">{user.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      <span className="font-medium">Joined {new Date(user.joinedDate || '2023-09-01').toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-emerald-500" />
                      <span className="text-emerald-600 font-medium">Usually responds within 2 hours</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 flex items-center space-x-3 shadow-xl transition-all transform hover:scale-105 hover:shadow-2xl group"
                >
                  <Edit className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                  <span className="font-semibold">Edit Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Beautiful Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl shadow-lg border border-blue-200 p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-700 mb-1">Active Listings</p>
              <p className="text-3xl font-bold text-blue-900">{userListings.length}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 shadow-lg">
              <Package className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-50 to-teal-100 rounded-2xl shadow-lg border border-emerald-200 p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-700 mb-1">Total Sales</p>
              <p className="text-3xl font-bold text-emerald-900">32</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-4 shadow-lg">
              <TrendingUp className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl shadow-lg border border-purple-200 p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-700 mb-1">Purchases</p>
              <p className="text-3xl font-bold text-purple-900">{userPurchases.length}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 shadow-lg">
              <ShoppingBag className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl shadow-lg border border-amber-200 p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-700 mb-1">Reviews</p>
              <p className="text-3xl font-bold text-amber-900">{userReviews.length}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 shadow-lg">
              <Award className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Enhanced Edit Form */}
          {isEditing && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span>Edit Profile</span>
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Tell others about yourself..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Campus location"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-xl hover:from-emerald-700 hover:to-teal-700 flex items-center space-x-2 shadow-lg transition-all transform hover:scale-105"
                  >
                    <Save className="h-5 w-5" />
                    <span className="font-semibold">Save Changes</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl hover:bg-slate-50 flex items-center space-x-2 transition-all"
                  >
                    <X className="h-5 w-5" />
                    <span className="font-semibold">Cancel</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Tab Navigation */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 mb-8 overflow-hidden">
            <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <nav className="flex space-x-8 px-8">
                {[
                  { id: 'listings', label: 'My Listings', icon: Package, count: userListings.length, color: 'blue' },
                  { id: 'purchases', label: 'Purchases', icon: ShoppingBag, count: userPurchases.length, color: 'purple' },
                  { id: 'reviews', label: 'Reviews', icon: MessageSquare, count: userReviews.length, color: 'amber' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-3 py-6 px-2 border-b-3 font-semibold text-sm transition-all ${
                      activeTab === tab.id
                        ? `border-${tab.color}-500 text-${tab.color}-600`
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <tab.icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      activeTab === tab.id 
                        ? `bg-${tab.color}-100 text-${tab.color}-800` 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-8">
              {/* Enhanced Listings Tab */}
              {activeTab === 'listings' && (
                <div className="space-y-6">
                  {userListings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {userListings.map((item) => (
                        <div key={item.id} className="bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:border-blue-300">
                          <div className="flex space-x-4">
                            <img
                              src={item.images[0]}
                              alt={item.title}
                              className="h-24 w-24 rounded-xl object-cover shadow-lg"
                            />
                            <div className="flex-1">
                              <h3 className="font-bold text-slate-900 mb-2 text-lg">{item.title}</h3>
                              <p className="text-2xl font-bold text-blue-600 mb-3">${item.price}</p>
                              <div className="flex items-center space-x-4 text-sm text-slate-600">
                                <div className="flex items-center space-x-1 bg-slate-100 px-3 py-1 rounded-full">
                                  <Eye className="h-4 w-4" />
                                  <span className="font-medium">{item.views}</span>
                                </div>
                                <div className="flex items-center space-x-1 bg-rose-100 px-3 py-1 rounded-full text-rose-600">
                                  <Heart className="h-4 w-4" />
                                  <span className="font-medium">{item.likes}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-full p-6 w-24 h-24 mx-auto mb-6">
                        <Package className="h-12 w-12 text-slate-400 mx-auto" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">No listings yet</h3>
                      <p className="text-slate-600 text-lg">Start selling by creating your first listing!</p>
                    </div>
                  )}
                </div>
              )}

              {/* Enhanced Purchases Tab */}
              {activeTab === 'purchases' && (
                <div className="space-y-6">
                  {userPurchases.map((purchase) => (
                    <div key={purchase.id} className="bg-gradient-to-r from-white to-slate-50 border-2 border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                      <div className="flex items-center space-x-6">
                        <img
                          src={purchase.image}
                          alt={purchase.itemTitle}
                          className="h-20 w-20 rounded-xl object-cover shadow-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-slate-900 text-lg mb-1">{purchase.itemTitle}</h3>
                          <p className="text-slate-600 mb-3">Sold by <span className="font-semibold">{purchase.sellerName}</span></p>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-slate-900">${purchase.price}</span>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold border ${getStatusColor(purchase.status)}`}>
                              {purchase.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-600 font-medium">
                            {new Date(purchase.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Enhanced Reviews Tab */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {userReviews.map((review) => (
                    <div key={review.id} className="bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all">
                      <div className="flex items-start space-x-6">
                        <img
                          src={review.reviewerAvatar}
                          alt={review.reviewerName}
                          className="h-16 w-16 rounded-full object-cover shadow-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-slate-900 text-lg">{review.reviewerName}</h4>
                              <div className="flex items-center space-x-3 mt-2">
                                <div className="flex items-center space-x-1">
                                  {renderStars(review.rating)}
                                </div>
                                <span className="text-sm text-slate-600 font-medium">
                                  {review.type === 'seller' ? 'as seller' : 'as buyer'} • {review.itemTitle}
                                </span>
                              </div>
                            </div>
                            <span className="text-sm text-slate-500 font-medium">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-slate-700 text-lg leading-relaxed">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Sidebar */}
        <div className="space-y-6">
          {/* Beautiful About Card */}
          {!isEditing && (
            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-xl border border-slate-200 p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                <span>About</span>
              </h3>
              <p className="text-slate-700 mb-6 leading-relaxed">{user.bio || 'No bio added yet.'}</p>
              <div>
                <h4 className="font-bold text-slate-900 mb-3">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {(user.languages || ['English']).map((lang) => (
                    <span
                      key={lang}
                      className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold border border-blue-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Trust & Safety */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl shadow-xl border border-emerald-200 p-6">
            <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center space-x-2">
              <Shield className="h-5 w-5 text-emerald-600" />
              <span>Trust & Safety</span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full p-2">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-emerald-800">Email Verified</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full p-2">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-emerald-800">Student ID Verified</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-full p-2">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-amber-800">Highly Rated Seller</span>
              </div>
            </div>
          </div>

          {/* Enhanced Recent Activity */}
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl shadow-xl border border-violet-200 p-6">
            <h3 className="text-xl font-bold text-violet-900 mb-6 flex items-center space-x-2">
              <Clock className="h-5 w-5 text-violet-600" />
              <span>Recent Activity</span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full p-3">
                  <Star className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Received 5-star review</p>
                  <p className="text-xs text-slate-600 font-medium">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-3">
                  <Package className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Listed new item</p>
                  <p className="text-xs text-slate-600 font-medium">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
