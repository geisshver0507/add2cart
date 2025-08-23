import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Clock, Star, TrendingUp, User } from 'lucide-react';
import { Item } from '../../types';
import { formatKRW, convertToKRW } from '../../utils/currency';
import { useWishlist } from '../../contexts/WishlistContext';

interface ItemCardProps {
  item: Item;
  viewMode: 'grid' | 'list';
}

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

export default function ItemCard({ item, viewMode }: ItemCardProps) {
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleClick = () => {
    navigate(`/item/${item.id}`);
  };

  const handleSellerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/seller/${item.sellerId}`);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWishlist(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  const university = universities.find(u => u.value === item.university);
  
  // Use current bid price if available, otherwise use original price
  const displayPrice = item.currentBid ? item.currentBid.price : item.price;
  const displayPriceKRW = convertToKRW(displayPrice);
  const hasBid = !!item.currentBid;
  const isWishlisted = isInWishlist(item.id);

  if (viewMode === 'list') {
    return (
      <div 
        onClick={handleClick}
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer hover:border-blue-300"
      >
        <div className="flex space-x-6">
          <div className="flex-shrink-0">
            <img
              src={item.images[0]}
              alt={item.title}
              className="h-24 w-24 object-cover rounded-lg hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 truncate hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                
                {/* Seller Info - Clickable */}
                <div 
                  onClick={handleSellerClick}
                  className="flex items-center space-x-2 mt-2 text-sm text-blue-600 hover:text-blue-800 cursor-pointer w-fit"
                >
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-3 w-3 text-blue-600" />
                  </div>
                  <span className="font-medium hover:underline">{item.sellerName}</span>
                </div>

                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <span className="capitalize bg-gray-100 px-2 py-1 rounded">{item.condition}</span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{university?.short || 'Unknown'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="text-2xl font-bold text-gray-900">{formatKRW(displayPriceKRW)}</div>
                {hasBid && (
                  <div className="text-sm text-green-600 font-medium mt-1">Highest Offer</div>
                )}
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">4.8</span>
                  </div>
                  <button 
                    onClick={handleWishlistToggle}
                    className={`p-1 rounded-full transition-colors ${
                      isWishlisted 
                        ? 'text-red-500 hover:text-red-600' 
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group hover:border-blue-300 hover:-translate-y-1"
    >
      <div className="relative">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasBid && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            Highest Offer
          </div>
        )}
        <button 
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg transition-all hover:scale-110 ${
            isWishlisted 
              ? 'text-red-500 hover:bg-red-50' 
              : 'text-gray-600 hover:text-red-500 hover:bg-gray-50'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 truncate flex-1 group-hover:text-blue-600 transition-colors">{item.title}</h3>
          <div className="text-xl font-bold text-gray-900 ml-2">{formatKRW(displayPriceKRW)}</div>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        
        {/* Seller Info - Clickable */}
        <div 
          onClick={handleSellerClick}
          className="flex items-center space-x-2 mb-3 text-sm text-blue-600 hover:text-blue-800 cursor-pointer w-fit"
        >
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-3 w-3 text-blue-600" />
          </div>
          <span className="font-medium hover:underline">{item.sellerName}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="capitalize bg-gray-100 px-2 py-1 rounded">{item.condition}</span>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span>4.8</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <MapPin className="h-3 w-3" />
            <span>{university?.short || 'Unknown'}</span>
          </div>
          <span>{new Date(item.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
