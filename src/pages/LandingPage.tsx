import React from 'react';
import { Flame, Compass, ArrowRight, Star, MapPin, ShieldCheck, Zap, Sparkles, Building2, CheckCircle2, ChevronDown, Phone, Mail, Facebook, ExternalLink } from 'lucide-react';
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

  const [hotelCarouselIndex, setHotelCarouselIndex] = React.useState(0);
  const [operatorCarouselIndex, setOperatorCarouselIndex] = React.useState(0);
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);

  const topHotels = [...hotels.filter(h => h.isApproved)].sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount));
  const topOperators = [...tourOperators.filter(o => o.isApproved)].sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount));

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (topHotels.length > 0) {
        setHotelCarouselIndex((prev) => (prev + 1) % topHotels.length);
      }
      if (topOperators.length > 0) {
        setOperatorCarouselIndex((prev) => (prev + 1) % topOperators.length);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [topHotels.length, topOperators.length]);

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

      {/* Top Ranked Partners Showcase Carousel Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-600 border border-amber-500/20 mb-2">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span>শীর্ষ র‍্যাংকড পার্টনারস</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            বুকিং, রিভিউ ও রেটিংসের ভিত্তিতে সেরা হোটেল ও ট্যুর অপারেটর
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
            ভিজিটরদের সর্বোচ্চ সন্তুষ্টি, রিয়েল বুকিং সংখ্যা এবং ৫-স্টার রিভিউ রেটিংসের ওপর ভিত্তি করে নির্বাচিত ট্রাভিলার শীর্ষস্থানীয় পার্টনারগণ।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side: Top Hotels Carousel */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
            
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">সেরা হোটেল ও রিসোর্টসমূহ</h3>
                    <p className="text-[11px] text-slate-500">সর্বোচ্চ বুকিং ও ভেরিফাইড রিভিউপ্রাপ্ত</p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setHotelCarouselIndex((prev) => (prev === 0 ? Math.max(0, topHotels.length - 1) : prev - 1))}
                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="Previous Hotel"
                  >
                    ‹
                  </button>
                  <span className="text-xs font-bold text-slate-500 px-1">
                    {hotelCarouselIndex + 1}/{Math.max(1, topHotels.length)}
                  </span>
                  <button
                    onClick={() => setHotelCarouselIndex((prev) => (prev >= topHotels.length - 1 ? 0 : prev + 1))}
                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="Next Hotel"
                  >
                    ›
                  </button>
                </div>
              </div>

              {topHotels.length > 0 ? (() => {
                const hotel = topHotels[hotelCarouselIndex % topHotels.length];
                return (
                  <div className="space-y-4">
                    <div 
                      onClick={() => setSelectedHotelId(hotel.id)}
                      className="relative h-56 rounded-2xl overflow-hidden group shadow-inner cursor-pointer"
                    >
                      <img 
                        src={hotel.images[0]} 
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      
                      <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Star className="h-3 w-3 fill-white" />
                        <span>Rank #{hotelCarouselIndex + 1} Best Rated</span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                          {hotel.propertyType}
                        </span>
                        <h4 className="text-lg font-black mt-1 leading-snug drop-shadow hover:underline">{hotel.name}</h4>
                        <p className="text-xs text-slate-200 flex items-center gap-1 mt-0.5 truncate">
                          <MapPin className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span>{hotel.address}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-amber-500 font-extrabold text-xs">
                          <Star className="h-4 w-4 fill-amber-500" />
                          <span>{hotel.rating.toFixed(1)}</span>
                          <span className="text-slate-400 font-normal">({hotel.reviewCount} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">প্রতি রাত শুরু</span>
                        <span className="text-sm font-black text-slate-900 font-mono">৳{hotel.pricePerNight.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })() : (
                <p className="text-xs text-slate-400 text-center py-10">কোনো হোটেল পাওয়া যায়নি।</p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">অনুমোদিত ও ভেরিফাইড প্রপার্টি</span>
              {topHotels.length > 0 && (
                <button
                  onClick={() => setSelectedHotelId(topHotels[hotelCarouselIndex % topHotels.length].id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                >
                  <span>হোটেল ডিটেইলস দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Side: Top Tour Operators Carousel */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">সেরা ট্যুর অপারেটর কোম্পানি</h3>
                    <p className="text-[11px] text-slate-500">সেরা গাইড ও এক্সপেডিশন সার্ভিস</p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setOperatorCarouselIndex((prev) => (prev === 0 ? Math.max(0, topOperators.length - 1) : prev - 1))}
                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="Previous Operator"
                  >
                    ‹
                  </button>
                  <span className="text-xs font-bold text-slate-500 px-1">
                    {operatorCarouselIndex + 1}/{Math.max(1, topOperators.length)}
                  </span>
                  <button
                    onClick={() => setOperatorCarouselIndex((prev) => (prev >= topOperators.length - 1 ? 0 : prev + 1))}
                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="Next Operator"
                  >
                    ›
                  </button>
                </div>
              </div>

              {topOperators.length > 0 ? (() => {
                const op = topOperators[operatorCarouselIndex % topOperators.length];
                return (
                  <div className="space-y-4">
                    <div 
                      onClick={() => {
                        setSelectedTourOperatorId(op.id);
                        setActivePage('tours');
                      }}
                      className="relative h-56 rounded-2xl overflow-hidden group shadow-inner cursor-pointer"
                    >
                      <img 
                        src={op.logo} 
                        alt={op.companyName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      
                      <div className="absolute top-3 left-3 bg-teal-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Star className="h-3 w-3 fill-white" />
                        <span>Rank #{operatorCarouselIndex + 1} Top Agency</span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                          {op.tagline || 'Licensed Tour Operator'}
                        </span>
                        <h4 className="text-lg font-black mt-1 leading-snug drop-shadow hover:underline">{op.companyName}</h4>
                        <p className="text-xs text-slate-200 flex items-center gap-1 mt-0.5 truncate">
                          <MapPin className="h-3 w-3 text-teal-400 shrink-0" />
                          <span>{op.address}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-amber-500 font-extrabold text-xs">
                          <Star className="h-4 w-4 fill-amber-500" />
                          <span>{op.rating.toFixed(1)}</span>
                          <span className="text-slate-400 font-normal">({op.reviewCount} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">প্যাকেজ সংখ্যা</span>
                        <span className="text-sm font-black text-slate-900 font-mono">{op.packages?.length || 0} টি ট্যুর</span>
                      </div>
                    </div>
                  </div>
                );
              })() : (
                <p className="text-xs text-slate-400 text-center py-10">কোনো ট্যুর অপারেটর পাওয়া যায়নি।</p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">ভেরিফাইড ট্যুর পার্টনার লাইসেন্স</span>
              {topOperators.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedTourOperatorId(topOperators[operatorCarouselIndex % topOperators.length].id);
                    setActivePage('tours');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 cursor-pointer"
                >
                  <span>ট্যুর প্যাকেজ দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Blog & Articles Section */}
      <BlogSection onNavigate={handleNavigate} />

      {/* Partnership Call to Action (Simplified & English) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-teal-950 to-emerald-950 p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-emerald-500/20">
          <div className="absolute right-0 top-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="absolute left-0 bottom-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-400 border border-emerald-500/30">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Partner With Us</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Grow Your Hotel, Resort or Tour Business with Travila
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-xl">
                Reach thousands of enthusiastic travelers, manage bookings seamlessly, and expand your hospitality brand with zero friction.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>0% Hidden Commission Fees</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Real-time Guest Dashboard</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Instant Property Verification</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>24/7 Dedicated Partner Support</span>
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
                    <div className="text-[10px] text-emerald-200 font-semibold uppercase tracking-wider">Hotel or Resort Owner?</div>
                    <div className="text-xs sm:text-sm font-bold">List Hotel / Resort</div>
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
                    <div className="text-[10px] text-teal-300 font-semibold uppercase tracking-wider">Tour Organizer?</div>
                    <div className="text-xs sm:text-sm font-bold">Register Tour Agency</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Unique & Stylish Support & Community Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden border border-slate-800">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Header Column */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold">Before you go...</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                Connect with our Community!
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                Have questions or want to stay updated with exclusive travel deals and tips? Reach out to us across any of our channels below.
              </p>
            </div>

            {/* Right Grid Column (Multiple channels) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/travillapp"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <Facebook className="h-5 w-5 fill-current" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">Facebook</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    Join our active community page for daily travel updates & reviews.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Visit Page</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </a>

              {/* Hotline */}
              <a
                href="tel:+8801685720308"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">Hotline</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    +880 1685-720308. 24/7 instant call & support line.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Call Now</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@travilla.app"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">E-mail</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    info@travilla.app. Send your detailed inquiries.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Write Us</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </a>

              {/* WhatsApp Support */}
              <a
                href="https://wa.me/8801685720308"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.198-.198.347-.764.966-.937 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">WhatsApp</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    Instant chat support with our travel experts on WhatsApp.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Chat Now</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-pink-600/20 text-pink-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">Instagram</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    Stunning photo reels of Bangladesh resorts & tour spots.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Follow Us</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">YouTube</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                    Watch cinematic hotel walkthroughs & tour vlogs.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Watch Videos</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
