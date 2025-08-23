import React, { useState } from 'react';
import { Search, Send, MessageCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

export default function Messages() {
  const { user } = useAuth();
  const { items, messages, addMessage } = useApp();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  console.log('Messages component rendering');
  console.log('User:', user);
  console.log('Items:', items);
  console.log('Messages:', messages);

  // Simple fallback if no user
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Please log in to view messages</h2>
        </div>
      </div>
    );
  }

  // Simple fallback if no data
  if (!items || !messages) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Loading messages...</h2>
        </div>
      </div>
    );
  }

  // Group messages by conversation
  const conversations = messages.reduce((acc, message) => {
    const key = `${message.itemId}-${message.senderId}-${message.receiverId}`;
    if (!acc[key]) {
      acc[key] = {
        id: key,
        itemId: message.itemId,
        participants: [message.senderId, message.receiverId],
        messages: [],
        lastMessage: '',
        lastMessageTime: message.createdAt
      };
    }
    acc[key].messages.push(message);
    acc[key].lastMessage = message.content;
    acc[key].lastMessageTime = message.createdAt;
    return acc;
  }, {} as Record<string, any>);

  // Get user's conversations
  const userConversations = Object.values(conversations).filter((conv: any) =>
    conv.participants.includes(user.id)
  );

  const getOtherParticipant = (conversation: any) => {
    const otherUserId = conversation.participants.find((id: string) => id !== user.id);
    const item = items.find(i => i.id === conversation.itemId);
    
    if (otherUserId === item?.sellerId) {
      return {
        id: otherUserId,
        name: item.sellerName || 'Seller',
        role: 'Seller'
      };
    } else {
      return {
        id: otherUserId,
        name: 'Buyer',
        role: 'Buyer'
      };
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation && user) {
      const conversation = userConversations.find(conv => conv.id === selectedConversation);
      if (conversation) {
        const otherParticipant = getOtherParticipant(conversation);
        
        addMessage({
          itemId: conversation.itemId,
          senderId: user.id,
          senderName: user.name,
          receiverId: otherParticipant.id,
          content: newMessage
        });
        setNewMessage('');
      }
    }
  };

  const selectedConv = userConversations.find(conv => conv.id === selectedConversation);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow border overflow-hidden" style={{ height: '600px' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <MessageCircle className="h-5 w-5 mr-2 text-blue-600" />
                Messages
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {userConversations.length === 0 ? (
                <div className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations yet</h3>
                  <p className="text-gray-600">Start chatting with sellers or buyers!</p>
                </div>
              ) : (
                userConversations.map((conversation: any) => {
                  const item = items.find(i => i.id === conversation.itemId);
                  const otherParticipant = getOtherParticipant(conversation);
                  
                  return (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                        selectedConversation === conversation.id ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {otherParticipant.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm font-medium text-gray-900 truncate">
                              {otherParticipant.name}
                            </h3>
                            <span className="text-xs text-gray-500">
                              {new Date(conversation.lastMessageTime).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              otherParticipant.role === 'Seller' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {otherParticipant.role}
                            </span>
                            <span className="text-xs text-gray-600 truncate">{item?.title}</span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-700">
                          {getOtherParticipant(selectedConv).name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {getOtherParticipant(selectedConv).name}
                        </h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          getOtherParticipant(selectedConv).role === 'Seller' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {getOtherParticipant(selectedConv).role}
                        </span>
                      </div>
                    </div>
                    
                    {/* Item Info */}
                    <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-2">
                      <div className="w-8 h-8 bg-gray-300 rounded"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {items.find(i => i.id === selectedConv.itemId)?.title}
                        </p>
                        <p className="text-sm font-semibold text-blue-600">
                          ${items.find(i => i.id === selectedConv.itemId)?.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {selectedConv.messages.map((message: any) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className="flex items-end space-x-2 max-w-xs lg:max-w-md">
                        {message.senderId !== user.id && (
                          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                            <span className="text-xs text-gray-700">
                              {getOtherParticipant(selectedConv).name.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div
                          className={`px-3 py-2 rounded-lg ${
                            message.senderId === user.id
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.senderId === user.id ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {new Date(message.createdAt).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                        {message.senderId === user.id && (
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-xs text-white">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                        )}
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
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
