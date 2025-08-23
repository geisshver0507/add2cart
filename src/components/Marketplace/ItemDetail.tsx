import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, MapPin, Calendar, Eye, Star, MessageCircle, ShoppingCart, Globe, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { formatKRW, convertToKRW } from '../../utils/currency';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ms', name: 'Bahasa Malaysia', flag: '🇲🇾' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' }
];

const translations = {
  en: {
    interested: "Hi! I'm interested in your {item}. Is it still available?",
    negotiate: "Would you consider {price} for the {item}?",
    meetup: "When and where would be convenient for you to meet?",
    condition: "Could you tell me more about the condition of the {item}?",
    bundle: "Do you have any other items you'd like to sell together?"
  },
  ko: {
    interested: "안녕하세요! {item}에 관심이 있습니다. 아직 판매 중인가요?",
    negotiate: "{item}을 {price}에 구매할 수 있을까요?",
    meetup: "언제, 어디서 만나는 것이 편하실까요?",
    condition: "{item}의 상태에 대해 더 자세히 알려주실 수 있나요?",
    bundle: "함께 판매하고 싶은 다른 물건이 있나요?"
  },
  ms: {
    interested: "Hai! Saya berminat dengan {item} anda. Masih ada lagi ke?",
    negotiate: "Boleh consider {price} untuk {item} ni tak?",
    meetup: "Bila dan kat mana convenient untuk jumpa?",
    condition: "Boleh bagitahu lebih detail pasal condition {item} ni?",
    bundle: "Ada barang lain yang nak jual sekali tak?"
  },
  zh: {
    interested: "你好！我对你的{item}很感兴趣。还有吗？",
    negotiate: "{item}可以{price}卖给我吗？",
    meetup: "什么时候在哪里见面比较方便？",
    condition: "能告诉我更多关于{item}的状况吗？",
    bundle: "你还有其他东西想一起卖吗？"
  },
  ja: {
    interested: "こんにちは！{item}に興味があります。まだ販売中ですか？",
    negotiate: "{item}を{price}で購入できますか？",
    meetup: "いつ、どこで会うのが便利ですか？",
    condition: "{item}の状態についてもっと詳しく教えてもらえますか？",
    bundle: "一緒に売りたい他のアイテムはありますか？"
  }
};

