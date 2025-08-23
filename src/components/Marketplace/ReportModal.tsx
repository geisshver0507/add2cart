import React, { useState } from 'react';
import { X, Flag, AlertTriangle, Shield, MessageSquare, DollarSign, Image, User, FileText } from 'lucide-react';
import { Item } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: Item;
}

const reportCategories = [
  {
    id: 'misleading',
    title: 'Misleading Information',
    description: 'False or inaccurate product details, condition, or pricing',
    icon: AlertTriangle,
    color: 'text-amber-600 bg-amber-100'
  },
  {
    id: 'counterfeit',
    title: 'Counterfeit/Fake Item',
    description: 'Item appears to be fake, replica, or counterfeit',
    icon: Shield,
    color: 'text-red-600 bg-red-100'
  },
  {
    id: 'inappropriate',
    title: 'Inappropriate Content',
    description: 'Offensive images, descriptions, or inappropriate material',
    icon: Image,
    color: 'text-purple-600 bg-purple-100'
  },
  {
    id: 'overpriced',
    title: 'Suspicious Pricing',
    description: 'Extremely overpriced or potential price manipulation',
    icon: DollarSign,
    color: 'text-green-600 bg-green-100'
  },
  {
    id: 'spam',
    title: 'Spam/Duplicate',
    description: 'Duplicate listing or spam content',
    icon: FileText,
    color: 'text-blue-600 bg-blue-100'
  },
  {
    id: 'seller_behavior',
    title: 'Seller Behavior',
    description: 'Unprofessional, rude, or suspicious seller behavior',
    icon: User,
    color: 'text-gray-600 bg-gray-100'
  },
  {
    id: 'harassment',
    title: 'Harassment/Abuse',
    description: 'Harassment, threats, or abusive communication',
    icon: MessageSquare,
    color: 'text-red-600 bg-red-100'
  },
  {
    id: 'other',
    title: 'Other',
    description: 'Other safety or policy concerns',
    icon: Flag,
    color: 'text-gray-600 bg-gray-100'
  }
];

export default function ReportModal({ isOpen, onClose, item }: ReportModalProps) {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [reportType, setReportType] = useState<'listing' | 'seller'>('listing');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !user) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const reportData = {
        reporterId: user.id,
        reporterName: user.name,
        itemId: item.id,
        itemTitle: item.title,
        sellerId: item.sellerId,
        sellerName: item.sellerName,
        type: reportType,
        category: selectedCategory,
        description: description.trim(),
        createdAt: new Date()
      };

      console.log('Report submitted:', reportData);

      // Show success message
      alert(`Thank you for your report. We'll review this ${reportType} and take appropriate action if necessary. Your report helps keep our community safe.`);

      // Reset form and close modal
      setSelectedCategory('');
      setReportType('listing');
      setDescription('');
      onClose();
    } catch (error) {
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCategoryData = reportCategories.find(cat => cat.id === selectedCategory);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-full">
                <Flag className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Report Issue</h2>
                <p className="text-gray-600">Help us keep the community safe</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {/* Item Info */}
          <div className="bg-gray-50 rounded-xl p-4 mb-8">
            <div className="flex items-center space-x-4">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">by {item.sellerName}</p>
              </div>
            </div>
          </div>

          {/* Report Type Selection */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              What would you like to report?
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setReportType('listing')}
                className={`p-4 rounded-xl border-2 text-left transition-colors ${
                  reportType === 'listing'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6" />
                  <div>
                    <div className="font-semibold">This Listing</div>
                    <div className="text-sm text-gray-600">Report issues with the item or listing</div>
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setReportType('seller')}
                className={`p-4 rounded-xl border-2 text-left transition-colors ${
                  reportType === 'seller'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <User className="h-6 w-6" />
                  <div>
                    <div className="font-semibold">The Seller</div>
                    <div className="text-sm text-gray-600">Report seller behavior or conduct</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Category Selection */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              What's the issue? *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reportCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-colors ${
                      selectedCategory === category.id
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${category.color}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">
                          {category.title}
                        </div>
                        <div className="text-sm text-gray-600">
                          {category.description}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Additional Details */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Additional Details
              {selectedCategoryData && (
                <span className="text-sm font-normal text-gray-600 ml-2">
                  (for {selectedCategoryData.title})
                </span>
              )}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              placeholder="Please provide any additional details that would help us understand the issue better..."
            />
            <p className="text-sm text-gray-500 mt-2">
              Optional: Provide specific details, screenshots descriptions, or other relevant information
            </p>
          </div>

          {/* Privacy Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">Your Privacy</p>
                <p>
                  Your report is confidential. The reported user will not know who submitted the report. 
                  We may contact you if we need additional information.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-xl hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!selectedCategory || isSubmitting}
              className="flex-1 bg-red-600 text-white px-6 py-4 rounded-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
