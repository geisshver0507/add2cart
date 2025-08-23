import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Eye, Heart, MessageSquare, TrendingUp, TrendingDown,
  Calendar, Clock, MapPin, Users, DollarSign, Target, Share2,
  Download, Filter, BarChart3, PieChart, LineChart, Activity,
  User, CheckCircle, XCircle, AlertCircle, Crown, Edit, Package
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { formatKRW, convertToKRW } from '../../utils/currency';

export default function ListingAnalytics() {
  const { listingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, updateItem } = useApp();
  const [timeRange, setTimeRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditForm, setShowEditForm] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    price: '',
    condition: 'used' as 'new' | 'used' | 'refurbished'
  });

  // Find listing from all items (including real items from context)
  const listing = items.find(item => item.id === listingId);

  // Demo listings data for items that don't exist in context
  const demoListings = [
    {
      id: 'demo-1',
      title: 'MacBook Pro 13" M2 (2022)',
      description: 'Excellent condition MacBook Pro with M2 chip. Perfect for students and professionals.',
      price: 1200,
      category: 'Electronics',
      condition: 'used' as const,
      images: ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg'],
      sellerId: user?.id,
      sellerName: user?.name,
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
      },
      offers: [
        {
          id: 'offer-1',
          buyerName: 'Sarah Kim',
          buyerAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          amount: 1150,
          status: 'active',
          submittedAt: new Date('2024-01-22T14:30:00'),
          validUntil: new Date('2024-02-01'),
          message: 'Hi! I\'m very interested in this MacBook. Can we meet on campus?'
        },
        {
          id: 'offer-2',
          buyerName: 'Mike Johnson',
          buyerAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
          amount: 1100,
          status: 'declined',
          submittedAt: new Date('2024-01-21T10:15:00'),
          validUntil: new Date('2024-01-28'),
          message: 'Would you consider $1100? I can pick it up today.'
        }
      ]
    },
    {
      id: 'demo-2',
      title: 'Organic Chemistry Textbook Bundle',
      description: 'Complete set of organic chemistry textbooks including Clayden 2nd edition.',
      price: 85,
      category: 'Books',
      condition: 'used' as const,
      images: ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg'],
      sellerId: user?.id,
      sellerName: user?.name,
      university: 'snu',
      status: 'approved' as const,
      views: 89,
      messages: 5,
      likes: 7,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20'),
      currentBid: null,
      offers: [
        {
          id: 'offer-6',
          buyerName: 'David Chen',
          buyerAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
          amount: 75,
          status: 'pending',
          submittedAt: new Date('2024-01-23T11:30:00'),
          validUntil: new Date('2024-01-30'),
          message: 'Perfect for my organic chemistry class. Can we meet at the library?'
        }
      ]
    }
  ];

  // Use real listing if found, otherwise use demo data
  const currentListing = listing || demoListings.find(item => item.id === listingId);

  if (!currentListing) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Listing Not Found</h2>
          <button
            onClick={() => navigate('/profile')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  // Generate analytics data based on listing
  const analyticsData = {
    totalViews: currentListing.views,
    totalLikes: currentListing.likes || 0,
    totalMessages: currentListing.messages,
    conversionRate: ((currentListing.messages / currentListing.views) * 100).toFixed(1),
    avgViewDuration: '2m 34s',
    bounceRate: '23%',
    topTrafficSources: [
      { source: 'Search', percentage: 45, count: Math.floor(currentListing.views * 0.45) },
      { source: 'Category Browse', percentage: 32, count: Math.floor(currentListing.views * 0.32) },
      { source: 'Direct Link', percentage: 15, count: Math.floor(currentListing.views * 0.15) },
      { source: 'Social Share', percentage: 8, count: Math.floor(currentListing.views * 0.08) }
    ],
    viewsOverTime: [
      { date: '2024-01-15', views: 12 },
      { date: '2024-01-16', views: 18 },
      { date: '2024-01-17', views: 25 },
      { date: '2024-01-18', views: 31 },
      { date: '2024-01-19', views: 28 },
      { date: '2024-01-20', views: 35 },
      { date: '2024-01-21', views: 42 },
      { date: '2024-01-22', views: 43 }
    ],
    demographics: {
      universities: [
        { name: 'Seoul National University', percentage: 35 },
        { name: 'Yonsei University', percentage: 28 },
        { name: 'Korea University', percentage: 22 },
        { name: 'KAIST', percentage: 15 }
      ],
      interests: [
        { category: 'Electronics', percentage: 45 },
        { category: 'Study Materials', percentage: 25 },
        { category: 'Gaming', percentage: 20 },
        { category: 'Lifestyle', percentage: 10 }
      ]
    }
  };

  const handleMarkAsSold = () => {
    if (listing && user) {
      // Update the real listing in context
      updateItem(listing.id, { status: 'sold' as any });
      alert('Item marked as sold successfully!');
      navigate('/profile');
    } else {
      // For demo listings, just show confirmation
      alert('Demo item marked as sold! In a real app, this would update the database.');
      navigate('/profile');
    }
  };

  const handleEditListing = () => {
    if (currentListing) {
      setEditFormData({
        title: currentListing.title,
        description: currentListing.description,
        price: currentListing.price.toString(),
        condition: currentListing.condition
      });
      setShowEditForm(true);
    }
  };

  const handleSaveEdit = () => {
    if (listing && user) {
      // Update the real listing in context
      updateItem(listing.id, {
        title: editFormData.title,
        description: editFormData.description,
        price: parseInt(editFormData.price),
        condition: editFormData.condition
      });
      setShowEditForm(false);
      alert('Listing updated successfully!');
    } else {
      // For demo listings, just show confirmation
      setShowEditForm(false);
      alert('Demo listing updated! In a real app, this would update the database.');
    }
  };

  const StatCard = ({ title, value, change, icon: Icon, color = 'blue' }: any) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${
              change.startsWith('+') ? 'text-green-600' : 'text-red-600'
            }`}>
              {change.startsWith('+') ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
              {change}
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full bg-${color}-100`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
      </div>
    </div>
  );

  const getOfferStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      case 'declined':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'expired':
        return <Clock className="h-4 w-4 text-gray-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const getOfferStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'pending':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'declined':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'expired':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const formatOfferStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Edit Form Modal */}
      {showEditForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Edit Listing</h2>
              <button
                onClick={() => setShowEditForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editFormData.title}
                  onChange={e => setEditFormData({...editFormData, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={editFormData.description}
                  onChange={e => setEditFormData({...editFormData, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₩)</label>
                  <input
                    type="number"
                    value={editFormData.price}
                    onChange={e => setEditFormData({...editFormData, price: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                  <select
                    value={editFormData.condition}
                    onChange={e => setEditFormData({...editFormData, condition: e.target.value as 'new' | 'used' | 'refurbished'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="new">New</option>
                    <option value="used">Used</option>
                    <option value="refurbished">Refurbished</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleSaveEdit}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditForm(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Profile</span>
          </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start space-x-4">
            <img
              src={currentListing.images[0]}
              alt={currentListing.title}
              className="h-20 w-20 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{currentListing.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Listed on {currentListing.createdAt.toLocaleDateString()}</span>
                <span>•</span>
                <span className="capitalize">{currentListing.condition}</span>
                <span>•</span>
                <span>{currentListing.category}</span>
                {currentListing.status === 'sold' && (
                  <>
                    <span>•</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      SOLD
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center space-x-4 mt-3">
                <span className="text-lg font-semibold text-gray-900">
                  {formatKRW(convertToKRW(currentListing.currentBid?.price || currentListing.price))}
                </span>
                {currentListing.currentBid && (
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    Current Bid
                  </span>
                )}
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleEditListing}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Listing</span>
              </button>
              {currentListing.status !== 'sold' && (
                <button
                  onClick={handleMarkAsSold}
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Package className="h-4 w-4" />
                  <span>Mark as Sold</span>
                </button>
              )}
              <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { id: '7d', label: 'Last 7 days' },
            { id: '30d', label: 'Last 30 days' },
            { id: '90d', label: 'Last 3 months' },
            { id: 'all', label: 'All time' }
          ].map(range => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                timeRange === range.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
        <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Views"
          value={analyticsData.totalViews.toLocaleString()}
          change="+12.5%"
          icon={Eye}
          color="blue"
        />
        <StatCard
          title="Likes"
          value={analyticsData.totalLikes.toLocaleString()}
          change="+8.3%"
          icon={Heart}
          color="red"
        />
        <StatCard
          title="Messages"
          value={analyticsData.totalMessages.toLocaleString()}
          change="+15.2%"
          icon={MessageSquare}
          color="green"
        />
        <StatCard
          title="Conversion Rate"
          value={`${analyticsData.conversionRate}%`}
          change="+2.1%"
          icon={Target}
          color="purple"
        />
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'audience', label: 'Audience', icon: Users },
              { id: 'engagement', label: 'Engagement', icon: Activity },
              { id: 'revenue', label: 'Revenue', icon: DollarSign }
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
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Views Chart */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Views Over Time</h3>
                <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
                  <div className="text-center">
                    <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Interactive chart showing daily views</p>
                    <div className="mt-4 flex items-center justify-center space-x-8">
                      {analyticsData.viewsOverTime.slice(-7).map((day, index) => (
                        <div key={index} className="text-center">
                          <div className={`h-16 w-4 bg-blue-500 rounded-t mb-2`} style={{height: `${(day.views / 50) * 64}px`}}></div>
                          <span className="text-xs text-gray-500">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Traffic Sources */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h3>
                <div className="space-y-3">
                  {analyticsData.topTrafficSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="font-medium text-gray-900">{source.source}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-gray-600">{source.count} views</span>
                        <span className="font-semibold text-gray-900">{source.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Audience Tab */}
          {activeTab === 'audience' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Universities */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Universities</h3>
                  <div className="space-y-3">
                    {analyticsData.demographics.universities.map((uni, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{uni.name}</span>
                        <span className="text-blue-600 font-semibold">{uni.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Audience Interests</h3>
                  <div className="space-y-3">
                    {analyticsData.demographics.interests.map((interest, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{interest.category}</span>
                        <span className="text-green-600 font-semibold">{interest.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Engagement Tab */}
          {activeTab === 'engagement' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalLikes}</p>
                  <p className="text-gray-600">Total Likes</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <MessageSquare className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalMessages}</p>
                  <p className="text-gray-600">Messages Received</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.avgViewDuration}</p>
                  <p className="text-gray-600">Avg. View Duration</p>
                </div>
              </div>
            </div>
          )}

          {/* Revenue Tab */}
          {activeTab === 'revenue' && (
            <div className="space-y-8">
              {/* Revenue Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Price</h3>
                  <p className="text-3xl font-bold text-green-600">
                    {formatKRW(convertToKRW(currentListing.price))}
                  </p>
                  <p className="text-gray-600 mt-1">Listed price</p>
                </div>
                {currentListing.currentBid && (
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Highest Bid</h3>
                    <p className="text-3xl font-bold text-blue-600">
                      {formatKRW(convertToKRW(currentListing.currentBid.price))}
                    </p>
                    <p className="text-gray-600 mt-1">by {currentListing.currentBid.bidder}</p>
                  </div>
                )}
              </div>

              {/* All Offers Section */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">All Offers Received ({currentListing.offers?.length || 0})</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>Sorted by amount (highest first)</span>
                  </div>
                </div>

                {currentListing.offers && currentListing.offers.length > 0 ? (
                  <div className="space-y-4">
                    {currentListing.offers
                      .sort((a, b) => b.amount - a.amount)
                      .map((offer, index) => (
                        <div key={offer.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                          <div className="flex items-start space-x-4">
                            {/* Buyer Avatar */}
                            <img
                              src={offer.buyerAvatar}
                              alt={offer.buyerName}
                              className="h-12 w-12 rounded-full object-cover"
                            />
                            
                            {/* Offer Details */}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-3">
                                  <h4 className="font-semibold text-gray-900">{offer.buyerName}</h4>
                                  {index === 0 && offer.status === 'active' && (
                                    <span className="flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                                      <Crown className="h-3 w-3" />
                                      <span>Highest Offer</span>
                                    </span>
                                  )}
                                </div>
                                <div className="text-right">
                                  <p className="text-xl font-bold text-gray-900">
                                    {formatKRW(convertToKRW(offer.amount))}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    {((offer.amount / currentListing.price) * 100).toFixed(0)}% of asking price
                                  </p>
                                </div>
                              </div>

                              {/* Offer Message */}
                              <p className="text-gray-700 mb-3 bg-gray-50 p-3 rounded-lg italic">
                                "{offer.message}"
                              </p>

                              {/* Offer Meta Info */}
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span>Submitted {offer.submittedAt.toLocaleDateString()} at {offer.submittedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                  <span>•</span>
                                  <span>Valid until {offer.validUntil.toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {getOfferStatusIcon(offer.status)}
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getOfferStatusColor(offer.status)}`}>
                                    {formatOfferStatus(offer.status)}
                                  </span>
                                </div>
                              </div>

                              {/* Action Buttons for Pending Offers */}
                              {offer.status === 'pending' && (
                                <div className="flex space-x-3 mt-4">
                                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                                    Accept Offer
                                  </button>
                                  <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                                    Decline
                                  </button>
                                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                                    Counter Offer
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No offers yet</h4>
                    <p className="text-gray-600">Offers from interested buyers will appear here.</p>
                  </div>
                )}
              </div>
              
              {/* Revenue Calculation */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Insights</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Potential Revenue</span>
                    <span className="font-semibold">{formatKRW(convertToKRW(currentListing.currentBid?.price || currentListing.price))}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Fee (5%)</span>
                    <span className="font-semibold">-{formatKRW(convertToKRW((currentListing.currentBid?.price || currentListing.price) * 0.05))}</span>
                  </div>
                  <hr className="border-gray-300" />
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold text-gray-900">Net Revenue</span>
                    <span className="font-bold text-green-600">{formatKRW(convertToKRW((currentListing.currentBid?.price || currentListing.price) * 0.95))}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
