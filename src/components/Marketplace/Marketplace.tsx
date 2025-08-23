import React, { useState, useEffect } from 'react';
import { Grid, List, Search, SlidersHorizontal, X, MapPin, GraduationCap, Tag, Star, ChevronDown } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { formatKRW, convertToKRW } from '../../utils/currency';
import ItemCard from './ItemCard';
import ItemDetail from './ItemDetail';

export default function Marketplace() {
  const { items } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [selectedUniversity, setSelectedUniversity] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);

  const categories = [
    { value: 'all', label: 'All Categories', icon: '🏷️' },
    { value: 'Electronics', label: 'Electronics', icon: '📱' },
    { value: 'Books', label: 'Books', icon: '📚' },
    { value: 'Furniture', label: 'Furniture', icon: '🪑' },
    { value: 'Clothing', label: 'Clothing', icon: '👕' },
    { value: 'Sports', label: 'Sports', icon: '⚽' },
    { value: 'Music', label: 'Music', icon: '🎵' },
    { value: 'Appliances', label: 'Appliances', icon: '🏠' }
  ];

  const conditions = [
    { value: 'all', label: 'All Conditions' },
    { value: 'new', label: 'Brand New' },
    { value: 'like-new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' }
  ];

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

  // Filter items based on all criteria
  const filteredItems = items.filter(item => {
    console.log('Filtering item:', item.title, 'University:', item.university, 'Selected:', selectedUniversity);
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesCondition = selectedCondition === 'all' || item.condition === selectedCondition;
    const matchesUniversity = selectedUniversity === 'all' || item.university === selectedUniversity;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const itemPriceKRW = convertToKRW(item.price);
    const matchesPrice = (!priceRange.min || itemPriceKRW >= parseFloat(priceRange.min)) &&
                        (!priceRange.max || itemPriceKRW <= parseFloat(priceRange.max));
    
    const result = matchesCategory && matchesCondition && matchesUniversity && matchesSearch && matchesPrice;
    console.log('Item matches:', result, {
      matchesCategory,
      matchesCondition,
      matchesUniversity,
      matchesSearch,
      matchesPrice
    });
    
    return result;
  });

  // Debug logging
  useEffect(() => {
    console.log('Selected University:', selectedUniversity);
    console.log('Total items:', items.length);
    console.log('Filtered items:', filteredItems.length);
    console.log('Items by university:', items.reduce((acc, item) => {
      acc[item.university] = (acc[item.university] || 0) + 1;
      return acc;
    }, {} as Record<string, number>));
  }, [selectedUniversity, items, filteredItems]);

  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedCondition !== 'all',
    selectedUniversity !== 'all',
    priceRange.min || priceRange.max
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedCondition('all');
    setSelectedUniversity('all');
    setPriceRange({ min: '', max: '' });
  };

  const handleUniversitySelect = (universityValue: string) => {
    console.log('University selected:', universityValue);
    setSelectedUniversity(universityValue);
    setShowUniversityDropdown(false);
  };

  const selectedUniversityLabel = universities.find(u => u.value === selectedUniversity)?.short || 'All Universities';

  if (selectedItem) {
    return <ItemDetail />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketplace</h1>
          <p className="text-gray-600">Discover amazing items from fellow students</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="relative flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full hover:shadow-md transition-all duration-200 bg-white"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
          <div className="flex border border-gray-300 rounded-full overflow-hidden bg-white shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar with University Dropdown */}
      <div className="flex gap-4 mb-6">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search for items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-full focus:ring-2 focus:ring-gray-900 focus:border-transparent shadow-sm text-lg"
          />
        </div>

        {/* University Location Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUniversityDropdown(!showUniversityDropdown)}
            className="flex items-center space-x-2 px-6 py-4 border border-gray-300 rounded-full hover:shadow-md transition-all duration-200 bg-white min-w-[200px] justify-between"
          >
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{selectedUniversityLabel}</span>
            </div>
            <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${showUniversityDropdown ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {showUniversityDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg z-50 max-h-80 overflow-y-auto">
              {universities.map((university) => (
                <button
                  key={university.value}
                  onClick={() => handleUniversitySelect(university.value)}
                  className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl ${
                    selectedUniversity === university.value ? 'bg-gray-100 font-medium' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900">{university.label}</span>
                    {selectedUniversity === university.value && (
                      <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <div className="flex items-center space-x-3">
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  Clear all
                </button>
              )}
              <button
                onClick={() => setShowFilters(false)}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                <Tag className="inline h-4 w-4 mr-2" />
                Category
              </label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map(category => (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`p-3 rounded-xl text-left transition-all duration-200 ${
                      selectedCategory === category.value
                        ? 'bg-gray-900 text-white shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{category.icon}</span>
                      <span className="text-sm font-medium">{category.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Condition Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                <Star className="inline h-4 w-4 mr-2" />
                Condition
              </label>
              <div className="space-y-2">
                {conditions.map(condition => (
                  <button
                    key={condition.value}
                    onClick={() => setSelectedCondition(condition.value)}
                    className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                      selectedCondition === condition.value
                        ? 'bg-gray-900 text-white shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{condition.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                Price Range (₩)
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <input
                    type="number"
                    placeholder="Min price"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
                <div className="text-gray-400">—</div>
                <div className="flex-1">
                  <input
                    type="number"
                    placeholder="Max price"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>₩0</span>
                <span>₩10,000,000+</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center space-x-3 mb-6 flex-wrap">
          <span className="text-sm text-gray-600">Active filters:</span>
          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
              {categories.find(c => c.value === selectedCategory)?.label}
              <button
                onClick={() => setSelectedCategory('all')}
                className="ml-2 hover:bg-gray-700 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {selectedCondition !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
              {conditions.find(c => c.value === selectedCondition)?.label}
              <button
                onClick={() => setSelectedCondition('all')}
                className="ml-2 hover:bg-gray-700 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {selectedUniversity !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
              {universities.find(u => u.value === selectedUniversity)?.short}
              <button
                onClick={() => setSelectedUniversity('all')}
                className="ml-2 hover:bg-gray-700 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {(priceRange.min || priceRange.max) && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
              ₩{priceRange.min || '0'} - ₩{priceRange.max || '∞'}
              <button
                onClick={() => setPriceRange({ min: '', max: '' })}
                className="ml-2 hover:bg-gray-700 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-600">
          <span className="font-semibold">{filteredItems.length}</span> {filteredItems.length === 1 ? 'item' : 'items'} found
          {selectedUniversity !== 'all' && (
            <span className="ml-2 text-gray-500">
              from {universities.find(u => u.value === selectedUniversity)?.short}
            </span>
          )}
        </p>
      </div>

      {/* Items Grid/List */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-300 mb-6">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No items found</h3>
          <p className="text-gray-600 mb-6">
            {selectedUniversity !== 'all' 
              ? `No items available from ${universities.find(u => u.value === selectedUniversity)?.short}. Try selecting a different university or adjusting your filters.`
              : 'Try adjusting your search criteria or filters'
            }
          </p>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
            >
              Clear all filters
            </button>
            )}
        </div>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          : 'space-y-4'
        }>
          {filteredItems.map(item => (
            <ItemCard 
              key={item.id} 
              item={item} 
              viewMode={viewMode}
              onItemClick={setSelectedItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
