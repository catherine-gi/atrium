'use client';

import { useState } from 'react';

interface Conversation {
  id: string;
  participant: {
    id: string;
    name: string;
    email: string;
  };
  lastMessage: {
    content: string;
    timestamp: string;
    isRead: boolean;
  };
  unreadCount: number;
}

interface Message {
  id: number;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');

  // Mock conversations
  const conversations: Conversation[] = [
    {
      id: '1',
      participant: {
        id: 'user1',
        name: 'John Doe',
        email: 'john@example.com'
      },
      lastMessage: {
        content: 'Hey, is the vintage watch still available?',
        timestamp: '2 min ago',
        isRead: false
      },
      unreadCount: 3
    },
    {
      id: '2',
      participant: {
        id: 'user2',
        name: 'Jane Smith',
        email: 'jane@example.com'
      },
      lastMessage: {
        content: 'Thanks for the quick delivery!',
        timestamp: '1 hour ago',
        isRead: true
      },
      unreadCount: 0
    },
    {
      id: '3',
      participant: {
        id: 'user3',
        name: 'Bob Wilson',
        email: 'bob@example.com'
      },
      lastMessage: {
        content: 'When does the auction end exactly?',
        timestamp: '3 hours ago',
        isRead: false
      },
      unreadCount: 1
    }
  ];

  // Mock messages for each conversation
  const getMessagesForConversation = (conversationId: string): Message[] => {
    if (conversationId === '1') {
      return [
        {
          id: 1,
          senderId: 'user1',
          senderName: 'John Doe',
          content: 'Hey, is the vintage watch still available?',
          timestamp: '2:30 PM',
          isOwn: false
        },
        {
          id: 2,
          senderId: 'current',
          senderName: 'You',
          content: 'Yes, it is! The auction ends tomorrow at 6 PM.',
          timestamp: '2:31 PM',
          isOwn: true
        },
        {
          id: 3,
          senderId: 'user1',
          senderName: 'John Doe',
          content: 'Perfect! What\'s the current bid?',
          timestamp: '2:32 PM',
          isOwn: false
        }
      ];
    }
    
    if (conversationId === '2') {
      return [
        {
          id: 1,
          senderId: 'user2',
          senderName: 'Jane Smith',
          content: 'I received the item today!',
          timestamp: '1:00 PM',
          isOwn: false
        },
        {
          id: 2,
          senderId: 'current',
          senderName: 'You',
          content: 'Awesome! How do you like it?',
          timestamp: '1:05 PM',
          isOwn: true
        },
        {
          id: 3,
          senderId: 'user2',
          senderName: 'Jane Smith',
          content: 'Thanks for the quick delivery!',
          timestamp: '1:10 PM',
          isOwn: false
        }
      ];
    }
    
    if (conversationId === '3') {
      return [
        {
          id: 1,
          senderId: 'user3',
          senderName: 'Bob Wilson',
          content: 'When does the auction end exactly?',
          timestamp: '11:00 AM',
          isOwn: false
        }
      ];
    }
    
    return [];
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;
    console.log('Sending message:', newMessage, 'to conversation:', selectedConversation.id);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleConversationClick = (conversation: Conversation) => {
    setSelectedConversation(conversation);
  };

  const currentMessages = selectedConversation ? getMessagesForConversation(selectedConversation.id) : [];

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Messages</h1>
      
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden" style={{ height: '600px' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="font-semibold text-gray-800">Conversations</h2>
              <p className="text-sm text-gray-600">{conversations.length} active chats</p>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => handleConversationClick(conversation)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedConversation?.id === conversation.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-blue-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold">
                        {conversation.participant.name.charAt(0)}
                      </span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-900 truncate">
                          {conversation.participant.name}
                        </h3>
                        {conversation.unreadCount > 0 && (
                          <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                      <p className={`text-sm truncate ${
                        conversation.lastMessage.isRead ? 'text-gray-500' : 'text-gray-900 font-medium'
                      }`}>
                        {conversation.lastMessage.content}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {conversation.lastMessage.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-300 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {selectedConversation.participant.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {selectedConversation.participant.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {selectedConversation.participant.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {currentMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className="flex items-start gap-2 max-w-xs lg:max-w-md">
                        {!message.isOwn && (
                          <div className="w-8 h-8 bg-blue-300 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-semibold">
                              {message.senderName.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div
                          className={`px-4 py-2 rounded-lg ${
                            message.isOwn
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-800'
                          }`}
                        >
                          <p>{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.isOwn ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                        {message.isOwn && (
                          <div className="w-8 h-8 bg-green-300 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-semibold">
                              Y
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={`Message ${selectedConversation.participant.name}...`}
                      rows={1}
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-gray-600">
                    Choose a conversation from the left to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
