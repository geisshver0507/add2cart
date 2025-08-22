import React, { useState } from 'react';
import { Upload, X, Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { calculateRiskScore, getRiskLevel, getRiskColor } from '../../utils/riskAssessment';

export default function SellForm() {
  const { user } = useAuth();
  const { addItem, items } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: 'good'
  });
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRiskPreview, setShowRiskPreview] = useState(false);
  const [riskPreview, setRiskPreview] = useState<any>(null);

  const categories = ['Electronics', 'Books', 'Clothing', 'Furniture', 'Sports', 'Other'];
  const conditions = [
    { value: 'new', label: 'New' },
    { value: 'like-new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
    { value: 'poor', label: 'Poor' }
  ];

  // Demo images for different categories
  const demoImages = {
    Electronics: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop'],
    Books: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=400&fit=crop'],
    Clothing: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=400&fit=crop'],
    Furniture: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop'],
    Sports: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop'],
    Other: ['https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=400&fit=crop']
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Auto-add demo image when category changes
    if (name === 'category' && value && !images.length) {
      const categoryImages = demoImages[value as keyof typeof demoImages];
      if (categoryImages) {
        setImages(categoryImages);
      }
    }

    // Update risk preview when form changes
    updateRiskPreview();
  };

  const updateRiskPreview = () => {
    if (!user || !formData.title || !formData.price) return;

    const itemData = {
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price) || 0,
      category: formData.category,
      condition: formData.condition as any,
      images: images.length > 0 ? images : [demoImages.Other[0]],
      sellerId: user.id,
      sellerName: user.name,
      status: 'pending' as const
    };

    const assessment = calculateRiskScore(itemData, user, items);
    setRiskPreview(assessment);
  };

  const addDemoImage = () => {
    const category = formData.category || 'Other';
    const categoryImages = demoImages[category as keyof typeof demoImages];
    if (categoryImages && images.length < 5) {
      setImages(prev => [...prev, categoryImages[0]]);
      updateRiskPreview();
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    updateRiskPreview();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      addItem({
        title: formData.title,
        description: formData.description,
        price: parseInt(formData.price),
        category: formData.category,
        condition: formData.condition as any,
        images: images.length > 0 ? images : [demoImages.Other[0]],
        sellerId: user.id,
        sellerName: user.name,
        status: 'pending'
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        price: '',
        category: '',
        condition: 'good'
      });
      setImages([]);
      setRiskPreview(null);
      setShowRiskPreview(false);
      
      alert('Item submitted successfully! Our AI system has processed your listing.');
    } catch (error) {
      alert('Error listing item. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const RiskPreviewCard = () => {
    if (!riskPreview) return null;

    const riskLevel = getRiskLevel(riskPreview.score);
    const colorClass = getRiskColor(riskPreview.score);

    return (
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">AI Risk Assessment Preview</h3>
          <button
            type="button"
            onClick={() => setShowRiskPreview(!showRiskPreview)}
            className="text-blue-600 text-sm hover:text-blue-700"
          >
            {showRiskPreview ? 'Hide Details' : 'Show Details'}
          </button>
        </div>

        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
              Risk Score: {riskPreview.score}
            </span>
            <span className="text-sm text-gray-600">({riskLevel.toUpperCase()})</span>
          </div>
          
          <div className="flex items-center space-x-1">
            {riskPreview.decision === 'auto-approved' && (
              <>
                <CheckCircle size={16} className="text-green-600" />
                <span className="text-green-600 text-sm font-medium">Will be auto-approved</span>
              </>
            )}
            {riskPreview.decision === 'admin-review' && (
              <>
                <Clock size={16} className="text-yellow-600" />
                <span className="text-yellow-600 text-sm font-medium">Requires admin review</span>
              </>
            )}
            {riskPreview.decision === 'auto-rejected' && (
              <>
                <AlertTriangle size={16} className="text-red-600" />
                <span className="text-red-600 text-sm font-medium">Will be auto-rejected</span>
              </>
            )}
          </div>
        </div>

        {showRiskPreview && (
          <div className="space-y-3 pt-3 border-t">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-gray-600">Keywords:</span>
                <span className="ml-1 font-medium">{riskPreview.breakdown.suspiciousKeywords}</span>
              </div>
              <div>
                <span className="text-gray-600">Price:</span>
                <span className="ml-1 font-medium">{riskPreview.breakdown.priceAnomalies}</span>
              </div>
              <div>
                <span className="text-gray-600">Images:</span>
                <span className="ml-1 font-medium">{riskPreview.breakdown.imageRisk}</span>
              </div>
              <div>
                <span className="text-gray-600">Seller:</span>
                <span className="ml-1 font-medium">{riskPreview.breakdown.sellerRisk}</span>
              </div>
            </div>

            {riskPreview.factors.length > 0 && (
              <div className="bg-yellow-50 p-3 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">Detected Issues:</h4>
                <ul className="space-y-1">
                  {riskPreview.factors.map((factor: string, index: number) => (
                    <li key={index} className="text-yellow-700 text-sm">• {factor}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Sell an Item</h1>
          <p className="text-gray-600">List your item with AI-powered quality assessment</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Item Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., MacBook Pro 13-inch 2021"
              required
            />
          </div>

          {/* Category and Condition */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Condition *
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {conditions.map(condition => (
                  <option key={condition.value} value={condition.value}>
                    {condition.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (KRW) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 150000"
              min="0"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe your item in detail..."
              required
            />
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photos
            </label>
            <div className="space-y-4">
              {/* Image Preview */}
              {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Image Button */}
              {images.length < 5 && (
                <button
                  type="button"
                  onClick={addDemoImage}
                  className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                  <p className="text-gray-600">Add Demo Photo</p>
                  <p className="text-sm text-gray-500">Click to add a sample image</p>
                </button>
              )}
            </div>
          </div>

          {/* Risk Preview */}
          <RiskPreviewCard />

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Processing...' : 'Submit for Review'}
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Save Draft
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">AI Review System</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Our AI automatically reviews all listings for quality and safety</li>
            <li>• Low-risk items (score under 30) are approved instantly</li>
            <li>• Medium-risk items (30-70 range) require admin review</li>
            <li>• High-risk items (score over 70) are automatically rejected</li>
            <li>• You'll receive instant feedback on your listing quality</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