const universities = [
  { value: 'snu', label: 'Seoul National University', short: 'SNU' },
  { value: 'yonsei', label: 'Yonsei University', short: 'Yonsei' },
  { value: 'korea', label: 'Korea University', short: 'Korea' },
  { value: 'hanyang', label: 'Hanyang University', short: 'Hanyang' },
  { value: 'sogang', label: 'Sogang University', short: 'Sogang' },
  { value: 'sungkyunkwan', label: 'Sungkyunkwan University', short: 'SKKU' },
  { value: 'ewha', label: 'Ewha Womans University', short: 'Ewha' },
  { value: 'hongik', label: 'Hongik University', short: 'Hongik' }
];

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items } = useApp();
  const { user } = useAuth();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const item = items.find(item => item.id === id);

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Item not found</h2>
          <button
            onClick={() => navigate('/marketplace')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  const university = universities.find(u => u.value === item.university);

  const handleTemplateSelect = (templateKey: string) => {
    const template = translations[selectedLanguage as keyof typeof translations][templateKey as keyof typeof translations.en];
    const negotiationPrice = formatKRW(convertToKRW(Math.floor(item.price * 0.9)));
    const message = template
      .replace('{item}', item.title)
      .replace('{price}', negotiationPrice);
    setCustomMessage(message);
    setSelectedTemplate(templateKey);
  };

  const handleSendMessage = () => {
    console.log('Sending message:', customMessage, 'in language:', selectedLanguage);
    setShowMessageModal(false);
    setCustomMessage('');
    setSelectedTemplate('');
    // Here you would integrate with your messaging system
  };

  const handlePurchase = () => {
    console.log('Processing purchase for item:', item.id);
    setShowPurchaseModal(false);
    // Here you would integrate with your payment system
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % item.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/marketplace')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Marketplace</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative bg-gray-200 rounded-2xl overflow-hidden mb-6">
              <img
                src={item.images[selectedImage]}
                alt={item.title}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              {item.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
              <div className="absolute top-4 right-4 flex space-x-3">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-full shadow-lg transition-all ${
                    isLiked ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:text-red-500'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 bg-white text-gray-600 hover:text-blue-500 rounded-full shadow-lg transition-all">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            {item.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {item.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-3 transition-all ${
                      selectedImage === index ? 'border-blue-600 shadow-md' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={image} alt={`${item.title} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Item Details */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 h-fit">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{item.title}</h1>
              <div className="flex items-center space-x-3 mb-6">
                <span className="capitalize bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium">
                  {item.condition}
                </span>
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  {item.category}
                </span>
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-8">
                {formatKRW(convertToKRW(item.price))}
              </div>
            </div>

            {/* Action Buttons */}
            {user && user.id !== item.sellerId && (
              <div className="flex space-x-4 mb-8">
                <button
                  onClick={() => setShowPurchaseModal(true)}
                  className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-3 shadow-md"
                >
                  <ShoppingCart className="h-6 w-6" />
                  <span>Buy Now</span>
                </button>
                <button
                  onClick={() => setShowMessageModal(true)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-3"
                >
                  <MessageCircle className="h-6 w-6" />
                  <span>Chat with Seller</span>
                </button>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed text-lg">{item.description}</p>
            </div>

            {/* Item Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8 text-gray-600">
              <div className="flex items-center space-x-3">
                <Eye className="h-5 w-5" />
                <span className="font-medium">{item.views} views</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">{item.messages} messages</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">Posted {new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">{university?.short || 'Unknown'}</span>
              </div>
            </div>

            {/* Seller Info */}
            <div className="border-t pt-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Seller Information</h3>
              <div className="flex items-center space-x-4">
                <img
                  src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face`}
                  alt={item.sellerName}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 text-lg">{item.sellerName}</div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-medium">4.8 rating • {university?.short}</span>
                  </div>
                </div>
                {user && user.id !== item.sellerId && (
                  <button
                    onClick={() => setShowMessageModal(true)}
                    className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                  >
                    Message
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Confirm Purchase</h3>
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">{item.title}</h4>
                    <p className="text-gray-600">Seller: {item.sellerName}</p>
                  </div>
                </div>
                <div className="border-t pt-6">
                  <div className="flex justify-between items-center text-2xl font-bold">
                    <span>Total:</span>
                    <span>{formatKRW(convertToKRW(item.price))}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePurchase}
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-medium"
                >
                  Confirm Purchase
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-semibold text-gray-900">Contact Seller</h3>
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-2"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Language Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  <Globe className="h-5 w-5 inline mr-2" />
                  Choose Language
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className={`p-4 rounded-xl border-2 text-left transition-colors ${
                        selectedLanguage === lang.code
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Templates */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  Quick Templates
                </label>
                <div className="space-y-3">
                  {Object.keys(translations.en).map((templateKey) => (
                    <button
                      key={templateKey}
                      onClick={() => handleTemplateSelect(templateKey)}
                      className={`w-full p-4 text-left rounded-xl border-2 transition-colors ${
                        selectedTemplate === templateKey
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-semibold text-gray-900 capitalize mb-2">
                        {templateKey.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-gray-600">
                        {translations[selectedLanguage as keyof typeof translations][templateKey as keyof typeof translations.en]
                          .replace('{item}', item.title)
                          .replace('{price}', formatKRW(convertToKRW(Math.floor(item.price * 0.9))))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-700 mb-3">
                  Your Message
                </label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full h-40 p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-lg"
                  placeholder="Type your message here..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!customMessage.trim()}
                  className="flex-1 bg-blue-600 text-white px-6 py-4 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
