import React from 'react';
import { Trophy, Star, TrendingUp, Award, Crown, Medal } from 'lucide-react';
import { formatKRW, convertToKRW } from '../../utils/currency';

interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  bits: number;
  reputation: number;
  totalSales: number;
  rank: number;
  badge: 'gold' | 'silver' | 'bronze' | 'none';
}

const leaderboardData: LeaderboardUser[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    bits: 2850,
    reputation: 4.9,
    totalSales: 45,
    rank: 1,
    badge: 'gold'
  },
  {
    id: '2',
    name: 'Mike Johnson',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    bits: 2340,
    reputation: 4.8,
    totalSales: 38,
    rank: 2,
    badge: 'silver'
  },
  {
    id: '3',
    name: 'Alex Rivera',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    bits: 2120,
    reputation: 4.7,
    totalSales: 32,
    rank: 3,
    badge: 'bronze'
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    bits: 1890,
    reputation: 4.6,
    totalSales: 28,
    rank: 4,
    badge: 'none'
  },
  {
    id: '5',
    name: 'James Wilson',
    avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    bits: 1650,
    reputation: 4.5,
    totalSales: 24,
    rank: 5,
    badge: 'none'
  }
];

export default function Leaderboard() {
  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case 'gold':
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 'silver':
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 'bronze':
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return null;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Trophy className="h-8 w-8 text-yellow-500" />
          <h1 className="text-3xl font-bold text-gray-900">Leaderboard</h1>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Top performers in our campus marketplace community. Earn bits and build your reputation by completing successful transactions!
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">2,500+</div>
          <div className="text-gray-600">Active Traders</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">15,000+</div>
          <div className="text-gray-600">Successful Trades</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">{formatKRW(convertToKRW(2000000))}</div>
          <div className="text-gray-600">Total Volume</div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Top Traders This Month</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {leaderboardData.map((user, index) => (
            <div key={user.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                {/* Rank */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${getRankColor(user.rank)}`}>
                  {user.rank}
                </div>

                {/* Avatar and Badge */}
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  {user.badge !== 'none' && (
                    <div className="absolute -top-1 -right-1">
                      {getBadgeIcon(user.badge)}
                    </div>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span>{user.reputation} rating</span>
                    <span className="text-gray-400">•</span>
                    <span>{user.totalSales} sales</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-lg font-bold text-gray-900">
                    <span>⚡</span>
                    <span>{user.bits.toLocaleString()}</span>
                  </div>
                  <div className="text-sm text-gray-600">bits earned</div>
                </div>

                {/* Trend */}
                <div className="text-green-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How to Earn Section */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Earn Bits & Climb the Leaderboard</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <div className="bg-blue-100 rounded-full p-2">
              <Trophy className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Complete Sales</h4>
              <p className="text-sm text-gray-600">Earn 50 bits for each successful sale</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-green-100 rounded-full p-2">
              <Star className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Get Reviews</h4>
              <p className="text-sm text-gray-600">Earn 25 bits for each 5-star review</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-purple-100 rounded-full p-2">
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Quick Responses</h4>
              <p className="text-sm text-gray-600">Bonus bits for fast message replies</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-yellow-100 rounded-full p-2">
              <Award className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Monthly Bonuses</h4>
              <p className="text-sm text-gray-600">Extra rewards for top performers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
