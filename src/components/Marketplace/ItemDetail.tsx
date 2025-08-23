import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, MapPin, Calendar, Eye, Star, MessageCircle, ShoppingCart, Globe, ChevronLeft, ChevronRight, X, DollarSign, Clock, Flag } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { formatKRW, convertToKRW } from '../../utils/currency';
import ReportModal from './ReportModal';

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
  const { items, addMessage, updateItemPrice } = useApp();
  const { user } = useAuth();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [offerPrice, setOfferPrice] = useState('');
  const [bidPrice, setBidPrice] = useState('');
  const [bidDays, setBidDays] = useState('7');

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
  const displayPrice = item.currentBid ? item.currentBid.price : item.price;
  const displayPriceKRW = convertToKRW(displayPrice);
  const priceLabel = item.currentBid ? "(Highest Offer)" : "";

  // Helper function to format number input for KRW display
  const formatNumberInput = (value: string) => {
    const number = value.replace(/[^\d]/g, '');
    return number ? parseInt(number).toLocaleString('ko-KR') : '';
  };

  // Helper function to parse KRW formatted input back to number
  const parseKRWInput = (value: string) => {
    return parseInt(value.replace(/[^\d]/g, '')) || 0;
  };

  const handleSellerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/seller/${item.sellerId}`);
  };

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
    if (customMessage.trim() && user && item) {
      addMessage({
        itemId: item.id,
        senderId: user.id,
        senderName: user.name,
        receiverId: item.sellerId,
        content: customMessage
      });

      alert('Message sent successfully! You can view the conversation in your Messages page.');
      
      setShowMessageModal(false);
      setCustomMessage('');
      setSelectedTemplate('');
      setSelectedLanguage('en');
    }
  };

  const handleOfferPrice = () => {
    if (offerPrice && user && item) {
      const offerAmountKRW = parseKRWInput(offerPrice);
      const currentPriceKRW = displayPriceKRW;
      
      if (offerAmountKRW >= currentPriceKRW) {
        alert('Offer price must be lower than the current price');
        return;
      }

      const message = `Hi! I'd like to offer ${formatKRW(offerAmountKRW)} for your ${item.title}. Would you consider this price?`;
      
      addMessage({
        itemId: item.id,
        senderId: user.id,
        senderName: user.name,
        receiverId: item.sellerId,
        content: message
      });

      alert('Your offer has been sent to the seller!');
      setShowOfferModal(false);
      setOfferPrice('');
    }
  };

  const handleBid = () => {
    if (bidPrice && user && item) {
      const bidAmountKRW = parseKRWInput(bidPrice);
      const currentPriceKRW = displayPriceKRW;
      
      if (bidAmountKRW <= currentPriceKRW) {
        alert('Bid must be higher than the current price');
        return;
      }

      const validUntil = new Date();
      validUntil.setDate(validUntil.getDate() + parseInt(bidDays));

      // Convert KRW back to USD for storage (reverse conversion)
      const bidAmountUSD = bidAmountKRW / 1300;

      // Update the item price globally across the entire app
      updateItemPrice(item.id, bidAmountUSD, user.name, validUntil);

      // Send message to seller
      const message = `I've placed a bid of ${formatKRW(bidAmountKRW)} for your ${item.title}. This bid is valid until ${validUntil.toLocaleDateString()}.`;
      
      addMessage({
        itemId: item.id,
        senderId: user.id,
        senderName: user.name,
        receiverId: item.sellerId,
        content: message
      });

      alert('Your bid has been placed successfully! The price has been updated across the app.');
      setShowBidModal(false);
      setBidPrice('');
      setBidDays('7');
    }
  };

  const handleOfferPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatNumberInput(e.target.value);
    setOfferPrice(formatted);
  };

  const handleBidPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatNumberInput(e.target.value);
    setBidPrice(formatted);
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
                {user && user.id !== item.sellerId && (
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="p-3 bg-white text-gray-600 hover:text-red-500 rounded-full shadow-lg transition-all"
                    title="Report this listing"
                  >
                    <Flag className="h-5 w-5" />
                  </button>
                )}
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
              <div className="text-5xl font-bold text-gray-900 mb-2">
                {formatKRW(displayPriceKRW)}
              </div>
              {priceLabel && (
                <div className="text-lg text-green-600 font-semibold mb-6">
                  {priceLabel}
                  {item.currentBid && (
                    <div className="text-sm text-gray-600 mt-1">
                      by {item.currentBid.bidder} • Valid until {item.currentBid.validUntil.toLocaleDateString()}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {user && user.id !== item.sellerId && (
              <div className="flex space-x-4 mb-8">
                <button
                  onClick={() => setShowOfferModal(true)}
                  className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center space-x-3 shadow-md"
                >
                  <DollarSign className="h-6 w-6" />
                  <span>Offer Price</span>
                </button>
                <button
                  onClick={() => setShowBidModal(true)}
                  className="flex-1 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-3 shadow-md"
                >
                  <Clock className="h-6 w-6" />
                  <span>Bid</span>
                </button>
                <button
                  onClick={() => setShowMessageModal(true)}
                  className="border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="h-6 w-6" />
                  <span>Chat</span>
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
                  className="h-16 w-16 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
                  onClick={handleSellerClick}
                />
                <div className="flex-1">
                  <div 
                    onClick={handleSellerClick}
                    className="font-semibold text-gray-900 text-lg cursor-pointer hover:text-blue-600 transition-colors w-fit"
                  >
                    {item.sellerName}
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-medium">4.8 rating • {university?.short}</span>
                  </div>
                </div>
                {user && user.id !== item.sellerId && (
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowMessageModal(true)}
                      className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                    >
                      Message
                    </button>
                    <button
                      onClick={() => setShowReportModal(true)}
                      className="text-gray-500 hover:text-red-500 p-3 rounded-xl hover:bg-red-50 transition-colors"
                      title="Report seller"
                    >
                      <Flag className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        item={item}
      />

      {/* Offer Price Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Make an Offer</h3>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  Current price: <span className="font-semibold">{formatKRW(displayPriceKRW)}</span>
                </p>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Offer (must be lower than current price)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">₩</span>
                  <input
                    type="text"
                    value={offerPrice}
                    onChange={handleOfferPriceChange}
                    placeholder="0"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg text-right"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Your offer will be sent to the seller via chat
                </p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOfferPrice}
                  disabled={!offerPrice || parseKRWInput(offerPrice) >= displayPriceKRW}
                  className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Send Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bid Modal */}
      {showBidModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Place a Bid</h3>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  Current price: <span className="font-semibold">{formatKRW(displayPriceKRW)}</span>
                </p>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Bid (must be higher than current price)
                </label>
                <div className="relative mb-4">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">₩</span>
                  <input
                    type="text"
                    value={bidPrice}
                    onChange={handleBidPriceChange}
                    placeholder="0"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg text-right"
                  />
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bid Valid For
                </label>
                <select
                  value={bidDays}
                  onChange={(e) => setBidDays(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="1">1 day</option>
                  <option value="3">3 days</option>
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                </select>
                <p className="text-sm text-gray-500 mt-2">
                  If your bid is the highest, it will become the new displayed price
                </p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowBidModal(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBid}
                  disabled={!bidPrice || parseKRWInput(bidPrice) <= displayPriceKRW}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Place Bid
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
