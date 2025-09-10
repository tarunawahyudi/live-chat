'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { 
  Search, 
  Send, 
  MoreVertical, 
  Settings, 
  LogOut, 
  User, 
  Clock,
  CheckCheck,
  Phone,
  Video,
  Paperclip,
  Image,
  FileText,
  Camera,
  Mic
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isTyping?: boolean;
}

interface Message {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
  isAdmin: boolean;
  status: 'sent' | 'delivered' | 'read';
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    status: 'online',
    lastMessage: 'Hi, I need help with my order',
    lastMessageTime: '2 min ago',
    unreadCount: 2,
    isTyping: false
  },
  {
    id: '2', 
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    status: 'away',
    lastMessage: 'Thank you for your help!',
    lastMessageTime: '15 min ago',
    unreadCount: 0
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com', 
    status: 'online',
    lastMessage: 'Is there a way to track my shipment?',
    lastMessageTime: '1 hour ago',
    unreadCount: 1
  },
  {
    id: '4',
    name: 'Emily Brown',
    email: 'emily@example.com',
    status: 'offline',
    lastMessage: 'I received my order. Everything looks good.',
    lastMessageTime: '2 hours ago',
    unreadCount: 0
  }
];

const mockMessages: Message[] = [
  {
    id: '1',
    userId: '1',
    text: 'Hello! I need some help with my recent order.',
    timestamp: '10:30 AM',
    isAdmin: false,
    status: 'read'
  },
  {
    id: '2',
    userId: '1', 
    text: 'Hi! I\'d be happy to help you with your order. Could you please provide me with your order number?',
    timestamp: '10:32 AM',
    isAdmin: true,
    status: 'read'
  },
  {
    id: '3',
    userId: '1',
    text: 'Sure, it\'s #ORD-12345',
    timestamp: '10:33 AM',
    isAdmin: false,
    status: 'read'
  },
  {
    id: '4',
    userId: '1',
    text: 'Perfect! Let me check that for you. Your order is currently being processed and should ship within 24 hours.',
    timestamp: '10:35 AM',
    isAdmin: true,
    status: 'delivered'
  }
];

export default function DashboardPage() {
  const [selectedUser, setSelectedUser] = useState<User>(mockUsers[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [users, setUsers] = useState(mockUsers);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const router = useRouter();

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendMessage = () => {
    if (!messageText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      userId: selectedUser.id,
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAdmin: true,
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText('');

    // Update user's last message
    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id 
        ? { ...user, lastMessage: messageText, lastMessageTime: 'now', unreadCount: 0 }
        : user
    ));
  };

  const handleAttachmentSelect = (type: string) => {
    console.log('Selected attachment type:', type);
    setShowAttachmentModal(false);
    // Here you would handle file selection based on type
    // For now, just close the modal
  };

  const handleLogout = () => {
    router.push('/login');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-white font-semibold">ChatAdmin</h1>
                <p className="text-blue-100 text-sm">Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/settings')}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-50 border-0 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        {/* User List */}
        <ScrollArea className="flex-1">
          <div className="space-y-1 p-2">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className={`p-3 rounded-xl cursor-pointer transition-all hover:bg-gray-50 ${
                  selectedUser.id === user.id ? 'bg-blue-50 border border-blue-200' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(user.status)}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 truncate">{user.name}</h3>
                      <span className="text-xs text-gray-500">{user.lastMessageTime}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-gray-600 truncate">{user.lastMessage}</p>
                      {user.unreadCount > 0 && (
                        <Badge className="bg-blue-600 text-white text-xs min-w-[20px] h-5 rounded-full flex items-center justify-center">
                          {user.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {selectedUser.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(selectedUser.status)}`} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{selectedUser.name}</h2>
              <p className="text-sm text-gray-500">{selectedUser.email}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4 bg-gray-50">
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.filter(msg => msg.userId === selectedUser.id).map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isAdmin ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.isAdmin
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-900 rounded-bl-sm shadow-sm border border-gray-100'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <div className={`flex items-center justify-end mt-1 space-x-1 ${
                    message.isAdmin ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    <span className="text-xs">{message.timestamp}</span>
                    {message.isAdmin && (
                      <div className="flex">
                        {message.status === 'read' && <CheckCheck className="w-3 h-3" />}
                        {message.status === 'delivered' && <CheckCheck className="w-3 h-3" />}
                        {message.status === 'sent' && <Clock className="w-3 h-3" />}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowAttachmentModal(!showAttachmentModal)}
                className="w-8 h-8 p-0 text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Paperclip className="w-4 h-4" />
              </Button>
              
              {showAttachmentModal && (
                <>
                  {/* Backdrop */}
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={() => setShowAttachmentModal(false)}
                  />
                  
                  {/* Attachment Menu */}
                  <div className="absolute bottom-full left-0 mb-2 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-2 duration-200 min-w-[200px]">
                    <div className="py-2">
                      <button
                        onClick={() => handleAttachmentSelect('image')}
                        className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3 group-hover:shadow-lg transition-shadow">
                          <Image className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Gambar</span>
                      </button>
                      
                      <button
                        onClick={() => handleAttachmentSelect('document')}
                        className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-3 group-hover:shadow-lg transition-shadow">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Dokumen</span>
                      </button>
                      
                      <button
                        onClick={() => handleAttachmentSelect('camera')}
                        className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-3 group-hover:shadow-lg transition-shadow">
                          <Camera className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Kamera</span>
                      </button>
                      
                      <button
                        onClick={() => handleAttachmentSelect('audio')}
                        className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mr-3 group-hover:shadow-lg transition-shadow">
                          <Mic className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Audio</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="flex-1 relative">
              <Input
                placeholder="Type a message..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="pr-12 bg-gray-50 border-0 focus-visible:ring-1 focus-visible:ring-blue-500 rounded-3xl"
              />
              <Button
                onClick={sendMessage}
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8 p-0 bg-blue-600 hover:bg-blue-700 rounded-full"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}