'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, ChatContact, ChatMessage } from '@/services/api';
import { 
  Search, SlidersHorizontal, Phone, Video, MoreVertical, 
  Paperclip, Smile, Send, MapPin, Mail, PhoneCall, 
  Users2, MessageSquare, Bell, Ban, Calendar, 
  Check, CheckCheck, Eye
} from 'lucide-react';

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'groups'>('all');
  const [typedMessage, setTypedMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);

  const [contacts, setContacts] = useState<ChatContact[]>([]);
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  const [isLoadingContacts, setIsLoadingContacts] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  const chatLogsEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom helper
  const scrollToBottom = () => {
    chatLogsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Fetch contacts on mount
  useEffect(() => {
    async function loadContacts() {
      setIsLoadingContacts(true);
      try {
        const data = await api.getChatContacts();
        setContacts(data);
        if (data.length > 0) {
          // Select first contact by default
          setSelectedContact(data[0]);
        }
      } catch (err) {
        console.error('Failed to load chat contacts:', err);
      } finally {
        setIsLoadingContacts(false);
      }
    }
    loadContacts();
  }, []);

  // Fetch messages when selected contact changes
  useEffect(() => {
    if (!selectedContact) return;
    const contactId = selectedContact.id;

    async function loadMessages() {
      setIsLoadingMessages(true);
      try {
        const data = await api.getChatMessages(contactId);
        setMessages(data);
      } catch (err) {
        console.error('Failed to load chat messages:', err);
      } finally {
        setIsLoadingMessages(false);
        setTimeout(scrollToBottom, 50);
      }
    }
    loadMessages();
  }, [selectedContact]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !selectedContact) return;

    const newMessage: ChatMessage = {
      id: messages.length + 1,
      sender: 'amit',
      text: typedMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };

    setMessages(prev => [...prev, newMessage]);
    setTypedMessage('');
    setTimeout(scrollToBottom, 50);
  };

  // Right Sidebar: Selected Contact Details Panel
  const RightSidebar = () => {
    if (!selectedContact) {
      return (
        <div className="bg-white border border-gray-200 rounded-xl p-4.5 shadow-xs text-center text-gray-400 font-bold text-xs">
          Select a contact to view details.
        </div>
      );
    }

    return (
      <div className="space-y-6">
        
        {/* Profile Card Widget */}
        <div className="bg-white border border-gray-200 rounded-xl p-4.5 shadow-xs text-center flex flex-col items-center">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">About {selectedContact.name}</h3>
          
          <div className="h-16 w-16 rounded-full bg-brand/10 border border-brand/20 text-brand font-bold text-lg flex items-center justify-center mb-3.5 relative">
            {selectedContact.avatarText}
            {selectedContact.active && (
              <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-white" />
            )}
          </div>

          <h4 className="text-sm font-black text-gray-900 leading-snug">{selectedContact.name}</h4>
          <span className="text-[10px] text-gray-555 font-semibold block leading-tight mt-0.5">
            {selectedContact.title}
          </span>

          {/* Detailed stats */}
          <div className="w-full mt-4 space-y-2.5 text-left border-t border-gray-100 pt-3.5">
            <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
              <MapPin className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
              <span>Bangalore, Karnataka</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 font-medium truncate">
              <Mail className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
              <span className="truncate">{selectedContact.id}@networkers.com</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
              <PhoneCall className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
              <Users2 className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
              <span>2 mutual connections</span>
            </div>
          </div>

          {/* Dynamic mutuals stack */}
          <div className="flex items-center -space-x-1.5 mt-3 w-full justify-start pl-5.5">
            <div className="h-6 w-6 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[9px] font-bold text-blue-700">HK</div>
            <div className="h-6 w-6 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[9px] font-bold text-green-700">PS</div>
          </div>

        </div>

        {/* Shared Media Widget */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Shared Media</h3>
            <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
          </div>
          
          {/* Gallery grid mock layout */}
          <div className="grid grid-cols-3 gap-2">
            <div className="h-14 rounded bg-gray-100 border border-gray-200 flex flex-col items-center justify-center p-1.5 text-center">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Plan A</span>
              <span className="text-[7px] text-gray-400 block mt-0.5">Structure</span>
            </div>
            <div className="h-14 rounded bg-gray-100 border border-gray-200 flex flex-col items-center justify-center p-1.5 text-center">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Site B</span>
              <span className="text-[7px] text-gray-400 block mt-0.5">Render</span>
            </div>
            <div className="h-14 rounded bg-gray-900 border border-gray-800 flex flex-col items-center justify-center p-1.5 text-center relative overflow-hidden text-white">
              <span className="text-xs font-black relative z-10">+8</span>
              <span className="text-[7px] font-semibold text-gray-300 relative z-10 uppercase">Files</span>
            </div>
          </div>
        </div>

        {/* Common Connections Widget */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Common Connections (2)</h3>
            <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
          </div>
          <div className="space-y-3">
            
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-[10px]">RM</div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Rahul Mehta</h4>
                  <span className="text-[9px] text-gray-500 block leading-tight">Project Manager at XYZ Infra</span>
                </div>
              </div>
              <button className="h-7 w-7 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-400 hover:text-brand flex items-center justify-center transition-all cursor-pointer bg-white">
                <MessageSquare className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-[10px]">VS</div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Vivek Singh</h4>
                  <span className="text-[9px] text-gray-500 block leading-tight">Interior Designer at DesignCore</span>
                </div>
              </div>
              <button className="h-7 w-7 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-400 hover:text-brand flex items-center justify-center transition-all cursor-pointer bg-white">
                <MessageSquare className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* Chat Options Widget */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3.5">Chat Options</h3>
          <div className="space-y-3.5">
            
            <button className="w-full flex items-center gap-3 text-left text-xs font-bold text-gray-700 hover:text-brand transition-colors cursor-pointer bg-transparent border-0 p-0">
              <Search className="h-4.5 w-4.5 text-gray-400" />
              <span>Search in Conversation</span>
            </button>

            <div className="flex items-center justify-between gap-3 text-xs font-bold text-gray-700">
              <div className="flex items-center gap-3">
                <Bell className="h-4.5 w-4.5 text-gray-400" />
                <span>Mute Notifications</span>
              </div>
              {/* Toggle Switch */}
              <button 
                onClick={() => setIsMuted(prev => !prev)}
                className={`w-8 h-4 rounded-full transition-colors relative cursor-pointer border-0 ${
                  isMuted ? 'bg-brand' : 'bg-gray-200'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.25 transition-all shadow-xs ${
                  isMuted ? 'right-0.25' : 'left-0.25'
                }`} />
              </button>
            </div>

            <button className="w-full flex items-center gap-3 text-left text-xs font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer border-t border-gray-100 pt-3.5 bg-transparent border-x-0 border-b-0 p-0">
              <Ban className="h-4.5 w-4.5 text-brand" />
              <span>Block User</span>
            </button>

          </div>
        </div>

      </div>
    );
  };

  return (
    <AppLayout rightSidebar={<RightSidebar />}>
      <div className="h-[calc(100vh-112px)] flex bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
        
        {/* Left Column: Chat Directory List */}
        <div className="w-80 border-r border-gray-200 flex flex-col flex-shrink-0 h-full bg-white">
          
          {/* Header section */}
          <div className="p-4 border-b border-gray-100 space-y-3">
            <div>
              <h1 className="text-base font-black text-gray-900 leading-none">Messages</h1>
              <p className="text-[11px] text-gray-400 font-semibold mt-1">Stay connected and grow your network.</p>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search messages..."
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all text-gray-900"
              />
            </div>
          </div>

          {/* Sub-tabs Selection */}
          <div className="border-b border-gray-100 px-4 flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('all')}
              className={`py-3 text-xs font-bold relative transition-all cursor-pointer ${
                activeTab === 'all' ? 'text-brand' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <span>All</span>
              {activeTab === 'all' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t" />}
            </button>
            <button 
              onClick={() => setActiveTab('unread')}
              className={`py-3 text-xs font-bold relative transition-all cursor-pointer flex items-center gap-1 ${
                activeTab === 'unread' ? 'text-brand' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <span>Unread</span>
              <span className="bg-brand text-white text-[9px] px-1 py-0.5 rounded-full font-bold">
                {isLoadingContacts ? '..' : contacts.filter(c => c.unread > 0).length}
              </span>
              {activeTab === 'unread' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t" />}
            </button>
            <button 
              onClick={() => setActiveTab('groups')}
              className={`py-3 text-xs font-bold relative transition-all cursor-pointer ${
                activeTab === 'groups' ? 'text-brand' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <span>Groups</span>
              {activeTab === 'groups' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t" />}
            </button>
          </div>

          {/* Contact lists */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {isLoadingContacts ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="p-3.5 flex items-center gap-3 animate-pulse">
                  <div className="h-9 w-9 rounded-full bg-gray-150 flex-shrink-0" />
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="h-3 bg-gray-150 rounded w-1/3" />
                    <div className="h-2.5 bg-gray-150 rounded w-1/2" />
                    <div className="h-2 bg-gray-100 rounded w-2/3" />
                  </div>
                </div>
              ))
            ) : contacts.map((contact) => {
              const selected = selectedContact?.id === contact.id;
              return (
                <div 
                  key={contact.id} 
                  onClick={() => setSelectedContact(contact)}
                  className={`p-3.5 flex items-start gap-3 cursor-pointer transition-all hover:bg-gray-50/50 ${
                    selected ? 'bg-brand/5 border-l-3 border-brand pl-2.5' : ''
                  }`}
                >
                  <div className="h-9 w-9 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center relative flex-shrink-0">
                    {contact.avatarText}
                    {contact.active && (
                      <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h4 className="text-xs font-black text-gray-900 truncate leading-snug">{contact.name}</h4>
                      <span className="text-[9px] text-gray-400 font-semibold">{contact.time}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 block truncate font-medium leading-none">{contact.title}</span>
                    <p className={`text-[10.5px] mt-1.5 truncate leading-tight ${
                      contact.unread > 0 ? 'text-gray-900 font-black' : 'text-gray-400 font-medium'
                    }`}>
                      {contact.snippet}
                    </p>
                  </div>

                  {contact.unread > 0 && !selected && (
                    <span className="bg-brand text-white text-[9px] font-bold h-4.5 min-w-4.5 rounded-full flex items-center justify-center flex-shrink-0 mt-2">
                      {contact.unread}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer CTA */}
          <div className="p-3 border-t border-gray-100">
            <button className="w-full h-8 text-center border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-800 text-xs font-bold rounded-lg transition-colors cursor-pointer bg-white">
              View All Messages
            </button>
          </div>

        </div>

        {/* Right Section: Chat Window */}
        <div className="flex-1 flex flex-col h-full bg-gray-50">
          
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <div className="h-14 border-b border-gray-200 bg-white px-4 flex items-center justify-between shadow-2xs flex-shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="h-8.5 w-8.5 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-xs relative flex-shrink-0">
                    {selectedContact.avatarText}
                    {selectedContact.active && (
                      <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-gray-900 leading-none flex items-center gap-1">
                      <span>{selectedContact.name}</span>
                    </h3>
                    <span className="text-[10px] text-gray-400 font-semibold block leading-tight mt-0.5">
                      {selectedContact.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-gray-400">
                  <button className="h-8 w-8 rounded-lg hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><Phone className="h-4 w-4" /></button>
                  <button className="h-8 w-8 rounded-lg hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><Video className="h-4 w-4" /></button>
                  <button className="h-8 w-8 rounded-lg hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer border-l border-gray-100 pl-2"><MoreVertical className="h-4.5 w-4.5" /></button>
                </div>
              </div>

              {/* Chat Logs Window */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                
                {/* Timestamp divider */}
                <div className="text-center py-2 relative">
                  <span className="bg-gray-100 border border-gray-200 text-gray-400 font-extrabold text-[9px] px-2.5 py-0.5 rounded-full relative z-10 leading-none">
                    Today
                  </span>
                  <div className="absolute inset-x-0 top-1/2 h-px bg-gray-200 -z-0" />
                </div>

                {isLoadingMessages ? (
                  Array.from({ length: 3 }).map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`flex gap-2.5 max-w-[50%] animate-pulse ${
                        idx % 2 === 0 ? 'mr-auto' : 'ml-auto flex-row-reverse'
                      }`}
                    >
                      <div className="h-6 w-6 rounded-full bg-gray-150 flex-shrink-0" />
                      <div className="space-y-1 flex-1">
                        <div className="h-8 bg-gray-150 rounded-xl w-32" />
                        <div className="h-2 bg-gray-100 rounded w-10 mt-1" />
                      </div>
                    </div>
                  ))
                ) : messages.length > 0 ? (
                  messages.map((msg) => {
                    if (msg.isSystem) {
                      return (
                        <div key={msg.id} className="max-w-xs bg-white border border-red-100 rounded-xl p-4.5 shadow-md mx-auto text-center space-y-3 animate-scale-up">
                          <div className="h-9 w-9 rounded-full bg-red-50 text-brand flex items-center justify-center mx-auto border border-red-100">
                            <Calendar className="h-4.5 w-4.5 text-brand" />
                          </div>
                          <div>
                            <h4 className="text-xs font-black text-gray-900 leading-tight">{msg.meetingDetails?.title}</h4>
                            <span className="text-[10px] text-gray-500 font-bold block mt-0.5">{msg.meetingDetails?.time}</span>
                          </div>
                          <button className="w-full py-1.5 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-extrabold transition-all cursor-pointer bg-white">
                            View Details
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div 
                        key={msg.id} 
                        className={`flex items-end gap-2.5 max-w-[70%] ${
                          msg.isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                        }`}
                      >
                        {/* Sender initials avatar */}
                        {!msg.isMe && (
                          <div className="h-6 w-6 rounded-full bg-brand/10 text-brand font-bold text-[8px] flex items-center justify-center flex-shrink-0">
                            {selectedContact.avatarText}
                          </div>
                        )}

                        <div className="space-y-0.5">
                          <div className={`p-3 rounded-2xl text-[11.5px] leading-relaxed shadow-3xs font-medium ${
                            msg.isMe 
                              ? 'bg-red-50 text-brand rounded-br-2xs border border-red-100' 
                              : 'bg-white text-gray-800 rounded-bl-2xs border border-gray-100'
                          }`}>
                            <p>{msg.text}</p>
                          </div>
                          
                          <div className={`flex items-center gap-1 text-[9px] text-gray-400 font-bold pt-0.5 ${
                            msg.isMe ? 'justify-end' : 'justify-start'
                          }`}>
                            <span>{msg.time}</span>
                            {msg.isMe && <CheckCheck className="h-3 w-3 text-brand" />}
                          </div>
                        </div>

                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-10 text-xs font-bold text-gray-400">
                    No messages yet. Send a message to start the conversation!
                  </div>
                )}

                <div ref={chatLogsEndRef} />
              </div>

              {/* Message Input Footer Bar */}
              <form onSubmit={handleSendMessage} className="h-16 border-t border-gray-200 bg-white px-4 flex items-center gap-3 flex-shrink-0">
                <button 
                  type="button" 
                  className="h-8.5 w-8.5 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors cursor-pointer border-0 bg-white"
                >
                  <Paperclip className="h-4.5 w-4.5" />
                </button>
                
                <input 
                  type="text" 
                  placeholder="Type a message..."
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  className="flex-1 h-9 rounded-lg border border-gray-200 bg-gray-50 px-4 text-xs text-gray-900 outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium"
                />

                <button 
                  type="button" 
                  className="h-8.5 w-8.5 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors cursor-pointer border-0 bg-white"
                >
                  <Smile className="h-4.5 w-4.5" />
                </button>

                <button 
                  type="submit"
                  className="h-9 w-9 rounded-full bg-brand hover:bg-brand-hover text-white flex items-center justify-center transition-all cursor-pointer shadow-md active:scale-95 flex-shrink-0 border-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-gray-400 font-bold text-xs">
              <MessageSquare className="h-12 w-12 text-gray-300 mb-2.5" />
              <span>Select a contact from the list to view the conversation.</span>
            </div>
          )}

        </div>

      </div>
    </AppLayout>
  );
}
