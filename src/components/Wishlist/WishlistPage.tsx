import React, { useState } from 'react';
import { Heart, Grid, List, Filter, Search, Trash2, ShoppingCart, MessageCircle, Eye, MapPin, Clock, Star, TrendingUp } from 'lucide-react';
import { useWishlist } from '../../contexts/WishlistContext';
import { useNavigate } from 'react-router-dom';
import { formatKRW, convertToKRW } from '../../utils/currency';

const universities = [
  { value: 'snu', label: 'Seoul National University', short: 'SNU' },
  { value: 'yonsei', label: 'Yonsei University', short: 'Yonsei' },
  { value: 'korea', label: 'Korea University', short: 'Korea' },
  { value: 'hanyang', label: 'Hanyang University', short: 'Hanyang' },
  { value: 'sogang', label: 'Sogang University', short: 'Sogang' },
  { value: 'sungkyunkwan', label: 'Sungkyunkwan University', short: 'SKKU' },
  { value: 'ewha', label: 'Ewha Womans University', short: 'Ewha' },
  { value: 'hongik', label: 'Hongik University', short: 'Hongik' }
];

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Filter and sort wishlist items
  const filteredItems = wishlistItems
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return (a.currentBid?.price || a.price) - (b.currentBid?.price || b.price);
        case 'price-high':
          return (b.currentBid?.price || b.price) - (a.currentBid?.price || a.price);
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  const categories = ['all', ...Array.from(new Set(wishlistItems.map(item => item.category)))];

  const handleItemClick = (itemId: string) => {
    navigate(`/item/${itemId}`);
  };

  const handleRemoveFromWishlist = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    removeFromWishlist(itemId);
  };

  const renderGridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredItems.map((item) => {
        const university = universities.find(u => u.value === item.university);
        const displayPrice = item.currentBid ? item.currentBid.price : item.price;
        const displayPriceKRW = convertToKRW(displayPrice);
        const hasBid = !!item.currentBid;

        return (
          <div
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="relative">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {hasBid && (
                <div className="absolute top-3 left-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  <TrendingUp className="h-3 w-3 inline mr-1" />
                  Highest Offer
                </div>
              )}
              <button
                onClick={(e) => handleRemoveFromWishlist(e, item.id)}
                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-red-50 transition-all group/heart"
              >
                <Heart className="h-5 w-5 text-red-500 fill-current group-hover/heart:scale-110 transition-transform" />
              </button>
            </div>
            
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900 truncate flex-1 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <div className="text-xl font-bold text-blue-600 ml-3">
                  {formatKRW(displayPriceKRW)}
                </div>
              </div>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
              
              <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
                <span className="capitalize bg-slate-100 px-3 py-1 rounded-full font-medium">
                  {item.condition}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-amber-400 fill-current" />
                  <span className="font-medium">4.8</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span className="font-medium">{university?.short || 'Unknown'}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-3 w-3" />
                    <span>{item.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="h-3 w-3" />
                    <span>{item.messages}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderListView = () => (
    <div className="space-y-4">
      {filteredItems.map((item) => {
        const university = universities.find(u => u.value === item.university);
        const displayPrice = item.currentBid ? item.currentBid.price : item.price;
        const displayPriceKRW = convertToKRW(displayPrice);
        const hasBid = !!item.currentBid;

        return (
          <div
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
          >
            <div className="flex space-x-6">
              <div className="flex-shrink-0 relative">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="h-24 w-24 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                {hasBid && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    Bid
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex items-center space-x-6 mt-4 text-sm text-slate-500">
                      <span className="capitalize bg-slate-100 px-3 py-1 rounded-full font-medium">
                        {item.condition}
                      </span>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">{university?.short || 'Unknown'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right ml-6">
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {formatKRW(displayPriceKRW)}
                    </div>
                    {hasBid && (
                      <div className="text-sm text-green-600 font-medium mb-3">
                        Highest Offer
                      </div>
                    )}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-amber-400 fill-current" />
                        <span className="text-sm font-medium">4.8</span>
                      </div>
                      <button
                        onClick={(e) => handleRemoveFromWishlist(e, item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors group/heart"
                      >
                        <Heart className="h-5 w-5 fill-current group-hover/heart:scale-110 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-3">
            <Heart className="h-8 w-8 text-white fill-current" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Wishlist</h1>
            <p className="text-slate-600">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
            </p>
          </div>
        </div>

        {wishlistItems.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={clearWishlist}
                className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                <span>Clear All</span>
              </button>
            </div>

            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filters and Search */}
      {wishlistItems.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search wishlist..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-center text-sm text-slate-600 bg-slate-50 rounded-lg px-4 py-2">
              {filteredItems.length} of {wishlistItems.length} items
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Heart className="h-12 w-12 text-red-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Your wishlist is empty</h3>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            Start browsing the marketplace and click the heart icon on items you love to save them here.
          </p>
          <button
            onClick={() => navigate('/marketplace')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
          >
            <ShoppingCart className="h-5 w-5 inline mr-2" />
            Browse Marketplace
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No items found</h3>
          <p className="text-slate-600">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <>
          {viewMode === 'grid' ? renderGridView() : renderListView()}
        </>
      )}
    </div>
  );
}
