import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calendar, Phone, ShieldCheck, Sparkles, Tag, Ticket, ChevronLeft, ChevronRight, Share2, Info, Check } from 'lucide-react';
import { promotionsData, Promotion } from '../data/promotionsData';

interface PromotionsPageProps {
  onNavigate: (page: string) => void;
  initialPromotionId?: string | null;
}

export function PromotionsPage({ onNavigate, initialPromotionId }: PromotionsPageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(initialPromotionId || null);

  const currentPromotion = promotionsData.find(p => p.id === selectedId);

  // If a promotion is selected, render Single View Page
  if (currentPromotion) {
    const currentIndex = promotionsData.findIndex(p => p.id === selectedId);
    const prevPromotion = currentIndex > 0 ? promotionsData[currentIndex - 1] : promotionsData[promotionsData.length - 1];
    const nextPromotion = currentIndex < promotionsData.length - 1 ? promotionsData[currentIndex + 1] : promotionsData[0];

    // Offers you may like (exclude current promotion)
    const relatedOffers = promotionsData.filter(p => p.id !== selectedId).slice(0, 3);

    return (
      <div className="w-full py-8 bg-slate-50 min-h-screen animate-fade-in font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Back button */}
          <button
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-colors cursor-pointer shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>সকল প্রোমোশনে ফিরে যান (Back to Promotions)</span>
          </button>

          {/* Banner at the very beginning */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[320px] sm:h-[440px] bg-slate-900">
            <img
              src={currentPromotion.imageUrl}
              alt={currentPromotion.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
            
            <div className="absolute top-4 left-4 flex gap-2">
              <span className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-lg ${
                currentPromotion.badge === 'Hot Deal' ? 'bg-red-500' :
                currentPromotion.badge === 'Student Special' ? 'bg-blue-600' : 'bg-emerald-600'
              }`}>
                {currentPromotion.badge}
              </span>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-slate-700">
                {currentPromotion.type.toUpperCase()}
              </span>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 text-white space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full w-fit">
                <Calendar className="h-3.5 w-3.5" />
                <span>ক্যাম্পেইন সময়কাল: {currentPromotion.campaignPeriod}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {currentPromotion.banglaTitle || currentPromotion.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 font-medium">
                {currentPromotion.banglaSubtitle || currentPromotion.subtitle}
              </p>
            </div>
          </div>

          {/* Details Content & Booking Sidebar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-xs text-slate-400">
                  <span>প্রকাশিত: {currentPromotion.publishedDate}</span>
                  <span>লিখেছেন: {currentPromotion.author}</span>
                </div>

                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-emerald-600" />
                  <span>অফারের বিস্তারিত বিবরণ (Offer Overview)</span>
                </h2>
                
                <div className="space-y-4 text-sm text-slate-600 font-sans leading-relaxed">
                  {currentPromotion.fullDescription.map((desc, i) => (
                    <p key={i}>{desc}</p>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50/60 rounded-3xl p-6 sm:p-8 border border-amber-100/60 shadow-xs space-y-4">
                <h3 className="text-base font-black text-amber-900 flex items-center gap-2">
                  <Info className="h-5 w-5 text-amber-600" />
                  <span>শর্তাবলী ও নিয়মাবলী (Terms & Conditions)</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-amber-900/80 list-disc pl-5 font-sans leading-relaxed">
                  {currentPromotion.terms.map((term, i) => (
                    <li key={i}>{term}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md space-y-6 sticky top-24">
                <div className="text-center space-y-2 pb-4 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">সহযোগিতা ও বুকিং</span>
                  <h3 className="text-lg font-extrabold text-slate-900">অফারটি লুফে নিন</h3>
                  <p className="text-xs text-slate-500">আমাদের এক্সপার্ট সাপোর্ট টিম ২৪/৭ প্রস্তুত রয়েছে আপনার বুকিং কনফার্ম করতে।</p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      if (currentPromotion.type === 'hotel') onNavigate('explore');
                      else if (currentPromotion.type === 'flight' || currentPromotion.type === 'tour') onNavigate('tours');
                      else onNavigate('explore');
                    }}
                    className="w-full rounded-xl py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Ticket className="h-4 w-4" />
                    <span>এখনই বুক করুন (Book Now)</span>
                  </button>

                  <a
                    href="tel:+8809612112233"
                    className="w-full rounded-xl py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer text-center"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    <span>কল করুন: +880 9612-112233</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>১০০% ভেরিফাইড এবং নিরাপদ ট্রাভেল সার্ভিস</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Previous - Next Buttons at the bottom */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => setSelectedId(prevPromotion.id)}
              className="w-full sm:w-auto flex items-center gap-3 px-5 py-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 transition-all text-left group cursor-pointer"
            >
              <div className="h-9 w-9 rounded-full bg-slate-100 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">পূর্ববর্তী অফার (Previous)</span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 line-clamp-1 max-w-[240px]">
                  {prevPromotion.banglaTitle || prevPromotion.title}
                </span>
              </div>
            </button>

            <button
              onClick={() => setSelectedId(nextPromotion.id)}
              className="w-full sm:w-auto flex items-center justify-end gap-3 px-5 py-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 transition-all text-right group cursor-pointer"
            >
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">পরবর্তী অফার (Next)</span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 line-clamp-1 max-w-[240px]">
                  {nextPromotion.banglaTitle || nextPromotion.title}
                </span>
              </div>
              <div className="h-9 w-9 rounded-full bg-slate-100 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ChevronRight className="h-5 w-5" />
              </div>
            </button>
          </div>

          {/* Offers You May Like Section */}
          <div className="space-y-6 pt-6">
            <div className="border-b border-slate-200 pb-3">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-600" />
                <span>Offers you may like (আপনার পছন্দ হতে পারে)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedOffers.map((offer) => (
                <div
                  key={offer.id}
                  onClick={() => setSelectedId(offer.id)}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="h-40 overflow-hidden relative">
                    <img
                      src={offer.imageUrl}
                      alt={offer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase text-white shadow-xs ${
                        offer.badge === 'Hot Deal' ? 'bg-red-500' :
                        offer.badge === 'Student Special' ? 'bg-blue-600' : 'bg-emerald-600'
                      }`}>
                        {offer.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block mb-1">
                        {offer.campaignPeriod}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {offer.banglaTitle || offer.title}
                      </h4>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
                      <span>বিস্তারিত দেখুন</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Promotions List View (Blog-like layout)
  return (
    <div className="w-full py-10 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-emerald-100 text-emerald-800">
            Exclusive Promotions Hub
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            ট্রাভিলা প্রোমোশনাল অফারসমূহ
          </h1>
          <p className="text-sm text-slate-600 font-medium">
            ভ্রমণকে সাশ্রয়ী ও আনন্দদায়ক করতে আমাদের সকল এক্সক্লুসিভ ডিসকাউন্ট, ক্যাশব্যাক ও ক্যাম্পেইন অফার এক সাথে।
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {promotionsData.map((promo) => (
            <div
              key={promo.id}
              onClick={() => setSelectedId(promo.id)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={promo.imageUrl}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase text-white shadow-md ${
                    promo.badge === 'Hot Deal' ? 'bg-red-500' :
                    promo.badge === 'Student Special' ? 'bg-blue-600' : 'bg-emerald-600'
                  }`}>
                    {promo.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold text-emerald-300 block mb-1">
                    {promo.campaignPeriod}
                  </span>
                  <h3 className="text-base font-extrabold tracking-tight leading-snug line-clamp-1">
                    {promo.banglaTitle || promo.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 font-sans line-clamp-2 leading-relaxed">
                  {promo.shortDescription}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">
                    {promo.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 group-hover:translate-x-1 transition-transform">
                    <span>বিস্তারিত পড়ুন</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
