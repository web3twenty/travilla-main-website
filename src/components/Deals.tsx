import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Tag, MapPin, Star, Flame, Sparkles, ArrowRight, ArrowLeft, Search, X } from 'lucide-react';
import { Hotel, Room } from '../types';

interface DealsProps {
  hotels: Hotel[];
  onSelectDeal: (hotelId: string, roomId: string) => void;
  onNavigate: (page: string) => void;
}

export default function Deals({ hotels, onSelectDeal, onNavigate }: DealsProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Collect all rooms across all approved hotels that have a discountPrice defined
  const dealsList: { hotel: Hotel; room: Room }[] = [];

  hotels.forEach((hotel) => {
    if (hotel.isApproved && hotel.rooms) {
      hotel.rooms.forEach((room) => {
        if (room.discountPrice && room.discountPrice < room.price) {
          dealsList.push({ hotel, room });
        }
      });
    }
  });

  // Filter deals based on user search term
  const filteredDeals = dealsList.filter(({ hotel, room }) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    const matchHotelName = hotel.name.toLowerCase().includes(q);
    const matchAddress = hotel.address.toLowerCase().includes(q);
    const matchRoomName = room.name.toLowerCase().includes(q);
    const matchPropertyType = hotel.propertyType.toLowerCase().includes(q);
    const matchOfferTag = room.offerTag ? room.offerTag.toLowerCase().includes(q) : false;
    
    return matchHotelName || matchAddress || matchRoomName || matchPropertyType || matchOfferTag;
  });

  const calculateDiscountPercent = (original: number, discounted: number) => {
    return Math.round(((original - discounted) / original) * 100);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-amber-600 via-rose-600 to-slate-900 p-8 md:p-12 text-white shadow-xl">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/15 blur-2xl" />
        <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-rose-500/15 blur-2xl" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-1 text-xs font-black tracking-wider text-amber-300 uppercase">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>Limited Time Offers</span>
          </span>
          <h1 className="text-3xl font-black md:text-5xl tracking-tight leading-none">
            Exclusive Deals & Special Discounts
          </h1>
          <p className="text-sm md:text-base text-rose-100 leading-relaxed">
            Discover verified hotels and resorts offering premium suites and eco-lodges with massive direct savings. Book today and get free cancellation on most packages.
          </p>
        </div>
      </div>

      {/* Grid List */}
      {dealsList.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400 space-y-4">
          <Sparkles className="mx-auto h-12 w-12 text-slate-200 animate-bounce" />
          <p className="text-base font-semibold text-slate-600">No active promotional deals right now!</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Our partner hotels update their room rates and package prices frequently. Check back later or check our full listings below.
          </p>
          <button
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors mt-2"
          >
            <span>Explore All Hotels</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span>Available Promotional Packages ({filteredDeals.length})</span>
            </h2>

            {/* Deals Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search deals by hotel, location or room type..."
                className="w-full pl-9 pr-8 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-all shadow-xs"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {filteredDeals.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400 space-y-4">
              <Sparkles className="mx-auto h-12 w-12 text-slate-200" />
              <p className="text-base font-semibold text-slate-600">No matching special offers found!</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No deals match your search criteria "{searchTerm}". Try clearing the search or searching for something else.
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 cursor-pointer shadow-xs"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDeals.map(({ hotel, room }, index) => {
                const savePercent = calculateDiscountPercent(room.price, room.discountPrice!);

                return (
                  <motion.div
                    key={`${hotel.id}-${room.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Image & Discount Badge */}
                    <div 
                      onClick={() => onSelectDeal(hotel.id, room.id)}
                      className="h-48 overflow-hidden relative bg-slate-900 cursor-pointer"
                    >
                      <img
                        src={room.image || hotel.images[0]}
                        alt={room.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                      <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                        ডিসকাউন্ট {savePercent}%
                      </div>
                      {room.offerTag && (
                        <div className="absolute top-3 right-3 bg-slate-900/90 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border border-slate-700/50">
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
                            onClick={() => onSelectDeal(hotel.id, room.id)}
                            className="text-[11px] font-bold text-slate-400 line-clamp-1 cursor-pointer hover:text-emerald-600 hover:underline"
                          >
                            {hotel.name}
                          </h4>
                          <h3 
                            onClick={() => onSelectDeal(hotel.id, room.id)}
                            className="text-base font-extrabold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-1 cursor-pointer hover:underline"
                          >
                            {room.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                          <span className="line-clamp-1">{hotel.address}</span>
                        </div>
                      </div>

                      {/* Price & Action */}
                      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="block text-[10px] text-slate-400 line-through">
                            ৳{formatPrice(room.price)}
                          </span>
                          <span className="text-base font-black text-red-500 font-mono">
                            ৳{formatPrice(room.discountPrice!)} <span className="text-[10px] font-normal text-slate-400 font-sans">/ রাত</span>
                          </span>
                        </div>

                        <button
                          id={`btn-book-deal-${hotel.id}-${room.id}`}
                          onClick={() => onSelectDeal(hotel.id, room.id)}
                          className="inline-flex items-center gap-1 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs py-2 px-3.5 transition-all shadow-xs cursor-pointer active:scale-95"
                        >
                          <span>অফার নিন</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
