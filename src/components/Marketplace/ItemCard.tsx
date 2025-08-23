import React from 'react';
import { Heart, MapPin, Clock, Star, TrendingUp } from 'lucide-react';
import { Item } from '../../types';
import { formatKRW, convertToKRW } from '../../utils/currency';

interface ItemCardProps {
  item: Item;
  viewMode: 'grid' | 'list';
  onItemClick: (itemId: string) => void;
}

export default function ItemCard({ item, viewMode, onItemClick }: ItemCardProps) {
  const handleClick = () => {
    onItemClick(item.id);
  };

  if (viewMode === 'list') {
    return (
      <div 
        onClick={handleClick}
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
      >
        <div className="flex space-x-6">
          <div className="flex-shrink-0">
            <img
              src={item.images[0]}
              alt={item.title}
              className="h-24 w-24 object-cover rounded-lg"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 truncate">{item.title}</h3>
                <p className="text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <span className="capitalize bg-gray-100 px-2 py-1 rounded">{item.condition}</span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{new Date(item.postedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="text-2xl font-bold text-gray-900">{formatKRW(convertToKRW(item.price))}</div>
                {item.highestBid && (
                  <div className="text-sm text-green-600 font-medium">
                    Highest offer: {formatKRW(convertToKRW(item.highestBid))}
                  </div>
                )}
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{item.sellerRating}</span>
                  </div>
                  <button className="p-1 text-gray-400 hover:text-red-500">
                    <Heart className="h-4 w-4" />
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
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="relative">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
          <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
        </button>
        {item.highestBid && (
          <div className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <TrendingUp className="h-3 w-3" />
            <span>Bidding</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 truncate flex-1">{item.title}</h3>
          <div className="text-xl font-bold text-gray-900 ml-2">{formatKRW(convertToKRW(item.price))}</div>
        </div>
        
        {item.highestBid && (
          <div className="text-sm text-green-600 font-medium mb-2">
            Highest offer: {formatKRW(convertToKRW(item.highestBid))}
          </div>
        )}
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="capitalize bg-gray-100 px-2 py-1 rounded">{item.condition}</span>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span>{item.sellerRating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <MapPin className="h-3 w-3" />
            <span>{item.location}</span>
          </div>
          <span>{new Date(item.postedDate).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
