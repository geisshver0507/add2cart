import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Eye, Heart, MessageSquare, TrendingUp, TrendingDown,
  Calendar, Clock, MapPin, Users, DollarSign, Target, Share2,
  Download, Filter, BarChart3, PieChart, LineChart, Activity,
  User, CheckCircle, XCircle, AlertCircle, Crown, Edit, Package,
  Zap, Star, Globe, Smartphone, Monitor, Tablet, MousePointer,
  ArrowUpRight, ArrowDownRight, Sparkles, Award, Timer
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
  const [animatedValues, setAnimatedValues] = useState({
    views: 0,
    likes: 0,
    messages: 0,
    conversionRate: 0
  });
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

  // Generate analytics data based on listing
  const analyticsData = {
    totalViews: currentListing?.views || 0,
    totalLikes: currentListing?.likes || 0,
    totalMessages: currentListing?.messages || 0,
    conversionRate: currentListing ? ((currentListing.messages / currentListing.views) * 100).toFixed(1) : '0',
    avgViewDuration: '2m 34s',
    bounceRate: '23%',
    topTrafficSources: [
      { source: 'Search', percentage: 45, count: Math.floor((currentListing?.views || 0) * 0.45), color: 'bg-blue-500' },
      { source: 'Category Browse', percentage: 32, count: Math.floor((currentListing?.views || 0) * 0.32), color: 'bg-green-500' },
      { source: 'Direct Link', percentage: 15, count: Math.floor((currentListing?.views || 0) * 0.15), color: 'bg-purple-500' },
      { source: 'Social Share', percentage: 8, count: Math.floor((currentListing?.views || 0) * 0.08), color: 'bg-orange-500' }
    ],
    viewsOverTime: [
      { date: '2024-01-15', views: 12, likes: 2, messages: 1 },
      { date: '2024-01-16', views: 18, likes: 3, messages: 2 },
      { date: '2024-01-17', views: 25, likes: 4, messages: 2 },
      { date: '2024-01-18', views: 31, likes: 5, messages: 3 },
      { date: '2024-01-19', views: 28, likes: 3, messages: 2 },
      { date: '2024-01-20', views: 35, likes: 6, messages: 4 },
      { date: '2024-01-21', views: 42, likes: 8, messages: 5 },
      { date: '2024-01-22', views: 43, likes: 7, messages: 3 }
    ],
    deviceBreakdown: [
      { device: 'Mobile', percentage: 68, icon: Smartphone, color: 'text-blue-600' },
      { device: 'Desktop', percentage: 24, icon: Monitor, color: 'text-green-600' },
      { device: 'Tablet', percentage: 8, icon: Tablet, color: 'text-purple-600' }
    ],
    demographics: {
      universities: [
        { name: 'Seoul National University', percentage: 35, color: 'bg-blue-500' },
        { name: 'Yonsei University', percentage: 28, color: 'bg-green-500' },
        { name: 'Korea University', percentage: 22, color: 'bg-red-500' },
        { name: 'KAIST', percentage: 15, color: 'bg-purple-500' }
      ],
      interests: [
        { category: 'Electronics', percentage: 45, color: 'bg-indigo-500' },
        { category: 'Study Materials', percentage: 25, color: 'bg-emerald-500' },
        { category: 'Gaming', percentage: 20, color: 'bg-orange-500' },
        { category: 'Lifestyle', percentage: 10, color: 'bg-pink-500' }
      ]
    },
    hourlyActivity: [
      { hour: '00', activity: 5 }, { hour: '01', activity: 3 }, { hour: '02', activity: 2 },
      { hour: '03', activity: 1 }, { hour: '04', activity: 1 }, { hour: '05', activity: 2 },
      { hour: '06', activity: 8 }, { hour: '07', activity: 15 }, { hour: '08', activity: 22 },
      { hour: '09', activity: 28 }, { hour: '10', activity: 35 }, { hour: '11', activity: 42 },
      { hour: '12', activity: 48 }, { hour: '13', activity: 45 }, { hour: '14', activity: 38 },
      { hour: '15', activity: 32 }, { hour: '16', activity: 28 }, { hour: '17', activity: 25 },
      { hour: '18', activity: 30 }, { hour: '19', activity: 35 }, { hour: '20', activity: 40 },
      { hour: '21', activity: 38 }, { hour: '22', activity: 25 }, { hour: '23', activity: 12 }
    ]
  };

  // Animate numbers on mount
  useEffect(() => {
    if (currentListing) {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        setAnimatedValues({
          views: Math.floor(currentListing.views * easeOut),
          likes: Math.floor((currentListing.likes || 0) * easeOut),
          messages: Math.floor(currentListing.messages * easeOut),
          conversionRate: parseFloat((parseFloat(analyticsData.conversionRate) * easeOut).toFixed(1))
        });
        
        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
      
      return () => clearInterval(timer);
    }
  }, [currentListing, analyticsData.conversionRate]);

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

  const handleMarkAsSold = () => {
    if (listing && user) {
      updateItem(listing.id, { status: 'sold' as any });
      alert('Item marked as sold successfully!');
      navigate('/profile');
    } else {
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
      updateItem(listing.id, {
        title: editFormData.title,
        description: editFormData.description,
        price: parseInt(editFormData.price),
        condition: editFormData.condition
      });
      setShowEditForm(false);
      alert('Listing updated successfully!');
    } else {
      setShowEditForm(false);
      alert('Demo listing updated! In a real app, this would update the database.');
    }
  };

  const AdvancedStatCard = ({ title, value, change, icon: Icon, color = 'blue', gradient, animatedValue }: any) => (
    <div className={`relative overflow-hidden rounded-2xl p-6 ${gradient} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <Icon className="w-full h-full" />
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-sm`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          {change && (
            <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${
              change.startsWith('+') 
                ? 'bg-green-100/80 text-green-800' 
                : 'bg-red-100/80 text-red-800'
            }`}>
              {change.startsWith('+') ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        <p className="text-white/80 text-sm font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold text-white">
          {animatedValue !== undefined ? animatedValue.toLocaleString() : value}
        </p>
      </div>
    </div>
  );

  const CircularProgress = ({ percentage, size = 120, strokeWidth = 8, color = '#3B82F6' }: any) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
    
    return (
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">{percentage}%</span>
        </div>
      </div>
    );
  };

  const AnimatedChart = ({ data, maxHeight = 100 }: any) => (
    <div className="flex items-end justify-between h-32 space-x-1">
      {data.map((item: any, index: number) => (
        <div key={index} className="flex flex-col items-center space-y-2 flex-1">
          <div 
            className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-1000 ease-out hover:from-blue-600 hover:to-blue-500 cursor-pointer"
            style={{ 
              height: `${(item.views / Math.max(...data.map((d: any) => d.views))) * maxHeight}px`,
              animationDelay: `${index * 100}ms`
            }}
          />
          <span className="text-xs text-gray-500 font-medium">
            {new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' })}
          </span>
        </div>
      ))}
    </div>
  );

  const HeatmapChart = ({ data }: any) => (
    <div className="grid grid-cols-12 gap-1">
      {data.map((item: any, index: number) => (
        <div
          key={index}
          className={`aspect-square rounded-sm transition-all duration-300 hover:scale-110 cursor-pointer ${
            item.activity > 40 ? 'bg-blue-600' :
            item.activity > 30 ? 'bg-blue-500' :
            item.activity > 20 ? 'bg-blue-400' :
            item.activity > 10 ? 'bg-blue-300' :
            item.activity > 5 ? 'bg-blue-200' : 'bg-gray-200'
          }`}
          title={`${item.hour}:00 - ${item.activity} views`}
        />
      ))}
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-gray-50 min-h-screen">
      {/* Edit Form Modal */}
      {showEditForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={editFormData.description}
                  onChange={e => setEditFormData({...editFormData, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₩)</label>
                  <input
                    type="number"
                    value={editFormData.price}
                    onChange={e => setEditFormData({...editFormData, price: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                  <select
                    value={editFormData.condition}
                    onChange={e => setEditFormData({...editFormData, condition: e.target.value as 'new' | 'used' | 'refurbished'})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditForm(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Profile</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full -translate-y-32 translate-x-32 opacity-50"></div>
          <div className="relative z-10">
            <div className="flex items-start space-x-6">
              <div className="relative">
                <img
                  src={currentListing.images[0]}
                  alt={currentListing.title}
                  className="h-24 w-24 rounded-2xl object-cover shadow-lg"
                />
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-green-400 to-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                  Live
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{currentListing.title}</h1>
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Listed {currentListing.createdAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4" />
                    <span className="capitalize">{currentListing.condition}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4" />
                    <span>{currentListing.category}</span>
                  </div>
                  {currentListing.status === 'sold' && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                      SOLD
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-6 mb-6">
                  <div className="text-2xl font-bold text-gray-900">
                    {formatKRW(convertToKRW(currentListing.currentBid?.price || currentListing.price))}
                  </div>
                  {currentListing.currentBid && (
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-4 py-2 rounded-full">
                      <Crown className="h-4 w-4" />
                      <span className="font-medium">Highest Bid</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleEditListing}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                {currentListing.status !== 'sold' && (
                  <button
                    onClick={handleMarkAsSold}
                    className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg"
                  >
                    <Package className="h-4 w-4" />
                    <span>Mark Sold</span>
                  </button>
                )}
                <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-all">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm border border-gray-200">
          {[
            { id: '7d', label: 'Last 7 days' },
            { id: '30d', label: 'Last 30 days' },
            { id: '90d', label: 'Last 3 months' },
            { id: 'all', label: 'All time' }
          ].map(range => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                timeRange === range.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
        <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all shadow-sm">
          <Filter className="h-4 w-4" />
          <span>Advanced Filters</span>
        </button>
      </div>

      {/* Advanced Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdvancedStatCard
          title="Total Views"
          value={analyticsData.totalViews.toLocaleString()}
          change="+12.5%"
          icon={Eye}
          gradient="bg-gradient-to-br from-blue-600 to-blue-700"
          animatedValue={animatedValues.views}
        />
        <AdvancedStatCard
          title="Likes"
          value={analyticsData.totalLikes.toLocaleString()}
          change="+8.3%"
          icon={Heart}
          gradient="bg-gradient-to-br from-red-500 to-pink-600"
          animatedValue={animatedValues.likes}
        />
        <AdvancedStatCard
          title="Messages"
          value={analyticsData.totalMessages.toLocaleString()}
          change="+15.2%"
          icon={MessageSquare}
          gradient="bg-gradient-to-br from-green-500 to-emerald-600"
          animatedValue={animatedValues.messages}
        />
        <AdvancedStatCard
          title="Conversion Rate"
          value={`${analyticsData.conversionRate}%`}
          change="+2.1%"
          icon={Target}
          gradient="bg-gradient-to-br from-purple-600 to-indigo-700"
          animatedValue={animatedValues.conversionRate}
        />
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50">
          <nav className="flex space-x-8 px-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'audience', label: 'Audience', icon: Users },
              { id: 'engagement', label: 'Engagement', icon: Activity },
              { id: 'revenue', label: 'Revenue', icon: DollarSign }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-6 px-1 border-b-2 font-medium text-sm transition-all ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 transform scale-105'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Advanced Views Chart */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Performance Analytics</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Views</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Engagement</span>
                    </div>
                  </div>
                </div>
                <AnimatedChart data={analyticsData.viewsOverTime} />
              </div>

              {/* Traffic Sources with Advanced Visualization */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Traffic Sources</h3>
                  <div className="space-y-4">
                    {analyticsData.topTrafficSources.map((source, index) => (
                      <div key={index} className="relative">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 ${source.color} rounded-full`}></div>
                            <span className="font-medium text-gray-900">{source.source}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-bold text-gray-900">{source.percentage}%</span>
                            <p className="text-sm text-gray-500">{source.count} views</p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 ${source.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${source.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Device Breakdown */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Device Breakdown</h3>
                  <div className="space-y-6">
                    {analyticsData.deviceBreakdown.map((device, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-xl bg-gray-100 ${device.color}`}>
                            <device.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{device.device}</p>
                            <p className="text-sm text-gray-500">{device.percentage}% of traffic</p>
                          </div>
                        </div>
                        <CircularProgress 
                          percentage={device.percentage} 
                          size={60} 
                          strokeWidth={6}
                          color={device.color === 'text-blue-600' ? '#3B82F6' : device.color === 'text-green-600' ? '#10B981' : '#8B5CF6'}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Activity Heatmap */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Hourly Activity Heatmap</h3>
                <p className="text-gray-600 mb-6">Peak viewing hours throughout the day</p>
                <HeatmapChart data={analyticsData.hourlyActivity} />
                <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>
              </div>
            </div>
          )}

          {/* Audience Tab */}
          {activeTab === 'audience' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Universities */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <Globe className="h-6 w-6 text-blue-600" />
                    <span>Top Universities</span>
                  </h3>
                  <div className="space-y-4">
                    {analyticsData.demographics.universities.map((uni, index) => (
                      <div key={index} className="relative">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{uni.name}</span>
                          <span className="font-bold text-blue-600">{uni.percentage}%</span>
                        </div>
                        <div className="w-full bg-white/50 rounded-full h-3">
                          <div 
                            className={`h-3 ${uni.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${uni.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <Sparkles className="h-6 w-6 text-green-600" />
                    <span>Audience Interests</span>
                  </h3>
                  <div className="space-y-4">
                    {analyticsData.demographics.interests.map((interest, index) => (
                      <div key={index} className="relative">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{interest.category}</span>
                          <span className="font-bold text-green-600">{interest.percentage}%</span>
                        </div>
                        <div className="w-full bg-white/50 rounded-full h-3">
                          <div 
                            className={`h-3 ${interest.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${interest.percentage}%` }}
                          ></div>
                        </div>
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
                <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8 text-center border border-red-100">
                  <div className="bg-white/50 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-red-500" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{analyticsData.totalLikes}</p>
                  <p className="text-red-600 font-medium">Total Likes</p>
                  <div className="mt-4 flex items-center justify-center space-x-1 text-sm text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+8.3% this week</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center border border-blue-100">
                  <div className="bg-white/50 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <MessageSquare className="h-8 w-8 text-blue-500" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{analyticsData.totalMessages}</p>
                  <p className="text-blue-600 font-medium">Messages Received</p>
                  <div className="mt-4 flex items-center justify-center space-x-1 text-sm text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+15.2% this week</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 text-center border border-green-100">
                  <div className="bg-white/50 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Timer className="h-8 w-8 text-green-500" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{analyticsData.avgViewDuration}</p>
                  <p className="text-green-600 font-medium">Avg. View Duration</p>
                  <div className="mt-4 flex items-center justify-center space-x-1 text-sm text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+5.7% this week</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Revenue Tab */}
          {activeTab === 'revenue' && (
            <div className="space-y-8">
              {/* Revenue Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 border border-green-200">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-white/50 rounded-xl p-3">
                      <DollarSign className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Current Price</h3>
                      <p className="text-sm text-gray-600">Listed price</p>
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-green-600">
                    {formatKRW(convertToKRW(currentListing.price))}
                  </p>
                </div>
                {currentListing.currentBid && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 border border-blue-200">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-white/50 rounded-xl p-3">
                        <Crown className="h-8 w-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Highest Bid</h3>
                        <p className="text-sm text-gray-600">by {currentListing.currentBid.bidder}</p>
                      </div>
                    </div>
                    <p className="text-4xl font-bold text-blue-600">
                      {formatKRW(convertToKRW(currentListing.currentBid.price))}
                    </p>
                  </div>
                )}
              </div>

              {/* All Offers Section */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                    <Award className="h-6 w-6 text-purple-600" />
                    <span>All Offers Received ({currentListing.offers?.length || 0})</span>
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>Sorted by amount (highest first)</span>
                  </div>
                </div>

                {currentListing.offers && currentListing.offers.length > 0 ? (
                  <div className="space-y-6">
                    {currentListing.offers
                      .sort((a, b) => b.amount - a.amount)
                      .map((offer, index) => (
                        <div key={offer.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                          <div className="flex items-start space-x-6">
                            {/* Buyer Avatar */}
                            <div className="relative">
                              <img
                                src={offer.buyerAvatar}
                                alt={offer.buyerName}
                                className="h-16 w-16 rounded-2xl object-cover shadow-lg"
                              />
                              {index === 0 && offer.status === 'active' && (
                                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                  #1
                                </div>
                              )}
                            </div>
                            
                            {/* Offer Details */}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <h4 className="font-bold text-gray-900 text-lg">{offer.buyerName}</h4>
                                  {index === 0 && offer.status === 'active' && (
                                    <span className="flex items-center space-x-1 bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                                      <Crown className="h-4 w-4" />
                                      <span>Highest Offer</span>
                                    </span>
                                  )}
                                </div>
                                <div className="text-right">
                                  <p className="text-2xl font-bold text-gray-900">
                                    {formatKRW(convertToKRW(offer.amount))}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    {((offer.amount / currentListing.price) * 100).toFixed(0)}% of asking price
                                  </p>
                                </div>
                              </div>

                              {/* Offer Message */}
                              <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl mb-4">
                                <p className="text-gray-700 italic">"{offer.message}"</p>
                              </div>

                              {/* Offer Meta Info */}
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span>Submitted {offer.submittedAt.toLocaleDateString()} at {offer.submittedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                  <span>•</span>
                                  <span>Valid until {offer.validUntil.toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {getOfferStatusIcon(offer.status)}
                                  <span className={`px-4 py-2 rounded-full text-sm font-medium border ${getOfferStatusColor(offer.status)}`}>
                                    {formatOfferStatus(offer.status)}
                                  </span>
                                </div>
                              </div>

                              {/* Action Buttons for Pending Offers */}
                              {offer.status === 'pending' && (
                                <div className="flex space-x-3 mt-6">
                                  <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 font-medium">
                                    Accept Offer
                                  </button>
                                  <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 font-medium">
                                    Decline
                                  </button>
                                  <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all font-medium">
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
                  <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-200">
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                      <DollarSign className="h-12 w-12 text-blue-600" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">No offers yet</h4>
                    <p className="text-gray-600 max-w-md mx-auto">Offers from interested buyers will appear here. Share your listing to get more visibility!</p>
                  </div>
                )}
              </div>
              
              {/* Revenue Calculation */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <Zap className="h-6 w-6 text-purple-600" />
                  <span>Revenue Breakdown</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-purple-200">
                    <span className="text-gray-700 font-medium">Potential Revenue</span>
                    <span className="font-bold text-xl">{formatKRW(convertToKRW(currentListing.currentBid?.price || currentListing.price))}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-purple-200">
                    <span className="text-gray-700 font-medium">Platform Fee (5%)</span>
                    <span className="font-bold text-xl text-red-600">-{formatKRW(convertToKRW((currentListing.currentBid?.price || currentListing.price) * 0.05))}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl px-4">
                    <span className="font-bold text-gray-900 text-lg">Net Revenue</span>
                    <span className="font-bold text-2xl text-green-600">{formatKRW(convertToKRW((currentListing.currentBid?.price || currentListing.price) * 0.95))}</span>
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
