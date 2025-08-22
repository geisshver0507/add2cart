import React from 'react';
import { Zap, TrendingUp, Award, Calendar, Star, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Transaction {
  id: string;
  type: 'earned' | 'spent';
  amount: number;
  description: string;
  date: Date;
  icon: 'sale' | 'review' | 'bonus' | 'purchase';
}

const demoTransactions: Transaction[] = [
  {
    id: '1',
    type: 'earned',
    amount: 50,
    description: 'Sold MacBook Pro 13"',
    date: new Date('2024-01-15'),
    icon: 'sale'
  },
  {
    id: '2',
    type: 'earned',
    amount: 25,
    description: 'Received 5-star review',
    date: new Date('2024-01-14'),
    icon: 'review'
  },
  {
    id: '3',
    type: 'earned',
    amount: 100,
    description: 'Monthly top seller bonus',
    date: new Date('2024-01-01'),
    icon: 'bonus'
  },
  {
    id: '4',
    type: 'spent',
    amount: 30,
    description: 'Promoted listing',
    date: new Date('2023-12-28'),
    icon: 'purchase'
  }
];

export default function BitsProfile() {
  const { user } = useAuth();

  const getTransactionIcon = (icon: string) => {
    switch (icon) {
      case 'sale':
        return <ShoppingBag className="h-5 w-5 text-green-600" />;
      case 'review':
        return <Star className="h-5 w-5 text-yellow-600" />;
      case 'bonus':
        return <Award className="h-5 w-5 text-purple-600" />;
      case 'purchase':
        return <TrendingUp className="h-5 w-5 text-blue-600" />;
      default:
        return <Zap className="h-5 w-5 text-gray-600" />;
    }
  };

  const totalEarned = demoTransactions
    .filter(t => t.type === 'earned')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSpent = demoTransactions
    .filter(t => t.type === 'spent')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Zap className="h-8 w-8 text-yellow-500" />
          <h1 className="text-3xl font-bold text-gray-900">My Bits</h1>
        </div>
        <p className="text-gray-600">Track your earnings and spending in the Add2Cart marketplace</p>
      </div>

      {/* Current Balance */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg p-8 text-white text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Zap className="h-12 w-12" />
          <span className="text-5xl font-bold">{user?.bits || 0}</span>
        </div>
        <p className="text-yellow-100 text-lg">Current Balance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Earned</h3>
              <p className="text-2xl font-bold text-green-600">⚡{totalEarned}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">From sales and bonuses</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 rounded-full p-3">
              <ShoppingBag className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Spent</h3>
              <p className="text-2xl font-bold text-blue-600">⚡{totalSpent}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">On promotions and features</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 rounded-full p-3">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">This Month</h3>
              <p className="text-2xl font-bold text-purple-600">⚡125</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Bits earned this month</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {demoTransactions.map((transaction) => (
            <div key={transaction.id} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gray-100 rounded-full p-2">
                  {getTransactionIcon(transaction.icon)}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{transaction.description}</h3>
                  <p className="text-sm text-gray-600">
                    {transaction.date.toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className={`text-lg font-semibold ${
                transaction.type === 'earned' ? 'text-green-600' : 'text-red-600'
              }`}>
                {transaction.type === 'earned' ? '+' : '-'}⚡{transaction.amount}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How to Earn More */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Earn More Bits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <div className="bg-blue-100 rounded-full p-2">
              <ShoppingBag className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Complete Sales</h4>
              <p className="text-sm text-gray-600">Earn 50 bits for each successful sale</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-yellow-100 rounded-full p-2">
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Get 5-Star Reviews</h4>
              <p className="text-sm text-gray-600">Earn 25 bits for each excellent review</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-purple-100 rounded-full p-2">
              <Award className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Monthly Bonuses</h4>
              <p className="text-sm text-gray-600">Top sellers get bonus bits each month</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-green-100 rounded-full p-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Quick Responses</h4>
              <p className="text-sm text-gray-600">Bonus for responding to messages quickly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
