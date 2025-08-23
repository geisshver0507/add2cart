import React, { useState } from 'react';
import { Users, Package, TrendingUp, AlertTriangle, Eye, Ban, CheckCircle } from 'lucide-react';
import { formatKRW } from '../../utils/currency';

interface AdminStats {
  totalUsers: number;
  totalItems: number;
  totalTransactions: number;
  totalTransactionValue: number;
  flaggedItems: number;
}

interface FlaggedItem {
  id: string;
  title: string;
  seller: string;
  reason: string;
  reportedBy: string;
  date: string;
  price: number;
  status: 'pending' | 'resolved' | 'dismissed';
}

const adminStats: AdminStats = {
  totalUsers: 2547,
  totalItems: 1834,
  totalTransactions: 15672,
  totalTransactionValue: 2847500000, // Total transaction value in KRW
  flaggedItems: 12
};

const flaggedItems: FlaggedItem[] = [
  {
    id: '1',
    title: 'iPhone 14 Pro - Suspicious Pricing',
    seller: 'John Doe',
    reason: 'Price too low for condition claimed',
    reportedBy: 'Sarah Chen',
    date: '2024-01-15',
    price: 450000, // 450,000 KRW
    status: 'pending'
  },
  {
    id: '2',
    title: 'Textbook - Inappropriate Content',
    seller: 'Mike Johnson',
    reason: 'Contains inappropriate annotations',
    reportedBy: 'Emma Davis',
    date: '2024-01-14',
    price: 85000, // 85,000 KRW
    status: 'pending'
  }
];

export default function AdminPanel() {
  const [selectedTab, setSelectedTab] = useState('overview');

  const handleItemAction = (itemId: string, action: 'approve' | 'remove' | 'dismiss') => {
    console.log(`${action} item ${itemId}`);
    // In a real app, this would make an API call
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage users, items, and platform safety</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'flagged', label: 'Flagged Items', icon: AlertTriangle },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'items', label: 'Items', icon: Package }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      {selectedTab === 'overview' && (
        <div>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 rounded-full p-3">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{adminStats.totalUsers.toLocaleString()}</h3>
                  <p className="text-gray-600">Total Users</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-green-100 rounded-full p-3">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{adminStats.totalItems.toLocaleString()}</h3>
                  <p className="text-gray-600">Active Items</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-purple-100 rounded-full p-3">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{adminStats.totalTransactions.toLocaleString()}</h3>
                  <p className="text-gray-600">Transactions</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-red-100 rounded-full p-3">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{adminStats.flaggedItems}</h3>
                  <p className="text-gray-600">Flagged Items</p>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Value Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Total Transaction Value</h2>
                <p className="text-3xl font-bold text-green-600">{formatKRW(adminStats.totalTransactionValue)}</p>
                <p className="text-gray-600 mt-1">Across all completed transactions</p>
              </div>
              <div className="bg-green-100 rounded-full p-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">New user registered</p>
                  <p className="text-sm text-gray-600">Sarah Chen joined the platform</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Item flagged</p>
                  <p className="text-sm text-gray-600">Suspicious pricing on iPhone 14 Pro - {formatKRW(450000)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Package className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">High-value transaction completed</p>
                  <p className="text-sm text-gray-600">MacBook Pro sold for {formatKRW(2800000)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'flagged' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Flagged Items</h2>
          <ul className="divide-y divide-gray-200">
            {flaggedItems.map((item) => (
              <li key={item.id} className="py-4 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                    <span className="text-lg font-semibold text-blue-600 ml-4">{formatKRW(item.price)}</span>
                  </div>
                  <p className="text-sm text-gray-600">Seller: {item.seller}</p>
                  <p className="text-sm text-gray-600">Reason: {item.reason}</p>
                  <p className="text-sm text-gray-500">Reported by {item.reportedBy} on {item.date}</p>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleItemAction(item.id, 'approve')}
                    className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-md hover:bg-green-200"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleItemAction(item.id, 'remove')}
                    className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => handleItemAction(item.id, 'dismiss')}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    Dismiss
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
