import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Users, Shield, Zap, ArrowRight, Star, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { formatKRW, convertToKRW } from '../../utils/currency';
import Footer from '../Layout/Footer';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, leaderboard } = useApp();

  const featuredItems = items.filter(item => item.status === 'approved').slice(0, 6);
  const topSellers = leaderboard.slice(0, 3);

  const stats = [
    { label: 'Active Listings', value: '2,847', icon: ShoppingBag },
    { label: 'Happy Students', value: '15,230', icon: Users },
    { label: 'Universities', value: '45', icon: Shield },
    { label: 'Transactions', value: '8,492', icon: Zap }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Secure Transactions',
      description: 'All transactions are protected with our buyer protection policy and verified student accounts.'
    },
    {
      icon: Users,
      title: 'Student Community',
      description: 'Connect with fellow students from your university and nearby campuses for safe, local deals.'
    },
    {
      icon: Zap,
      title: 'Quick & Easy',
      description: 'List items in minutes and start selling immediately with our streamlined process.'
    },
    {
      icon: TrendingUp,
      title: 'Smart Pricing',
      description: 'Get fair market prices with our bidding system and price suggestion algorithms.'
    }
  ];

  return (
    <>
      <div className="w-full min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="w-full bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
          <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                    Welcome to <span className="text-yellow-400">Add2Cart</span>
                  </h1>
                  <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                    The ultimate marketplace for university students. Buy, sell, and discover amazing deals within your campus community.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={() => navigate('/marketplace')}
                    className="flex items-center justify-center space-x-2 px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-xl hover:bg-yellow-300 transition-colors text-lg"
                  >
                    <ShoppingBag className="h-6 w-6" />
                    <span>Start Shopping</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  
                  {user ? (
                    <button
                      onClick={() => navigate('/sell')}
                      className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 transition-colors text-lg"
                    >
                      <span>Sell Your Items</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate('/auth')}
                      className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 transition-colors text-lg"
                    >
                      <span>Join Now</span>
                    </button>
                  )}
                </div>
              </div>
              
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {featuredItems.slice(0, 4).map((item, index) => {
                    // Use current bid price if available, otherwise use original price
                    const displayPrice = item.currentBid ? item.currentBid.price : item.price;
                    const displayPriceKRW = convertToKRW(displayPrice);
                    const hasBid = !!item.currentBid;
                    
                    return (
                      <div
                        key={item.id}
                        className={`bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform cursor-pointer relative ${
                          index === 0 ? 'col-span-2' : ''
                        }`}
                        onClick={() => navigate(`/marketplace/item/${item.id}`)}
                      >
                        {hasBid && (
                          <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                            Highest Offer
                          </div>
                        )}
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className={`w-full object-cover ${index === 0 ? 'h-48' : 'h-32'}`}
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                          <p className="text-blue-600 font-bold">{formatKRW(displayPriceKRW)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="w-full bg-white py-16">
          <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-blue-100 rounded-full">
                      <stat.icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="w-full py-16">
          <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Add2Cart?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We've built the perfect platform for student-to-student commerce with features designed specifically for university life.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex justify-center mb-6">
                    <div className="p-4 bg-blue-100 rounded-full">
                      <feature.icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Sellers Section */}
        <div className="w-full bg-white py-16">
          <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Top Sellers This Month
              </h2>
              <p className="text-xl text-gray-600">
                Meet our most trusted and successful sellers
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {topSellers.map((seller, index) => (
                <div key={seller.user.id} className="bg-gray-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow">
                  <div className="relative mb-6">
                    <img
                      src={seller.user.avatar}
                      alt={seller.user.name}
                      className="w-20 h-20 rounded-full mx-auto object-cover"
                    />
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                      #{seller.rank}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{seller.user.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{seller.badge}</p>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                      <span>{seller.score} points</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
          <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students who are already buying and selling on Add2Cart. 
              It's free, secure, and designed just for you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate('/marketplace')}
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-colors text-lg"
              >
                Browse Items
              </button>
              {!user && (
                <button
                  onClick={() => navigate('/auth')}
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 transition-colors text-lg"
                >
                  Sign Up Free
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
