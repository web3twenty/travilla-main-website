import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, ShieldCheck, Check, Sparkles, Building, Compass, Sliders, AlertCircle, ArrowRight } from 'lucide-react';
import { HotelApplication, TourOperatorApplication, Hotel, TourOperator } from '../types';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

interface LiveChatWidgetProps {
  // Pending approvals to showcase simulation tools in sandbox mode
  pendingApplications: HotelApplication[];
  pendingTourApplications: TourOperatorApplication[];
  approvedHotels: Hotel[];
  approvedTourOperators: TourOperator[];
  onApproveHotel: (appId: string) => void;
  onRejectHotel: (appId: string) => void;
  onApproveTour: (appId: string) => void;
  onRejectTour: (appId: string) => void;
}

export default function LiveChatWidget({
  pendingApplications,
  pendingTourApplications,
  approvedHotels,
  approvedTourOperators,
  onApproveHotel,
  onRejectHotel,
  onApproveTour,
  onRejectTour
}: LiveChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'sandbox'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'আসসালামু আলাইকুম! ট্রাভিলা কাস্টমার কেয়ারে আপনাকে স্বাগতম। আমি সুহানা (Suhana), আপনার বুকিং অ্যাসিস্ট্যান্ট। 😊',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: 'welcome-2',
      sender: 'bot',
      text: 'আজ আপনাকে কিভাবে সাহায্য করতে পারি? নিচে থাকা সাধারণ প্রশ্নগুলোতে ট্যাপ করতে পারেন অথবা আপনার জিজ্ঞাসা টাইপ করুন।',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickReplies = [
    { text: 'হোটেল বুকিং কিভাবে করব?', key: 'how_to_book' },
    { text: 'ট্যুর সার্টিফিকেটের সত্যতা কি?', key: 'certificates' },
    { text: 'পেমেন্ট মেথড কি কি?', key: 'payment' },
    { text: 'নিবন্ধন অনুমোদন (Sandbox Tools)?', key: 'sandbox' }
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      let botText = '';
      const lowerText = text.toLowerCase();

      if (lowerText.includes('হোটেল') || lowerText.includes('book') || lowerText.includes('how_to_book')) {
        botText = 'হোটেল বা রিসোর্ট বুকিং করা খুবই সহজ! আমাদের এক্সপ্লোর পেজে গিয়ে আপনার পছন্দের হোটেলটি সিলেক্ট করুন। তারপর উপযুক্ত রুম এবং তারিখ দিয়ে বুকিং কনফার্ম করুন। কোনো ফি বা অতিরিক্ত কমিশন ছাড়াই আপনার বুকিং সরাসরি হোটেল কতৃপক্ষের কাছে পৌঁছে যাবে।';
      } else if (lowerText.includes('সার্টিফিকেট') || lowerText.includes('certificate') || lowerText.includes('validation')) {
        botText = 'ট্রাভিলা-র প্রতিটি ট্যুর অপারেটর সম্পূর্ণ যাচাইকৃত। তারা বাংলাদেশ ট্যুরিজম বোর্ড এবং TOAB-এর নিবন্ধিত সদস্য। আপনি অপারেটরটির পেজে গিয়ে "Awards & Legals" ট্যাবে তাদের আসল ট্রেড লাইসেন্স এবং সার্টিফিকেট কপিগুলো দেখতে পারেন।';
      } else if (lowerText.includes('পেমেন্ট') || lowerText.includes('payment') || lowerText.includes('টাকা')) {
        botText = 'আমরা সরাসরি বুকিং মডেলে বিশ্বাসী। বুকিং করার পর আপনি সরাসরি হোটেল বা অপারেটরের দেওয়া বিকাশ, রকেট, নগদ বা ব্যাংক অ্যাকাউন্টে লেনদেন করতে পারবেন। এতে বুকিং আরও সাশ্রয়ী হয়!';
      } else if (lowerText.includes('নিবন্ধন') || lowerText.includes('sandbox') || lowerText.includes('অনুমোদন') || lowerText.includes('approve') || lowerText.includes('admin')) {
        botText = 'ডেমো রিভিউ করার সুবিধার জন্য আমরা এই চ্যাট উইজেটের ভিতরেই একটি "Sandbox Tools" ট্যাব যোগ করেছি! চ্যাটের উপরে থাকা "Sandbox Tools" ট্যাবে ক্লিক করে আপনি পেন্ডিং হোটেল ও ট্যুর অপারেটরদের রেজিস্ট্রেশন অনুমোদন বা রিজেক্ট করতে পারবেন।';
      } else {
        botText = 'ধন্যবাদ আপনার মেসেজের জন্য! আপনার যেকোনো প্রয়োজনে Travila কাস্টমার সাপোর্ট ২৪/৭ নিয়োজিত রয়েছে। বুকিং সংক্রান্ত কোনো ডিল বা স্পেশাল অফার চেক করতে আমাদের "Special Offers" পেজটি দেখতে পারেন।';
      }

      const botMsg: Message = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            className="w-96 max-w-[calc(100vw-2rem)] h-[550px] max-h-[85vh] bg-white rounded-3xl border border-slate-100 shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-slate-900 text-white px-5 py-4 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Suhana"
                      className="h-10 w-10 rounded-full object-cover border-2 border-emerald-400"
                    />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 border-2 border-slate-900 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black tracking-wide">সুহানা (Suhana)</h3>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Travila Live Support</span>
                      <span className="bg-emerald-500/20 px-1.5 py-0.2 rounded text-[8px] font-mono font-bold text-emerald-200 uppercase">ONLINE</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Internal Tab Selector */}
              <div className="flex bg-slate-950/20 rounded-lg p-0.5 mt-4 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 text-center py-1.5 rounded-md transition-all cursor-pointer ${
                    activeTab === 'chat' ? 'bg-white text-emerald-800 shadow-xs' : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  💬 Live Chat Assistance
                </button>
                <button
                  onClick={() => setActiveTab('sandbox')}
                  className={`flex-1 text-center py-1.5 rounded-md transition-all cursor-pointer flex items-center justify-center gap-1 ${
                    activeTab === 'sandbox' ? 'bg-white text-emerald-800 shadow-xs' : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  <Sliders className="h-3 w-3" />
                  <span>Sandbox (Demo)</span>
                  {(pendingApplications.length + pendingTourApplications.length) > 0 && (
                    <span className="bg-rose-500 text-white text-[9px] h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center animate-pulse">
                      {pendingApplications.length + pendingTourApplications.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 min-h-0 flex flex-col">
              {activeTab === 'chat' ? (
                <>
                  {/* Messages Area */}
                  <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scrollbar-none">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-2.5 items-start max-w-[85%] ${
                          msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                        }`}
                      >
                        {msg.sender === 'bot' && (
                          <div className="h-7 w-7 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-[10px] shrink-0">
                            S
                          </div>
                        )}
                        <div className="space-y-1">
                          <div
                            className={`p-3 rounded-2xl text-xs leading-relaxed ${
                              msg.sender === 'user'
                                ? 'bg-emerald-600 text-white rounded-tr-none'
                                : 'bg-white border border-slate-100 text-slate-800 shadow-2xs rounded-tl-none'
                            }`}
                          >
                            {msg.text}
                          </div>
                          <span className={`block text-[9px] text-slate-400 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex gap-2.5 items-start max-w-[85%]">
                        <div className="h-7 w-7 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-[10px] shrink-0">
                          S
                        </div>
                        <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none shadow-2xs">
                          <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Replies */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 bg-white -mx-4 -mb-4 p-4 shrink-0">
                    {quickReplies.map((qr) => (
                      <button
                        key={qr.key}
                        type="button"
                        onClick={() => {
                          if (qr.key === 'sandbox') {
                            setActiveTab('sandbox');
                          } else {
                            handleSendMessage(qr.text);
                          }
                        }}
                        className="bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 hover:border-emerald-200 border border-slate-200/60 px-3 py-1.5 rounded-full text-[10px] font-semibold transition-all cursor-pointer whitespace-nowrap"
                      >
                        {qr.text}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                /* Sandbox Simulation Control inside the Chat Widget */
                <div className="space-y-4 pr-1">
                  <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 text-[11px] text-amber-800 leading-relaxed">
                    <div className="flex items-center gap-1.5 font-bold uppercase mb-1">
                      <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                      <span>Developer Sandbox Panel</span>
                    </div>
                    এই প্যানেল থেকে আপনি নতুন হোটেল ও ট্যুর অপারেটরদের রেজিস্ট্রেশন অনুমোদন করে লাইভ প্ল্যাটফর্মে যুক্ত করতে পারেন।
                  </div>

                  {/* Section: Pending Hotels */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Building className="h-3 w-3 text-emerald-600" />
                      <span>Pending Hotel Listings ({pendingApplications.length})</span>
                    </h4>

                    {pendingApplications.length === 0 ? (
                      <p className="text-[11px] text-slate-400 bg-white border border-slate-100 p-3 rounded-xl text-center">
                        ✓ No pending hotel applications. Create one in 'Apply for Listing'!
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {pendingApplications.map((app) => (
                          <div key={app.id} className="bg-white border border-slate-100 rounded-xl p-3 space-y-2 shadow-2xs">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <h5 className="text-[11px] font-extrabold text-slate-800 leading-tight">{app.hotelName}</h5>
                                <span className="text-[9px] text-slate-400">{app.address}</span>
                              </div>
                              <span className="bg-emerald-50 text-emerald-700 text-[8px] px-1.5 py-0.2 rounded font-bold uppercase shrink-0">
                                {app.propertyType}
                              </span>
                            </div>

                            {/* Owner and Legal Identity Info */}
                            {(app.ownerName || app.hotelHotline || app.hotelTin) && (
                              <div className="bg-slate-50/80 rounded-lg p-2 text-[10px] space-y-1 text-slate-600 border border-slate-100/50 font-sans leading-relaxed">
                                {app.ownerName && (
                                  <div>
                                    <span className="font-bold text-slate-700">Owner:</span> {app.ownerName} <span className="text-[9px] text-slate-400">({app.ownerPhone})</span>
                                  </div>
                                )}
                                {app.hotelHotline && (
                                  <div>
                                    <span className="font-bold text-slate-700">Hotline:</span> {app.hotelHotline}
                                  </div>
                                )}
                                {(app.hotelTin || app.hotelVat) && (
                                  <div className="flex gap-2">
                                    {app.hotelTin && <div><span className="font-bold text-slate-700">TIN:</span> {app.hotelTin}</div>}
                                    {app.hotelVat && <div><span className="font-bold text-slate-700">VAT:</span> {app.hotelVat}</div>}
                                  </div>
                                )}
                                {(app.checkInTime || app.checkOutTime) && (
                                  <div className="flex gap-2 text-[9px] text-emerald-700 font-semibold bg-emerald-500/5 px-1 py-0.5 rounded">
                                    {app.checkInTime && <div>Check-in: {app.checkInTime}</div>}
                                    {app.checkOutTime && <div>Check-out: {app.checkOutTime}</div>}
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="flex gap-2 pt-1 border-t border-slate-50">
                              <button
                                onClick={() => {
                                  onApproveHotel(app.id);
                                  const confirmMsg: Message = {
                                    id: 'conf-' + Date.now(),
                                    sender: 'bot',
                                    text: `🎉 চমৎকার! "${app.hotelName}" হোটেলটির অনুমোদন সফল হয়েছে। এটি এখন এক্সপ্লোর পেজে এবং লাইভ সার্চে বুকিংয়ের জন্য দৃশ্যমান।`,
                                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                  };
                                  setMessages(prev => [...prev, confirmMsg]);
                                  setActiveTab('chat');
                                }}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[9px] py-1.5 rounded-lg transition-colors cursor-pointer text-center"
                              >
                                Approve Listing
                              </button>
                              <button
                                onClick={() => onRejectHotel(app.id)}
                                className="bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 font-bold text-[9px] px-2.5 py-1.5 rounded-lg border border-slate-100 hover:border-rose-100 transition-colors cursor-pointer"
                              >
                                Decline
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Section: Pending Tour Operators */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Compass className="h-3 w-3 text-emerald-600" />
                      <span>Pending Tour Operators ({pendingTourApplications.length})</span>
                    </h4>

                    {pendingTourApplications.length === 0 ? (
                      <p className="text-[11px] text-slate-400 bg-white border border-slate-100 p-3 rounded-xl text-center">
                        ✓ No pending tour operator licenses. Register one from the footer link!
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {pendingTourApplications.map((app) => (
                          <div key={app.id} className="bg-white border border-slate-100 rounded-xl p-3 space-y-2 shadow-2xs">
                            <div className="flex items-center gap-2">
                              <img
                                src={app.logo}
                                alt={app.companyName}
                                className="h-8 w-8 rounded-lg object-cover border border-slate-100 shrink-0"
                              />
                              <div>
                                <h5 className="text-[11px] font-extrabold text-slate-800 leading-tight">{app.companyName}</h5>
                                <span className="text-[9px] text-slate-400 font-semibold">{app.tagline}</span>
                              </div>
                            </div>

                            <p className="text-[10px] text-slate-500 line-clamp-2 italic leading-relaxed">
                              "{app.description}"
                            </p>

                            <div className="flex gap-2 pt-1 border-t border-slate-50">
                              <button
                                onClick={() => {
                                  onApproveTour(app.id);
                                  const confirmMsg: Message = {
                                    id: 'conf-' + Date.now(),
                                    sender: 'bot',
                                    text: `🚀 অভিনন্দন! "${app.companyName}" ট্যুর অপারেটরটির লাইসেন্স মঞ্জুর করা হয়েছে। তাদের প্রোফাইল এবং প্যাকেজগুলো এখন লাইভ গাইড ট্র্যাকিং সার্চে দৃশ্যমান।`,
                                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                  };
                                  setMessages(prev => [...prev, confirmMsg]);
                                  setActiveTab('chat');
                                }}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[9px] py-1.5 rounded-lg transition-colors cursor-pointer text-center"
                              >
                                Approve Licence
                              </button>
                              <button
                                onClick={() => onRejectTour(app.id)}
                                className="bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 font-bold text-[9px] px-2.5 py-1.5 rounded-lg border border-slate-100 hover:border-rose-100 transition-colors cursor-pointer"
                              >
                                Decline
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Live Stats */}
                  <div className="bg-slate-100 rounded-2xl p-3 space-y-1.5 text-[10px] font-mono text-slate-600">
                    <div className="flex justify-between">
                      <span>Live Approved Hotels:</span>
                      <span className="font-bold text-slate-850">{approvedHotels.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Live Approved Operators:</span>
                      <span className="font-bold text-slate-850">{approvedTourOperators.length}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar (Only visible in chat tab) */}
            {activeTab === 'chat' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }}
                className="p-3 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  placeholder="এখানে বাংলায় অথবা ইংরেজিতে লিখুন..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-full py-2 px-4 text-xs focus:bg-white focus:border-emerald-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="h-8 w-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white disabled:bg-slate-200 disabled:text-slate-400 transition-colors flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        id="btn-live-chat"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-4 shadow-2xl flex items-center justify-center cursor-pointer border border-emerald-500/20 group z-50 focus:outline-none"
      >
        {/* Pulsing Backing Circle to represent live support attention */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <MessageSquare className="h-6 w-6" />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-extrabold text-xs tracking-wide uppercase whitespace-nowrap">
                চ্যাট করুন (Live Chat)
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Small badge overlay showing pending requests to guide users to sandbox */}
        {(pendingApplications.length + pendingTourApplications.length) > 0 && !isOpen && (
          <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-bounce">
            {pendingApplications.length + pendingTourApplications.length}
          </span>
        )}
      </motion.button>
    </div>
  );
}
