import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users, ArrowRight, Star, TrendingUp, Sparkles, Building, Car, Compass } from 'lucide-react';

interface HeroProps {
  onSearch: (searchParams: { destination: string; checkIn: string; checkOut: string; guests: number }) => void;
  onTourSearch?: (term: string) => void;
  activeCount: number;
  onNavigate?: (page: string) => void;
}

export default function Hero({ onSearch, onTourSearch, activeCount, onNavigate }: HeroProps) {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [activeTab, setActiveTab] = useState<'hotel' | 'car' | 'tour'>('hotel');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'tour') {
      if (onTourSearch) {
        onTourSearch(destination);
      } else {
        onNavigate?.('tours');
      }
    } else {
      onSearch({ destination, checkIn, checkOut, guests });
    }
  };

  const setQuickDestination = (dest: string) => {
    setDestination(dest);
  };

  const handleTourTabClick = () => {
    setActiveTab('tour');
  };

  return (
    <div className="relative min-h-[72vh] flex items-center justify-center overflow-hidden py-10 md:py-14 px-4 sm:px-6 md:px-12 text-center">
      {/* Background Media with high-visibility, crystal-clear Unsplash premium tropical resort pool photo */}
      <div className="absolute inset-0 -z-10 bg-slate-950">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=95"
          alt="Premium Luxury Tropical Resort Pool View"
          className="h-full w-full object-cover object-center opacity-90 transition-all duration-700"
        />
        {/* Premium, ultra-clear gradient overlay */}
        <div className="absolute inset-0 bg-slate-950/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/50" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/30 to-transparent" />
      </div>

      {/* Hero Centered Content */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center justify-center space-y-5">
        {/* Trust Batch */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/55 px-3.5 py-1 backdrop-blur-md shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-[11px] font-semibold tracking-wide text-white">
            Bangladesh's Premium Booking Platform
          </span>
          <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold text-white uppercase animate-pulse">
            New
          </span>
        </motion.div>

        {/* Main Headings */}
        <div className="space-y-2.5 max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            Your Next Unforgettable Journey <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-300 via-white to-teal-200 bg-clip-text text-transparent">
              Starts with Travila!
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          >
            From luxury resorts to tranquil eco-lodges — discover outstanding spaces at your fingertips. Book instantly and securely with verified properties.
          </motion.p>
        </div>

        {/* Search Engine Card & Tabs - centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-4xl mx-auto mt-2"
        >
          {/* Navigation/Service Tabs matching the exact reference layout - translucent */}
          <div className="flex items-center justify-center md:justify-start gap-1.5 pl-1">
            <button
              type="button"
              onClick={() => setActiveTab('hotel')}
              className={`flex items-center gap-2 rounded-t-2xl px-5 py-3 text-xs font-bold transition-all cursor-pointer backdrop-blur-md border border-white/10 ${
                activeTab === 'hotel'
                  ? 'bg-white/90 text-slate-800 shadow-lg font-extrabold border-b-0'
                  : 'bg-slate-950/45 hover:bg-slate-950/60 text-slate-200 hover:text-white border-b-0'
              }`}
            >
              <Building className="h-4 w-4 text-emerald-400" />
              <span>Hotel & Resort</span>
            </button>

            <button
              type="button"
              onClick={handleTourTabClick}
              className={`flex items-center gap-2 rounded-t-2xl px-5 py-3 text-xs font-bold transition-all cursor-pointer backdrop-blur-md border border-white/10 ${
                activeTab === 'tour'
                  ? 'bg-white/90 text-slate-800 shadow-lg font-extrabold border-b-0'
                  : 'bg-slate-950/45 hover:bg-slate-950/60 text-slate-200 hover:text-white border-b-0'
              }`}
            >
              <Compass className="h-4 w-4 text-amber-400" />
              <span>Tour & Guide</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('car')}
              className={`flex items-center gap-2 rounded-t-2xl px-5 py-3 text-xs font-bold transition-all cursor-pointer backdrop-blur-md border border-white/10 ${
                activeTab === 'car'
                  ? 'bg-white/90 text-slate-800 shadow-lg font-extrabold border-b-0'
                  : 'bg-slate-950/45 hover:bg-slate-950/60 text-slate-200 hover:text-white border-b-0'
              }`}
            >
              <Car className="h-4 w-4 text-teal-400" />
              <span>Car & Boat</span>
            </button>
          </div>

          {/* Unified Translucent Glassmorphic Search Card Container */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl md:rounded-tl-none p-5 md:p-6 shadow-2xl border border-white/40 text-left">
            {activeTab === 'car' ? (
              <div className="py-8 px-4 text-center">
                <p className="text-sm font-bold text-slate-800 flex items-center justify-center gap-2">
                  <Car className="h-5 w-5 text-teal-500 animate-bounce" />
                  Premium Car & Boat Rental Integration is coming soon!
                </p>
                <p className="text-xs text-slate-500 mt-1">Direct bookings for luxury SUVs, speedboats, private sedans, and leisure boats across Bangladesh.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row md:items-stretch gap-3">
                {/* Destination Input Section */}
                <div className="flex-1 min-w-[200px] border border-slate-200/80 rounded-2xl px-4 py-2.5 flex flex-col justify-center bg-white/95 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-200">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-0.5">
                    {activeTab === 'tour' ? 'Search attraction and local tours' : 'Where do you want to go?'}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <MapPin className="h-4 w-4 text-emerald-500 shrink-0" />
                    <input
                      id="search-dest"
                      type="text"
                      placeholder={activeTab === 'tour' ? "e.g., Sundarbans, Sylhet, Sajek..." : "e.g., Sylhet, Cox's Bazar..."}
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 py-0.5"
                      required
                    />
                  </div>
                </div>

                {activeTab === 'hotel' && (
                  <>
                    {/* Booking Dates Split Section - responsive twin columns on mobile, fits beautifully on desktop */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full md:w-auto md:flex md:flex-1 md:gap-3">
                      {/* Check-In Block */}
                      <div className="border border-slate-200/80 rounded-2xl px-2.5 sm:px-4 py-2.5 flex flex-col justify-center bg-white/95 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-200 overflow-hidden">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-0.5 truncate">Check-In</span>
                        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 overflow-hidden">
                          <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500 shrink-0" />
                          <input
                            id="search-check-in"
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="bg-transparent text-[11px] sm:text-xs font-bold text-slate-700 focus:outline-none w-full min-w-0 cursor-pointer py-0.5"
                            required
                          />
                        </div>
                      </div>

                      {/* Check-Out Block */}
                      <div className="border border-slate-200/80 rounded-2xl px-2.5 sm:px-4 py-2.5 flex flex-col justify-center bg-white/95 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-200 overflow-hidden">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-0.5 truncate">Check-Out</span>
                        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 overflow-hidden">
                          <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500 shrink-0" />
                          <input
                            id="search-check-out"
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="bg-transparent text-[11px] sm:text-xs font-bold text-slate-700 focus:outline-none w-full min-w-0 cursor-pointer py-0.5"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Guests Selection Section */}
                    <div className="w-full md:w-auto md:flex-1 min-w-[150px] border border-slate-200/80 rounded-2xl px-4 py-2.5 flex flex-col justify-center bg-white/95 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-200">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-0.5">Rooms & Guests</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Users className="h-4 w-4 text-emerald-500 shrink-0" />
                        <select
                          id="search-guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer py-0.5"
                        >
                          <option value={1}>1 Guest (Adult)</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4+ Guests</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {/* Search Button matching reference image perfectly */}
                <button
                  id="hero-search-btn"
                  type="submit"
                  className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-8 py-4 flex items-center justify-center gap-2 font-bold text-sm transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-blue-500/20 shrink-0 cursor-pointer"
                >
                  <Search className="h-4 w-4 text-white" />
                  <span>Search</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Quick Suggestion Tags - centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 w-full"
        >
          <span className="text-sm font-bold text-slate-100 flex items-center gap-1 drop-shadow-sm">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400 animate-bounce" />
            Popular:
          </span>
          {['Sylhet', "Cox's Bazar", 'Sajek', 'Sunamganj'].map((dest) => (
            <button
              key={dest}
              onClick={() => setQuickDestination(dest)}
              className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:bg-emerald-600/50 hover:text-emerald-100 border border-white/20 hover:border-emerald-400 shadow-md cursor-pointer"
            >
              #{dest}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
