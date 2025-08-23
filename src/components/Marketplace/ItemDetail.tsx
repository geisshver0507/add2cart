import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, MapPin, Calendar, Eye, Star, MessageCircle, DollarSign, Globe } from 'lucide-react';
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

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const { items } = useApp();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const item = items.find(item => item.id === id);

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Item not found</h2>
          <Link to="/marketplace" className="text-blue-600 hover:text-blue-700">
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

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
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link
        to="/marketplace"
        className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back to Marketplace</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="aspect-w-16 aspect-h-12 bg-gray-200 rounded-lg overflow-hidden mb-4">
            <img
              src={item.images[selectedImage]}
              alt={item.title}
              className="w-full h-96 object-cover"
            />
          </div>
          {item.images.length > 1 && (
            <div className="flex space-x-2">
              {item.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img src={image} alt={`${item.title} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Item Details */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="capitalize bg-gray-100 px-2 py-1 rounded">{item.condition}</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{item.category}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg">
                <Heart className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Price */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="text-3xl font-bold text-gray-900 mb-2">{formatKRW(convertToKRW(item.price))}</div>
            <div className="text-sm text-gray-600">Listed Price</div>

            {user && user.id !== item.sellerId && (
              <div className="mt-4">
                <button
                  onClick={() => setShowMessageModal(true)}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Contact Seller</span>
                </button>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">{item.description}</p>
          </div>

          {/* Specifications */}
          {item.specifications && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <dl className="grid grid-cols-1 gap-3">
                  {Object.entries(item.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <dt className="font-medium text-gray-900">{key}:</dt>
                      <dd className="text-gray-700">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {/* Seller Info */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Seller Information</h3>
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={item.sellerAvatar}
                alt={item.sellerName}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <Link
                  to={`/user/${item.sellerId}`}
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {item.sellerName}
                </Link>
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{item.sellerRating} rating</span>
                </div>
              </div>
              {user && user.id !== item.sellerId && (
                <button
                  onClick={() => setShowMessageModal(true)}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{item.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Posted {new Date(item.postedDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4" />
                <span>{item.views} views</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>{item.likes} likes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-language Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Contact Seller</h3>
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              {/* Language Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Globe className="h-4 w-4 inline mr-2" />
                  Choose Language
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        selectedLanguage === lang.code
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Templates */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quick Templates
                </label>
                <div className="space-y-2">
                  {Object.keys(translations.en).map((templateKey) => (
                    <button
                      key={templateKey}
                      onClick={() => handleTemplateSelect(templateKey)}
                      className={`w-full p-3 text-left rounded-lg border transition-colors ${
                        selectedTemplate === templateKey
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-gray-900 capitalize mb-1">
                        {templateKey.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-sm text-gray-600">
                        {translations[selectedLanguage as keyof typeof translations][templateKey as keyof typeof translations.en]
                          .replace('{item}', item.title)
                          .replace('{price}', formatKRW(convertToKRW(Math.floor(item.price * 0.9))))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Type your message here..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!customMessage.trim()}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
