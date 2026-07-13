import React from 'react';
import { Flame, Compass, ArrowRight, Star, MapPin, ShieldCheck, Zap, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROPERTY_TYPES } from '../data/mockData';
import Hero from '../components/Hero';
import HotelCard from '../components/HotelCard';
import { BlogSection } from '../components/Blog';
import ExclusiveOffers from '../components/ExclusiveOffers';

export const LandingPage: React.FC = () => {
  const {
    hotels,
    tourOperators,
    categoryFilter,
    setCategoryFilter,
    handleSearch,
    handleTourSearch,
    handleNavigate,
    handleSelectDeal,
    setSelectedHotelId,
    setSelectedTourOperatorId,
    setActivePage
  } = useApp();

  // Helper functions
  const calculateDiscountPercent = (original: number, discounted: number) => {
    return Math.round(((original - discounted) / original) * 100);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  // Collect promotional deals from active approved hotels
  const promotionalDeals: { hotel: any; room: any }[] = [];
  hotels.forEach((hotel) => {
    if (hotel.isApproved && hotel.rooms) {
      hotel.rooms.forEach((room) => {
        if (room.discountPrice && room.discountPrice < room.price) {
          promotionalDeals.push({ hotel, room });
        }
      });
    }
  });
  const homepageDeals = promotionalDeals.slice(0, 6);

  // Collect all active tour packages from licensed tour operators
  const activeTours: { operator: any; pkg: any }[] = [];
  tourOperators.forEach((op) => {
    if (op.isApproved && op.packages) {
      op.packages.forEach((pkg: any) => {
        if (pkg.isAvailable) {
          activeTours.push({ operator: op, pkg });
        }
      });
    }
  });
  const homepageTours = activeTours.slice(0, 6);

  // Filtering hotels logic (Featured Properties filtering)
  const filteredHotels = hotels.filter((hotel) => {
    if (categoryFilter !== 'All' && hotel.propertyType !== categoryFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner Section with Video background and search */}
      <Hero 
        onSearch={handleSearch} 
        onTourSearch={handleTourSearch} 
        activeCount={hotels.length} 
        onNavigate={handleNavigate} 
      />

      {/* Exclusive Offers Slider Section */}
      <ExclusiveOffers onNavigate={handleNavigate} />

      {/* Featured Properties Filter and List */}
      <section id="featured-properties" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center md:text-left mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
              Featured Properties
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Discover our top-rated properties based on traveler reviews and trust scores.
            </p>
          </div>

          {/* Category Filtering option selection */}
          <div className="flex flex-wrap gap-2">
            {PROPERTY_TYPES.map((type) => (
              <button
                key={type.value}
                id={`filter-${type.value}`}
                onClick={() => setCategoryFilter(type.value)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  categoryFilter === type.value
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {filteredHotels.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            No hotels found in this category right now!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                onSelect={(id) => setSelectedHotelId(id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Special Promotional Offers Section */}
      {homepageDeals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-xs font-bold tracking-wider text-red-600 uppercase mb-3">
                <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                <span>Limited Hot Deals</span>
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
                Special Offers & Promotional Deals
              </h2>
              <p className="mt-2 text-sm text-slate-500 max-w-xl">
                Grab verified hotel promotions directly with massive discount rates of up to 25% off!
              </p>
            </div>

            <button
              onClick={() => handleNavigate('deals')}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs py-3 px-5 transition-all shadow-md shrink-0 self-center md:self-end cursor-pointer"
            >
              <span>View All Offers ({promotionalDeals.length})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homepageDeals.map(({ hotel, room }) => {
              const savePercent = calculateDiscountPercent(room.price, room.discountPrice!);

              return (
                <div
                  key={`${hotel.id}-${room.id}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all"
                >
                  {/* Image & Discount Badge */}
                  <div 
                    onClick={() => handleSelectDeal(hotel.id, room.id)}
                    className="h-48 overflow-hidden relative cursor-pointer"
                  >
                    <img
                      src={room.image || hotel.images[0]}
                      alt={room.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md">
                      SAVE {savePercent}%
                    </div>
                    {room.offerTag && (
                      <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                        {room.offerTag}
                      </div>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 block mb-0.5">
                          {hotel.propertyType}
                        </span>
                        <h4 
                          onClick={() => handleSelectDeal(hotel.id, room.id)}
                          className="text-[11px] font-bold text-slate-400 truncate cursor-pointer hover:text-emerald-600 hover:underline"
                        >
                          {hotel.name}
                        </h4>
                        <h3 
                          onClick={() => handleSelectDeal(hotel.id, room.id)}
                          className="text-sm font-bold text-slate-800 hover:text-emerald-600 transition-colors truncate cursor-pointer hover:underline"
                        >
                          {room.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{hotel.address}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                        <span className="text-xs font-semibold text-slate-700">{hotel.rating}</span>
                        <span className="text-[10px] text-slate-400">({hotel.reviewCount} reviews)</span>
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] text-slate-400 line-through">
                          ৳{formatPrice(room.price)}
                        </span>
                        <span className="text-base font-black text-red-500 font-mono">
                          ৳{formatPrice(room.discountPrice!)} <span className="text-[9px] font-normal text-slate-400 font-sans">/ night</span>
                        </span>
                      </div>

                      <button
                        id={`btn-home-deal-${hotel.id}-${room.id}`}
                        onClick={() => handleSelectDeal(hotel.id, room.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white font-bold text-[11px] py-2 px-3 transition-all cursor-pointer"
                      >
                        <span>Book Deal</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center md:hidden">
            <button
              onClick={() => handleNavigate('deals')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-bold text-xs py-3 px-6 w-full transition-all shadow-xs cursor-pointer"
            >
              <span>View All Offers ({promotionalDeals.length})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Featured Tour Packages section */}
      {homepageTours.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold tracking-wider text-emerald-600 uppercase mb-3">
                <Compass className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
                <span>Curated Guided Adventures</span>
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
                Top Tour Operators & Itineraries
              </h2>
              <p className="mt-2 text-sm text-slate-500 max-w-xl">
                Discover verified premium tours led by certified native guides. Book directly to support local eco-agencies!
              </p>
            </div>

            <button
              onClick={() => handleNavigate('tours')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-5 transition-all shadow-md shrink-0 self-center md:self-end cursor-pointer"
            >
              <span>Find All Tours ({activeTours.length})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homepageTours.map(({ operator, pkg }) => (
              <div
                key={pkg.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all"
              >
                {/* Image & Duration badge */}
                <div 
                  onClick={() => {
                    setSelectedTourOperatorId(operator.id);
                    setActivePage('tours');
                  }}
                  className="h-48 overflow-hidden relative cursor-pointer"
                >
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                    {pkg.duration}
                  </div>
                  <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                    {pkg.maxGroupSize} Max Group Size
                  </div>
                </div>

                {/* Body Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div>
                      <span
                        onClick={() => {
                          setSelectedTourOperatorId(operator.id);
                          setActivePage('tours');
                        }}
                        className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 block mb-0.5 hover:underline cursor-pointer"
                      >
                        {operator.companyName}
                      </span>
                      <h3 
                        onClick={() => {
                          setSelectedTourOperatorId(operator.id);
                          setActivePage('tours');
                        }}
                        className="text-sm font-bold text-slate-800 hover:text-emerald-600 transition-colors truncate cursor-pointer hover:underline"
                      >
                        {pkg.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="truncate">Starts from: {pkg.startLocation}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                      <span className="text-xs font-semibold text-slate-700">{operator.rating}</span>
                      <span className="text-[10px] text-slate-400">({operator.reviewCount} operator reviews)</span>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase">Direct Package Price</span>
                      <span className="text-base font-black text-slate-800 font-mono">
                        ৳{formatPrice(pkg.price)} <span className="text-[9px] font-normal text-slate-400 font-sans">/ person</span>
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedTourOperatorId(operator.id);
                        setActivePage('tours');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white font-bold text-[11px] py-2 px-3 transition-all cursor-pointer"
                    >
                      <span>View Details & Book</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <button
              onClick={() => handleNavigate('tours')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-bold text-xs py-3 px-6 w-full transition-all shadow-xs cursor-pointer"
            >
              <span>View All Guided Tours ({activeTours.length})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Premium Blog & Articles Section */}
      <BlogSection onNavigate={handleNavigate} />

      {/* Value Proposition Grid (Compact & Sleek) */}
      <section className="bg-slate-900 py-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-slate-800 to-transparent opacity-40" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-400 border border-emerald-500/20 mb-1.5">
              <Sparkles className="h-3 w-3" />
              <span>বিশ্বাসযোগ্য ও নিরাপদ</span>
            </span>
            <h2 className="text-xl font-extrabold sm:text-2xl text-white">Why Book with Travila?</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white/5 p-4 border border-white/10 hover:border-emerald-500/50 transition-all flex items-start gap-3.5">
              <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold mb-1 text-white">রিয়েল-টাইম রুম ও ডিল</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  সকল অনুমোদিত প্রপার্টির রুম এবং ডিসকাউন্ট ইনস্ট্যান্ট সিঙ্ক হয়, কোনো ডাবল-বুকিংয়ের ঝুঁকি নেই।
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white/5 p-4 border border-white/10 hover:border-emerald-500/50 transition-all flex items-start gap-3.5">
              <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold mb-1 text-white">১০০% ম্যানুয়াল ভেরিফিকেশন</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  প্রতিটি রিসোর্ট ও হোটেল লাইসেন্স, লোকেশন এবং রিয়েল ছবি যাচাই করার পরই প্ল্যাটফর্মে যুক্ত করা হয়।
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white/5 p-4 border border-white/10 hover:border-emerald-500/50 transition-all flex items-start gap-3.5">
              <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <Building2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold mb-1 text-white">সরাসরি বুকিং ও ডিসকাউন্ট</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  মাঝখানে কোনো দালাল বা কমিশন ছাড়া সরাসরি হোটেল ও ট্যুর অপারেটরের সাথে সেরা দামে বুক করুন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Call to Action (Stunning & Engaging) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-teal-950 to-emerald-950 p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-emerald-500/20">
          <div className="absolute right-0 top-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="absolute left-0 bottom-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-400 border border-emerald-500/30">
                <Sparkles className="h-3.5 w-3.5" />
                <span>পার্টনার হোন</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                আপনার হোটেল, রিসোর্ট বা ট্যুর ব্যবসা বাড়িয়ে নিন ট্রাভিলার সাথে
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-xl">
                হাজার হাজার ভ্রমণপিপাসু পর্যটকের কাছে আপনার প্রপার্টি পৌঁছে দিন। আমাদের ডেডিকেটেড ড্যাশবোর্ডের মাধ্যমে রুম ম্যানেজমেন্ট, ইনস্ট্যান্ট বুকিং এবং পেমেন্ট রিসিভ করুন সম্পূর্ণ ঝামেলামুক্তভাবে।
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>০% লুকানো কমিশন চার্জ</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>রিয়েল-টাইম গেস্ট ড্যাশবোর্ড</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>ইনস্ট্যান্ট প্রপার্টি ভেরিফিকেশন</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>২৪/৭ পার্টনার সাপোর্ট টিম</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-2.5 justify-center">
              <button
                id="btn-register-partner"
                onClick={() => handleNavigate('register')}
                className="w-full inline-flex items-center justify-between rounded-xl bg-emerald-600 hover:bg-emerald-500 p-3.5 text-xs sm:text-sm font-extrabold text-white transition-all shadow-md cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-emerald-200 font-semibold uppercase tracking-wider">হোটেল বা রিসোর্ট মালিক?</div>
                    <div className="text-xs sm:text-sm font-bold">লিস্ট হোটেল / রিসোর্ট</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-emerald-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="btn-register-tour-partner"
                onClick={() => handleNavigate('register-tour')}
                className="w-full inline-flex items-center justify-between rounded-xl bg-slate-800 hover:bg-slate-700 p-3.5 text-xs sm:text-sm font-extrabold text-white transition-all shadow-md border border-slate-700/80 cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-teal-500/20 flex items-center justify-center">
                    <Compass className="h-4 w-4 text-teal-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-teal-300 font-semibold uppercase tracking-wider">ট্যুর অর্গানাইজার?</div>
                    <div className="text-xs sm:text-sm font-bold">ট্যুর লাইসেন্স রেজিস্ট্রেশন</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
