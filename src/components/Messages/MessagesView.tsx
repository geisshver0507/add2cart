import React, { useState } from 'react';
import { Send, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

export default function MessagesView() {
  const { user } = useAuth();
  const { messages, items, addMessage } = useApp();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  // Get conversations grouped by item
  const conversations = messages.reduce((acc, message) => {
    const key = message.itemId;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(message);
    return acc;
  }, {} as Record<string, typeof messages>);

  // Get conversation list for current user
  const userConversations = Object.entries(conversations).filter(([itemId, msgs]) =>
    msgs.some(msg => msg.senderId === user?.id || msg.receiverId === user?.id)
  );

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation && user) {
      const item = items.find(i => i.id === selectedConversation);
      if (item) {
        const receiverId = item.sellerId === user.id ? 
          conversations[selectedConversation].find(m => m.senderId !== user.id)?.senderId || item.sellerId :
          item.sellerId;

        addMessage({
          itemId: selectedConversation,
          senderId: user.id,
          receiverId,
          content: newMessage
        });
        setNewMessage('');
      }
    }
  };

  const getOtherParticipant = (itemId: string) => {
    const item = items.find(i => i.id === itemId);
    const conversation = conversations[itemId];
    
    if (item?.sellerId === user?.id) {
      // Current user is seller, find buyer
      const buyerMessage = conversation.find(m => m.senderId !== user.id);
      return buyerMessage ? { id: buyerMessage.senderId, name: 'Buyer' } : null;
    } else {
      // Current user is buyer, seller is the other participant
      return { id: item?.sellerId || '', name: item?.sellerName || 'Seller' };
    }
  };

  return (
    <div className="h-[600px] bg-white rounded-lg shadow-sm border flex">
      {/* Conversations List */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {userConversations.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <p>No conversations yet</p>
              <p className="text-sm mt-1">Start chatting with sellers or buyers!</p>
            </div>
          ) : (
            userConversations.map(([itemId, msgs]) => {
              const item = items.find(i => i.id === itemId);
              const lastMessage = msgs[msgs.length - 1];
              const otherParticipant = getOtherParticipant(itemId);
              
              return (
                <button
                  key={itemId}
                  onClick={() => setSelectedConversation(itemId)}
                  className={`w-full p-4 text-left hover:bg-gray-50 border-b border-gray-100 ${
                    selectedConversation === itemId ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={item?.images[0]}
                      alt={item?.title}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {otherParticipant?.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {lastMessage.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{item?.title}</p>
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {lastMessage.content}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <img
                  src={items.find(i => i.id === selectedConversation)?.images[0]}
                  alt=""
                  className="w-10 h-10 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-medium text-gray-900">
                    {getOtherParticipant(selectedConversation)?.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {items.find(i => i.id === selectedConversation)?.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {conversations[selectedConversation]?.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.senderId === user?.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.senderId === user?.id ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.createdAt.toLocaleTimeString()}
                      {message.isAutoReply && ' (Auto-reply)'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p>Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
