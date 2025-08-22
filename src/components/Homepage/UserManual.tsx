import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  ShoppingCart, 
  Package, 
  MessageCircle, 
  Star, 
  Shield, 
  Coins,
  Camera,
  Search,
  CreditCard,
  Users
} from 'lucide-react';

interface ManualSection {
  id: string;
  title: string;
  icon: React.ElementType;
  type: 'buyer' | 'seller' | 'both';
  steps: {
    title: string;
    description: string;
    tips?: string[];
  }[];
}

const manualSections: ManualSection[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: Users,
    type: 'both',
    steps: [
      {
        title: 'Create Your Account',
        description: 'Sign up with your university email to join the Add2Cart community.',
        tips: [
          'Use your official university email for verification',
          'Complete your profile with a photo and bio',
          'Add your university and major information'
        ]
      },
      {
        title: 'Explore the Platform',
        description: 'Browse the marketplace, check out the leaderboard, and familiarize yourself with the interface.',
        tips: [
          'Use filters to find items from your university',
          'Check seller ratings and reviews',
          'Save items you\'re interested in for later'
        ]
      }
    ]
  },
  {
    id: 'buying-guide',
    title: 'How to Buy',
    icon: ShoppingCart,
    type: 'buyer',
    steps: [
      {
        title: 'Search for Items',
        description: 'Use our advanced search and filters to find exactly what you need.',
        tips: [
          'Filter by category, price range, and condition',
          'Search by university to find nearby sellers',
          'Use keywords to find specific items'
        ]
      },
      {
        title: 'Contact the Seller',
        description: 'Send a message to ask questions or negotiate the price.',
        tips: [
          'Be polite and specific in your messages',
          'Ask about item condition and pickup details',
          'Negotiate respectfully if appropriate'
        ]
      },
      {
        title: 'Complete the Purchase',
        description: 'Arrange payment and pickup with the seller.',
        tips: [
          'Meet in safe, public locations',
          'Inspect items before paying',
          'Leave a review after the transaction'
        ]
      }
    ]
  },
  {
    id: 'selling-guide',
    title: 'How to Sell',
    icon: Package,
    type: 'seller',
    steps: [
      {
        title: 'Create Your Listing',
        description: 'Take great photos and write detailed descriptions of your items.',
        tips: [
          'Use natural lighting for photos',
          'Show multiple angles and any defects',
          'Write honest, detailed descriptions',
          'Set competitive but fair prices'
        ]
      },
      {
        title: 'Manage Inquiries',
        description: 'Respond promptly to buyer messages and questions.',
        tips: [
          'Reply within 24 hours',
          'Be honest about item condition',
          'Provide additional photos if requested'
        ]
      },
      {
        title: 'Complete the Sale',
        description: 'Arrange safe meetups and complete transactions.',
        tips: [
          'Choose safe, public meeting locations',
          'Be flexible with meeting times',
          'Bring exact change if needed'
        ]
      }
    ]
  },
  {
    id: 'bits-system',
    title: 'Understanding Bits',
    icon: Coins,
    type: 'both',
    steps: [
      {
        title: 'Earning Bits',
        description: 'Gain bits through successful transactions and positive reviews.',
        tips: [
          'Create quality listings to earn bits',
          'Complete transactions successfully',
          'Receive positive reviews from other users',
          'Participate actively in the community'
        ]
      },
      {
        title: 'Using Your Bits',
        description: 'Bits improve your reputation and unlock special features.',
        tips: [
          'Higher bits = better search ranking',
          'Unlock premium listing features',
          'Build trust with other users',
          'Climb the leaderboard rankings'
        ]
      }
    ]
  },
  {
    id: 'safety-tips',
    title: 'Safety & Security',
    icon: Shield,
    type: 'both',
    steps: [
      {
        title: 'Safe Meeting Practices',
        description: 'Always prioritize your safety when meeting other users.',
        tips: [
          'Meet in well-lit, public places',
          'Bring a friend if possible',
          'Trust your instincts',
          'Don\'t share personal information unnecessarily'
        ]
      },
      {
        title: 'Secure Transactions',
        description: 'Protect yourself from scams and fraudulent activities.',
        tips: [
          'Inspect items before paying',
          'Use secure payment methods',
          'Report suspicious behavior',
          'Keep transaction records'
        ]
      }
    ]
  }
];

export default function UserManual() {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller' | 'both'>('both');
  const [expandedSections, setExpandedSections] = useState<string[]>(['getting-started']);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const filteredSections = manualSections.filter(
    section => section.type === activeTab || section.type === 'both'
  );

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Interactive User Manual
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know to get started on Add2Cart
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-lg p-1">
            {[
              { key: 'both', label: 'Getting Started', icon: Users },
              { key: 'buyer', label: 'For Buyers', icon: ShoppingCart },
              { key: 'seller', label: 'For Sellers', icon: Package }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Manual Sections */}
        <div className="space-y-4">
          {filteredSections.map((section) => {
            const isExpanded = expandedSections.includes(section.id);
            const IconComponent = section.icon;

            return (
              <div
                key={section.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      {section.title}
                    </h3>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-500" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6">
                    <div className="space-y-6">
                      {section.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex space-x-4">
                          <div className="flex-shrink-0">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-semibold text-sm">
                                {stepIndex + 1}
                              </span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">
                              {step.title}
                            </h4>
                            <p className="text-gray-600 mb-3">
                              {step.description}
                            </p>
                            {step.tips && (
                              <div className="bg-blue-50 rounded-lg p-4">
                                <h5 className="font-medium text-blue-900 mb-2">
                                  💡 Pro Tips:
                                </h5>
                                <ul className="space-y-1">
                                  {step.tips.map((tip, tipIndex) => (
                                    <li
                                      key={tipIndex}
                                      className="text-blue-800 text-sm flex items-start"
                                    >
                                      <span className="text-blue-500 mr-2">•</span>
                                      {tip}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <MessageCircle className="h-8 w-8 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Need Help?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Our community support team is here to help you succeed.
            </p>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-50 transition-colors">
              Contact Support
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <Star className="h-8 w-8 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Build Your Reputation</h3>
            <p className="text-green-100 text-sm mb-4">
              Complete transactions and earn positive reviews to climb the leaderboard.
            </p>
            <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-green-50 transition-colors">
              View Leaderboard
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <Shield className="h-8 w-8 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Stay Safe</h3>
            <p className="text-purple-100 text-sm mb-4">
              Follow our safety guidelines for secure and successful transactions.
            </p>
            <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-purple-50 transition-colors">
              Safety Tips
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
