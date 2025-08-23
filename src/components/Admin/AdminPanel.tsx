import React, { useState } from 'react';
import { Users, Package, TrendingUp, AlertTriangle, Eye, Ban, CheckCircle, Clock, MessageSquare, Flag } from 'lucide-react';
import { formatKRW } from '../../utils/currency';
import { useApp } from '../../contexts/AppContext';

interface AdminStats {
  totalUsers: number;
  totalItems: number;
  totalTransactions: number;
  totalTransactionValue: number;
  flaggedItems: number;
  pendingListings: number;
}

interface PendingListing {
  id: string;
  title: string;
  seller: string;
  category: string;
  price: number;
  condition: string;
  submittedAt: string;
  images: string[];
  description: string;
}

interface UserReport {
  id: string;
  reportedUser: string;
  reportedBy: string;
  reason: string;
  description: string;
  date: string;
  status: 'pending' | 'resolved' | 'dismissed';
  severity: 'low' | 'medium' | 'high';
}

const adminStats: AdminStats = {
  totalUsers: 2547,
  totalItems: 1834,
  totalTransactions: 15672,
  totalTransactionValue: 2847500000,
  flaggedItems: 12,
  pendingListings: 8
};

const pendingListings: PendingListing[] = [
  {
    id: 'pending1',
    title: 'MacBook Air M2 - Like New',
    seller: 'David Park',
    category: 'Electronics',
    price: 1450000,
    condition: 'used',
    submittedAt: '2024-01-16T09:30:00',
    images: ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg'],
    description: 'Barely used MacBook Air M2 with original packaging and charger. Perfect for students.'
  },
  {
    id: 'pending2',
    title: 'Gaming Chair - Ergonomic',
    seller: 'Lisa Wong',
    category: 'Furniture',
    price: 320000,
    condition: 'used',
    submittedAt: '2024-01-16T08:15:00',
    images: ['https://images.pexels.com/photos/586996/pexels-photo-586996.jpeg'],
    description: 'High-quality gaming chair with lumbar support. Used for 6 months, excellent condition.'
  },
  {
    id: 'pending3',
    title: 'Calculus Textbook Bundle',
    seller: 'Tom Kim',
    category: 'Books',
    price: 180000,
    condition: 'used',
    submittedAt: '2024-01-16T07:45:00',
    images: ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg'],
    description: 'Complete calculus textbook set for engineering students. Minimal highlighting.'
  }
];

const userReports: UserReport[] = [
  {
    id: 'report1',
    reportedUser: 'John Doe',
    reportedBy: 'Sarah Chen',
    reason: 'Fraudulent listing',
    description: 'Listed iPhone 14 Pro at suspiciously low price, then asked for payment outside platform.',
    date: '2024-01-15T14:30:00',
    status: 'pending',
    severity: 'high'
  },
  {
    id: 'report2',
    reportedUser: 'Mike Johnson',
    reportedBy: 'Emma Davis',
    reason: 'Inappropriate behavior',
    description: 'Sent inappropriate messages during negotiation. Made buyer uncomfortable.',
    date: '2024-01-14T16:20:00',
    status: 'pending',
    severity: 'medium'
  },
  {
    id: 'report3',
    reportedUser: 'Alex Kim',
    reportedBy: 'Lisa Park',
    reason: 'Item not as described',
    description: 'Sold damaged laptop claiming it was in excellent condition. Refused refund.',
    date: '2024-01-13T11:10:00',
    status: 'pending',
    severity: 'medium'
  }
];

export default function AdminPanel() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const { updateItem } = useApp();

  const handleListingAction = (listingId: string, action: 'approve' | 'reject') => {
    console.log(`${action} listing ${listingId}`);
    // In a real app, this would make an API call
    if (action === 'approve') {
      // Move to approved items
      updateItem(listingId, { status: 'approved' });
    } else {
      // Reject the listing
      updateItem(listingId, { status: 'rejected' });
    }
  };

  const handleReportAction = (reportId: string, action: 'resolve' | 'dismiss' | 'escalate') => {
    console.log(`${action} report ${reportId}`);
    // In a real app, this would make an API call
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage listings, users, and platform safety</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'pending', label: 'Pending Listings', icon: Clock },
            { id: 'reports', label: 'User Reports', icon: Flag },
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
                <div className="bg-orange-100 rounded-full p-3">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{adminStats.pendingListings}</h3>
                  <p className="text-gray-600">Pending Listings</p>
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
                  <Flag className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{userReports.length}</h3>
                  <p className="text-gray-600">User Reports</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-green-100 rounded-full p-3">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{formatKRW(adminStats.totalTransactionValue)}</h3>
                  <p className="text-gray-600">Total Volume</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">New listing pending approval</p>
                  <p className="text-sm text-gray-600">MacBook Air M2 by David Park - {formatKRW(1450000)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                <Flag className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">User reported for fraudulent activity</p>
                  <p className="text-sm text-gray-600">John Doe reported by Sarah Chen</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">High-value transaction completed</p>
                  <p className="text-sm text-gray-600">Gaming Setup sold for {formatKRW(2800000)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'pending' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Listings ({pendingListings.length})</h2>
            <div className="space-y-6">
              {pendingListings.map((listing) => (
                <div key={listing.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{listing.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">by {listing.seller}</p>
                          <p className="text-sm text-gray-500">
                            {listing.category} • {listing.condition} • Submitted {formatDate(listing.submittedAt)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-blue-600">{formatKRW(listing.price)}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 mt-3">{listing.description}</p>
                      <div className="flex space-x-3 mt-4">
                        <button
                          onClick={() => handleListingAction(listing.id, 'approve')}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleListingAction(listing.id, 'reject')}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                        >
                          <Ban className="h-4 w-4" />
                          <span>Reject</span>
                        </button>
                        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                          <MessageSquare className="h-4 w-4" />
                          <span>Message Seller</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">User Reports ({userReports.length})</h2>
            <div className="space-y-4">
              {userReports.map((report) => (
                <div key={report.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{report.reportedUser}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(report.severity)}`}>
                          {report.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Reported by {report.reportedBy}</p>
                      <p className="text-sm text-gray-500">{formatDate(report.date)}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="font-medium text-gray-900 mb-1">Reason: {report.reason}</p>
                    <p className="text-gray-700">{report.description}</p>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleReportAction(report.id, 'resolve')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => handleReportAction(report.id, 'escalate')}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Escalate
                    </button>
                    <button
                      onClick={() => handleReportAction(report.id, 'dismiss')}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Dismiss
                    </button>
                    <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>Contact User</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'users' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">User Management</h2>
          <p className="text-gray-600">User management features coming soon...</p>
        </div>
      )}

      {selectedTab === 'items' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Item Management</h2>
          <p className="text-gray-600">Item management features coming soon...</p>
        </div>
      )}
    </div>
  );
}
