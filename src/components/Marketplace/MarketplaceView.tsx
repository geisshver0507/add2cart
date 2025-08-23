import React, { useState } from 'react';
import { Search, Filter, Grid, List, Star, Heart, Eye, MapPin, ChevronDown } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { formatKRW, convertToKRW } from '../../utils/currency';
import ItemDetailModal from './ItemDetailModal';
import Footer from '../Layout/Footer';
import { Item } from '../../types';

export default function MarketplaceView() {
  const { items } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUniversity, setSelectedUniversity] = useState('all');
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [showItemModal, setShowItemModal] = useState(false);

  const categories = ['all', 'Electronics', 'Books', 'Furniture', 'Appliances', 'Transportation'];

  const universities = [
    { value: 'all', label: 'All Universities', short: 'All Universities' },
    { value: 'snu', label: 'Seoul National University', short: 'SNU' },
    { value: 'yonsei', label: 'Yonsei University', short: 'Yonsei' },
    { value: 'korea', label: 'Korea University', short: 'Korea' },
    { value: 'hanyang', label: 'Hanyang University', short: 'Hanyang' },
    { value: 'sogang', label: 'Sogang University', short: 'Sogang' },
    { value: 'sungkyunkwan', label: 'Sungkyunkwan University', short: 'SKKU' },
    { value: 'ewha', label: 'Ewha Womans University', short: 'Ewha' },
    { value: 'hongik', label: 'Hongik University', short: 'Hongik' }
  ];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesUniversity = selectedUniversity === 'all' || item.university === selectedUniversity;
    return matchesSearch && matchesCategory && matchesUniversity;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'popular':
        return b.views - a.views;
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const handleUniversitySelect = (universityValue: string) => {
    setSelectedUniversity(universityValue);
    setShowUniversityDropdown(false);
  };

  const handleItemClick = (item: Item) => {
    setSelectedItem(item);
    setShowItemModal(true);
  };

  const handleCloseModal = () => {
    setShowItemModal(false);
    setSelectedItem(null);
  };

  const selectedUniversityLabel = universities.find(u => u.value === selectedUniversity)?.short || 'All Universities';

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketplace</h1>
            <p className="text-gray-600">Discover amazing deals from your fellow students</p>
          </div>

          {/* Search Bar with University Dropdown */}
          <div className="flex gap-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              />
            </div>

            {/* University Location Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowUniversityDropdown(!showUniversityDropdown)}
                className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:shadow-md transition-all duration-200 bg-white min-w-[200px] justify-between"
              >
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{selectedUniversityLabel}</span>
                </div>
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${showUniversityDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {showUniversityDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                  {universities.map((university) => (
                    <button
                      key={university.value}
                      onClick={() => handleUniversitySelect(university.value)}
                      className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                        selectedUniversity === university.value ? 'bg-blue-50 font-medium text-blue-700' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-900">{university.label}</span>
                        {selectedUniversity === university.value && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Category Filter */}
              <div className="lg:w-48">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="lg:w-48">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>

              {/* View Toggle */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {sortedItems.length} of {items.length} items
              {selectedUniversity !== 'all' && (
                <span className="ml-2 text-gray-500">
                  from {universities.find(u => u.value === selectedUniversity)?.short}
                </span>
              )}
            </p>
          </div>

          {/* Items Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
              {sortedItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer"
                >
                  <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xl font-bold text-gray-900">{formatKRW(convertToKRW(item.price))}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{universities.find(u => u.value === item.university)?.short || 'Unknown'}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{item.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4 mb-16">
              {sortedItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow group flex cursor-pointer"
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-32 h-32 object-cover rounded-lg mr-6"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{formatKRW(convertToKRW(item.price))}</div>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face`}
                          alt={item.sellerName}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{item.sellerName}</div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <MapPin className="h-3 w-3" />
                            <span>{universities.find(u => u.value === item.university)?.short || 'Unknown'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{item.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>0</span>
                        </div>
                        <span className="capitalize">{item.condition}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sortedItems.length === 0 && (
            <div className="text-center py-12 mb-16">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">
                {selectedUniversity !== 'all' 
                  ? `No items available from ${universities.find(u => u.value === selectedUniversity)?.short}. Try selecting a different university.`
                  : 'Try adjusting your search or filters'
                }
              </p>
            </div>
          )}

          {/* Item Detail Modal */}
          {selectedItem && (
            <ItemDetailModal
              item={selectedItem}
              isOpen={showItemModal}
              onClose={handleCloseModal}
            />
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
