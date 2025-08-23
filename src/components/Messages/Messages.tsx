import React, { useState } from 'react';
import { Search, Send, Paperclip, Smile, MoreVertical, MessageCircle, Clock, Star, Package } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

export default function Messages() {
  const { user } = useAuth();
  const { items, messages, addMessage } = useApp();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Group messages by item and participants
  const conversations = messages.reduce((acc, message) => {
    const key = `${message.itemId}-${message.senderId}-${message.receiverId}`;
    if (!acc[key]) {
      acc[key] = {
        id: key,
        itemId: message.itemId,
        participants: [message.senderId, message.receiverId],
        messages: [],
        lastMessage: '',
        lastMessageTime: message.createdAt,
        unreadCount: 0
      };
    }
    acc[key].messages.push(message);
    acc[key].lastMessage = message.content;
    acc[key].lastMessageTime = message.createdAt;
    return acc;
  }, {} as Record<string, any>);

  // Get user's conversations (where user is either sender or receiver)
  const userConversations = Object.values(conversations).filter((conv: any) =>
    conv.participants.includes(user?.id)
  );

  // Filter conversations based on search
  const filteredConversations = userConversations.filter((conv: any) => {
    const item = items.find(i => i.id === conv.itemId);
    const otherParticipant = getOtherParticipant(conv);
    return (
      item?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      otherParticipant?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getOtherParticipant = (conversation: any) => {
    const otherUserId = conversation.participants.find((id: string) => id !== user?.id);
    const item = items.find(i => i.id === conversation.itemId);
    
    if (otherUserId === item?.sellerId) {
      return {
        id: otherUserId,
        name: item.sellerName,
        avatar: `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop`,
        role: 'Seller'
      };
    } else {
      return {
        id: otherUserId,
        name: 'Buyer',
        avatar: `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop`,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden" style={{ height: '700px' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-slate-200 flex flex-col bg-gradient-to-b from-slate-50 to-white">
            <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <MessageCircle className="h-6 w-6 text-blue-600" />
                <span>Messages</span>
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-full p-6 w-20 h-20 mx-auto mb-4">
                    <MessageCircle className="h-8 w-8 text-slate-400 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No conversations yet</h3>
                  <p className="text-slate-600">Start chatting with sellers or buyers!</p>
                </div>
              ) : (
                filteredConversations.map((conversation: any) => {
                  const item = items.find(i => i.id === conversation.itemId);
                  const otherParticipant = getOtherParticipant(conversation);
                  
                  return (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all ${
                        selectedConversation === conversation.id 
                          ? 'bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-200' 
                          : ''
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={otherParticipant.avatar}
                            alt={otherParticipant.name}
                            className="h-12 w-12 rounded-full object-cover shadow-md"
                          />
                          <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm font-bold text-slate-900 truncate">
                              {otherParticipant.name}
                            </h3>
                            <span className="text-xs text-slate-500 font-medium">
                              {new Date(conversation.lastMessageTime).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              otherParticipant.role === 'Seller' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {otherParticipant.role}
                            </span>
                            <span className="text-xs text-slate-600 truncate">{item?.title}</span>
                          </div>
                          <p className="text-sm text-slate-600 truncate">{conversation.lastMessage}</p>
                          {conversation.unreadCount > 0 && (
                            <span className="inline-block bg-blue-600 text-white text-xs rounded-full px-2 py-1 mt-2">
                              {conversation.unreadCount}
                            </span>
                          )}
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
                <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-white to-slate-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img
                        src={getOtherParticipant(selectedConv).avatar}
                        alt={getOtherParticipant(selectedConv).name}
                        className="h-12 w-12 rounded-full object-cover shadow-md"
                      />
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">
                          {getOtherParticipant(selectedConv).name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            getOtherParticipant(selectedConv).role === 'Seller' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {getOtherParticipant(selectedConv).role}
                          </span>
                          <div className="flex items-center space-x-1 text-emerald-600">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <span className="text-sm font-medium">Online</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Item Info */}
                    <div className="flex items-center space-x-3 bg-slate-100 rounded-xl p-3">
                      <img
                        src={items.find(i => i.id === selectedConv.itemId)?.images[0]}
                        alt=""
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {items.find(i => i.id === selectedConv.itemId)?.title}
                        </p>
                        <p className="text-sm font-bold text-blue-600">
                          ${items.find(i => i.id === selectedConv.itemId)?.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50 to-white">
                  {selectedConv.messages.map((message: any) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className="flex items-end space-x-2 max-w-xs lg:max-w-md">
                        {message.senderId !== user?.id && (
                          <img
                            src={getOtherParticipant(selectedConv).avatar}
                            alt=""
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        )}
                        <div
                          className={`px-4 py-3 rounded-2xl shadow-sm ${
                            message.senderId === user?.id
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-md'
                              : 'bg-white border border-slate-200 text-slate-900 rounded-bl-md'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <p className={`text-xs mt-2 ${
                            message.senderId === user?.id ? 'text-blue-100' : 'text-slate-500'
                          }`}>
                            {new Date(message.createdAt).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                        {message.senderId === user?.id && (
                          <img
                            src={user.avatar}
                            alt=""
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-slate-200 bg-white">
                  <div className="flex items-center space-x-3">
                    <button className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
                      <Paperclip className="h-5 w-5" />
                    </button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a message..."
                        className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                      />
                      <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600">
                        <Smile className="h-5 w-5" />
                      </button>
                    </div>
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition-all transform hover:scale-105"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full p-8 w-24 h-24 mx-auto mb-6">
                    <MessageCircle className="h-8 w-8 text-blue-600 mx-auto" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Select a conversation</h3>
                  <p className="text-slate-600 text-lg">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
