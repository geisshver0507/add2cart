import React, { useState } from 'react';
import { Trophy, Medal, Award, Star, TrendingUp, Users, Calendar, Coins } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import UserAvatar from '../Common/UserAvatar';
import UserLink from '../Common/UserLink';
import Footer from '../Layout/Footer';

export default function LeaderboardView() {
  const { leaderboard, getUserBitsTransactions } = useApp();
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'month' | 'week'>('all');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-8 w-8 text-yellow-500" />;
      case 2:
        return <Medal className="h-8 w-8 text-gray-400" />;
      case 3:
        return <Award className="h-8 w-8 text-amber-600" />;
      default:
        return <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">{rank}</div>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-amber-400 to-amber-600';
      default:
        return 'from-blue-500 to-blue-600';
    }
  };

  const currentUserRank = leaderboard.find(entry => entry.user.id === user?.id);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="h-12 w-12 text-yellow-500 mr-3" />
              <h1 className="text-4xl font-bold text-gray-900">Seller Leaderboard</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Top sellers ranked by positive reviews, completed sales, and community engagement
            </p>
          </div>

          {/* Period Filter */}
          <div className="flex justify-center">
            <div className="bg-white rounded-lg p-1 shadow-sm border">
              {(['all', 'month', 'week'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-6 py-2 rounded-md font-medium transition-colors capitalize ${
                    selectedPeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {period === 'all' ? 'All Time' : `This ${period}`}
                </button>
              ))}
            </div>
          </div>

          {/* Current User Rank (if applicable) */}
          {currentUserRank && user?.role === 'user' && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getRankIcon(currentUserRank.rank)}
                    <span className="text-2xl font-bold text-gray-900">Your Rank: #{currentUserRank.rank}</span>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {currentUserRank.badge}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{currentUserRank.score} pts</div>
                  <div className="text-sm text-gray-600">Total Score</div>
                </div>
              </div>
            </div>
          )}

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {leaderboard.slice(0, 3).map((entry, index) => (
              <div
                key={entry.user.id}
                className={`relative bg-gradient-to-br ${getRankColor(entry.rank)} rounded-2xl p-6 text-white transform ${
                  entry.rank === 1 ? 'md:scale-110 md:-mt-4' : ''
                }`}
              >
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  <UserAvatar
                    userId={entry.user.id}
                    name={entry.user.name}
                    avatar={entry.user.avatar}
                    size="lg"
                    className="justify-center mb-4"
                  />
                  
                  <UserLink 
                    userId={entry.user.id} 
                    name={entry.user.name}
                    className="text-xl font-bold mb-1 text-white hover:text-blue-100 block"
                  />
                  <p className="text-sm opacity-90 mb-3">{entry.badge}</p>
                  
                  <div className="bg-white bg-opacity-20 rounded-lg p-3 mb-4">
                    <div className="text-2xl font-bold">{entry.score}</div>
                    <div className="text-sm opacity-90">Total Points</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-white bg-opacity-20 rounded-lg p-2">
                      <div className="font-semibold">{entry.user.totalSales}</div>
                      <div className="opacity-90">Sales</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-2">
                      <div className="font-semibold">{entry.user.positiveReviews}</div>
                      <div className="opacity-90">Reviews</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full Leaderboard */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-16">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Complete Rankings
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {leaderboard.map((entry) => (
                <div
                  key={entry.user.id}
                  className={`p-6 hover:bg-gray-50 transition-colors ${
                    entry.user.id === user?.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getRankIcon(entry.rank)}
                      </div>
                      
                      <UserAvatar
                        userId={entry.user.id}
                        name={entry.user.name}
                        avatar={entry.user.avatar}
                        size="md"
                      />
                      
                      <div>
                        <UserLink 
                          userId={entry.user.id} 
                          name={entry.user.name}
                          className="text-lg font-semibold text-gray-900"
                        >
                          {entry.user.name}
                          {entry.user.id === user?.id && (
                            <span className="ml-2 text-sm text-blue-600 font-medium">(You)</span>
                          )}
                        </UserLink>
                        <p className="text-sm text-gray-600">{entry.badge}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{entry.score}</div>
                        <div className="text-sm text-gray-600">Points</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg font-semibold text-gray-900">{entry.user.totalSales}</div>
                        <div className="text-sm text-gray-600">Sales</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg font-semibold text-gray-900">{entry.user.positiveReviews}</div>
                        <div className="text-sm text-gray-600">Reviews</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg font-semibold text-blue-600 flex items-center">
                          <Coins className="h-4 w-4 mr-1" />
                          {entry.user.bits}
                        </div>
                        <div className="text-sm text-gray-600">Bits</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Sellers</p>
                  <p className="text-3xl font-bold text-gray-900">{leaderboard.length}</p>
                </div>
                <Users className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Sales</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {leaderboard.reduce((sum, entry) => sum + (entry.user.totalSales || 0), 0)}
                  </p>
                </div>
                <TrendingUp className="h-12 w-12 text-green-600" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                  <p className="text-3xl font-bold text-gray-900">4.8</p>
                </div>
                <Star className="h-12 w-12 text-yellow-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
