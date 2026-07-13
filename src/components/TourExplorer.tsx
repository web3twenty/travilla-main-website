import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, MapPin, Users, Calendar, Clock, ArrowRight, Search, Info, CheckCircle2, Star, ShieldAlert, X, Eye, Phone, Mail, Award, Landmark } from 'lucide-react';
import { TourOperator, TourPackage, TourBooking, User } from '../types';

interface TourExplorerProps {
  operators: TourOperator[];
  currentUser: User | null;
  onOpenAuth: () => void;
  onAddTourBooking: (booking: TourBooking) => void;
  onSelectOperator: (id: string) => void;
  initialSearchTerm?: string;
}

export default function TourExplorer({
  operators,
  currentUser,
  onOpenAuth,
  onAddTourBooking,
  onSelectOperator,
  initialSearchTerm = ''
}: TourExplorerProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);

  React.useEffect(() => {
    if (initialSearchTerm !== undefined) {
      setSearchTerm(initialSearchTerm);
    }
  }, [initialSearchTerm]);
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number>(20000);
  const [selectedPackage, setSelectedPackage] = useState<{ operator: TourOperator; pkg: TourPackage } | null>(null);

  // Directory View Mode: 'packages' (All Packages) vs 'operators' (Approved Agencies)
  const [activeTab, setActiveTab] = useState<'packages' | 'operators'>('packages');

  // Booking states
  const [tourDate, setTourDate] = useState('');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || '');
  const [isBookedSuccess, setIsBookedSuccess] = useState(false);

  // Extract approved operators
  const approvedOperators = operators.filter((op) => op.isApproved);

  // Extract all approved packages
  const approvedPackages: { operator: TourOperator; pkg: TourPackage }[] = [];
  approvedOperators.forEach((operator) => {
    if (operator.packages) {
      operator.packages.forEach((pkg) => {
        approvedPackages.push({ operator, pkg });
      });
    }
  });

  // Filter packages based on search & widgets
  const filteredPackages = approvedPackages.filter(({ operator, pkg }) => {
    const matchesSearch =
      pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.startLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      operator.companyName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDuration =
      selectedDuration === 'All' ||
      (selectedDuration === '1 Day' && pkg.duration.includes('1 Day')) ||
      (selectedDuration === 'Multi-Day' && !pkg.duration.includes('1 Day'));

    const currentPrice = pkg.discountPrice || pkg.price;
    const matchesPrice = currentPrice <= maxPrice;

    return matchesSearch && matchesDuration && matchesPrice;
  });

  // Filter operators based on search
  const filteredOperators = approvedOperators.filter((op) => {
    return (
      op.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      op.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      op.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleOpenBooking = (operator: TourOperator, pkg: TourPackage) => {
    setSelectedPackage({ operator, pkg });
    setGuestCount(1);
    setIsBookedSuccess(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (!selectedPackage || !tourDate || !guestName || !guestEmail) {
      alert('Please fill in all booking fields!');
      return;
    }

    const { operator, pkg } = selectedPackage;
    const unitPrice = pkg.discountPrice || pkg.price;
    const totalPrice = unitPrice * guestCount;

    const newBooking: TourBooking = {
      id: 'TB-' + Math.floor(100000 + Math.random() * 900000),
      operatorId: operator.id,
      packageId: pkg.id,
      operatorName: operator.companyName,
      packageTitle: pkg.title,
      tourDate,
      guestName,
      guestEmail,
      guestCount,
      totalPrice,
      bookingDate: new Date().toLocaleDateString('en-US'),
      status: 'confirmed'
    };

    onAddTourBooking(newBooking);
    setIsBookedSuccess(true);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      
      {/* Search and Filters Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-emerald-700 via-teal-800 to-slate-900 p-8 md:p-12 text-white shadow-xl">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-2xl" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-black tracking-wider text-emerald-300 uppercase">
            <Compass className="h-3.5 w-3.5 text-emerald-400 animate-spin-slow" />
            <span>Guided Tours Directory / ট্যুর ডিরেক্টরি</span>
          </span>
          <h1 className="text-3xl font-black md:text-5xl tracking-tight leading-none">
            Find Guided Adventures
          </h1>
          <p className="text-sm md:text-base text-teal-100/90 leading-relaxed max-w-2xl">
            Book verified direct tours, hikes, island cruises, and wild safaris. Click on any operator to view their single profile, ratings, and custom itineraries.
          </p>

          {/* Interactive Search Bar inside Banner */}
          <div className="pt-4 flex flex-col md:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={activeTab === 'packages' ? "Search by destination, starting city, or tour operator..." : "Search tour operators by company name, location, tagline..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/20 backdrop-blur-md py-3 pr-4 pl-11 text-sm text-white placeholder-slate-400 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
            
            {activeTab === 'packages' && (
              <div className="flex gap-2">
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="rounded-xl bg-white/10 border border-white/20 backdrop-blur-md px-4 py-3 text-xs font-bold text-white focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                >
                  <option value="All" className="bg-slate-900 text-white">All Durations</option>
                  <option value="1 Day" className="bg-slate-900 text-white">Single Day Tours</option>
                  <option value="Multi-Day" className="bg-slate-900 text-white">Multi-day Safaris</option>
                </select>

                <div className="hidden sm:flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2">
                  <span className="text-[10px] font-bold text-slate-300">Max Budget:</span>
                  <input
                    type="range"
                    min="2000"
                    max="30000"
                    step="1000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <span className="text-xs font-mono font-bold text-emerald-300">৳{formatPrice(maxPrice)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Segmented Control Mode Switcher Tabs */}
      <div className="flex justify-center sm:justify-start">
        <div className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
          <button
            onClick={() => { setActiveTab('packages'); setSearchTerm(''); }}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'packages'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>All Packages ({filteredPackages.length}) / প্যাকেজসমূহ</span>
          </button>
          <button
            onClick={() => { setActiveTab('operators'); setSearchTerm(''); }}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'operators'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Landmark className="h-4 w-4 text-emerald-600" />
            <span>Tour Operators ({filteredOperators.length}) / কোম্পানি সমূহ</span>
          </button>
        </div>
      </div>

      {/* Tab Contents: Packages */}
      {activeTab === 'packages' && (
        <div className="space-y-6">
          {filteredPackages.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400 space-y-4">
              <Compass className="mx-auto h-12 w-12 text-slate-200 animate-bounce" />
              <p className="text-base font-semibold text-slate-600">No matching tour packages found!</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDuration('All');
                  setMaxPrice(20000);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors mt-2 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-emerald-600" />
                  <span>Available Guided Tour Packages ({filteredPackages.length})</span>
                </h2>
                <p className="text-xs text-slate-400 font-mono hidden sm:block">Filtered from {approvedPackages.length} listings</p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredPackages.map(({ operator, pkg }, index) => {
                  const currentPrice = pkg.discountPrice || pkg.price;
                  const hasDiscount = !!pkg.discountPrice && pkg.discountPrice < pkg.price;
                  const discountPercent = hasDiscount ? Math.round(((pkg.price - pkg.discountPrice!) / pkg.price) * 100) : 0;

                  return (
                    <motion.div
                      key={pkg.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all"
                    >
                      {/* Image Header */}
                      <div className="h-52 overflow-hidden relative">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-teal-600/90 text-white text-[10px] font-black px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{pkg.duration}</span>
                        </div>

                        {hasDiscount && (
                          <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md">
                            SAVE {discountPercent}%
                          </div>
                        )}
                      </div>

                      {/* Body Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            {/* Clickable Operator Info */}
                            <div
                              onClick={() => onSelectOperator(operator.id)}
                              className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-all"
                              title="Click to view Operator Profile & all Packages"
                            >
                              <img
                                src={operator.logo}
                                alt={operator.companyName}
                                className="h-4.5 w-4.5 rounded-full object-cover border border-slate-100 shadow-2xs"
                              />
                              <span className="text-[10px] font-bold text-slate-500 hover:text-emerald-600 hover:underline transition-colors truncate max-w-[120px]">
                                {operator.companyName}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              <span className="text-[10px] font-bold text-slate-700">{operator.rating}</span>
                            </div>
                          </div>

                          <h3 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                            {pkg.title}
                          </h3>

                          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                            {pkg.description}
                          </p>
                        </div>

                        {/* Metadata & Pricing */}
                        <div className="pt-3 border-t border-slate-50 space-y-3">
                          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              <span>Start: <span className="font-semibold text-slate-700">{pkg.startLocation}</span></span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              <span>Group size: <span className="font-semibold text-slate-700">Up to {pkg.maxGroupSize}</span></span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div>
                              {hasDiscount && (
                                <span className="block text-[10px] text-slate-400 line-through leading-none mb-0.5">
                                  ৳{formatPrice(pkg.price)}
                                </span>
                              )}
                              <span className="text-base font-black text-slate-950 font-mono leading-none">
                                ৳{formatPrice(currentPrice)} <span className="text-[9px] font-normal text-slate-400 font-sans">/ person</span>
                              </span>
                            </div>

                            <div className="flex gap-1">
                              {/* Direct Operator detail page trigger */}
                              <button
                                onClick={() => onSelectOperator(operator.id)}
                                className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 transition-all cursor-pointer"
                                title="View Operator Profile & all Packages"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              
                              <button
                                id={`btn-tour-book-${pkg.id}`}
                                onClick={() => handleOpenBooking(operator, pkg)}
                                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-[10px] py-2 px-3.5 transition-all cursor-pointer"
                              >
                                <span>Quick Book</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab Contents: Operators List Directory */}
      {activeTab === 'operators' && (
        <div className="space-y-6">
          {filteredOperators.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400 space-y-4">
              <Compass className="mx-auto h-12 w-12 text-slate-200 animate-bounce" />
              <p className="text-base font-semibold text-slate-600">No matching tour operators found!</p>
              <button
                onClick={() => setSearchTerm('')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors mt-2 cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                  <Landmark className="h-5 w-5 text-emerald-600" />
                  <span>Licensed Domestic Tour Operators ({filteredOperators.length})</span>
                </h2>
                <p className="text-xs text-slate-400 font-mono hidden sm:block">Verified through digital trade records</p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredOperators.map((op, idx) => (
                  <motion.div
                    key={op.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                  >
                    <div className="flex gap-4 items-center">
                      {/* Operator Logo */}
                      <div className="h-16 w-16 rounded-2xl overflow-hidden border border-slate-100 shadow-2xs bg-slate-50 flex items-center justify-center shrink-0">
                        <img
                          src={op.logo}
                          alt={op.companyName}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Brand Info */}
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
                          <span>{op.companyName}</span>
                          <span className="flex items-center text-[10px] font-bold text-amber-500 font-sans gap-0.5">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span>{op.rating}</span>
                          </span>
                        </h3>
                        <p className="text-xs text-emerald-600 font-medium italic">"{op.tagline}"</p>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1 pt-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span className="truncate max-w-[200px]">{op.address}</span>
                        </p>
                      </div>
                    </div>

                    {/* Meta stats & CTA */}
                    <div className="pt-4 sm:pt-0 sm:border-l border-slate-100 pl-0 sm:pl-6 flex flex-col justify-between items-start sm:items-end w-full sm:w-auto shrink-0 gap-3">
                      <div className="text-left sm:text-right">
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Active Packages</span>
                        <span className="text-sm font-black text-slate-800 font-mono">
                          {op.packages?.length || 0} active itineraries
                        </span>
                      </div>

                      <button
                        onClick={() => onSelectOperator(op.id)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-4 transition-all cursor-pointer shadow-xs"
                      >
                        <span>View Profile & Packages</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Package Detail & Booking Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="tour-details-modal">
            <div className="flex min-h-screen items-center justify-center p-4 text-center relative">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
                onClick={() => setSelectedPackage(null)}
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="relative w-full max-w-4xl transform overflow-hidden rounded-3xl bg-white text-left shadow-2xl transition-all my-8 flex flex-col md:flex-row border border-slate-100"
              >
                {/* Left Side: Media and Itinerary (Scrollable) */}
                <div className="w-full md:w-3/5 p-6 md:p-8 space-y-6 overflow-y-auto max-h-[85vh] border-b md:border-b-0 md:border-r border-slate-100">
                  {/* Top Close for Mobile */}
                  <div className="flex items-center justify-between md:hidden">
                    <span className="text-xs font-black text-emerald-600 uppercase">Tour Details</span>
                    <button
                      onClick={() => setSelectedPackage(null)}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Header */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-800 uppercase">
                        ✓ Verified itinerary
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{selectedPackage.pkg.duration}</span>
                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl leading-tight">
                      {selectedPackage.pkg.title}
                    </h2>

                    <div
                      onClick={() => {
                        setSelectedPackage(null);
                        onSelectOperator(selectedPackage.operator.id);
                      }}
                      className="flex items-center gap-2 pt-1 text-xs text-slate-500 cursor-pointer hover:opacity-80 transition-all"
                      title="Click to view company profile"
                    >
                      <img
                        src={selectedPackage.operator.logo}
                        alt={selectedPackage.operator.companyName}
                        className="h-5 w-5 rounded-full object-cover border border-slate-100"
                      />
                      <span className="font-bold text-slate-700 hover:text-emerald-600 hover:underline">{selectedPackage.operator.companyName}</span>
                      <span className="flex items-center gap-0.5 text-amber-500">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="font-bold">{selectedPackage.operator.rating}</span>
                      </span>
                    </div>
                  </div>

                  {/* Image banner */}
                  <div className="h-60 sm:h-72 rounded-2xl overflow-hidden shadow-xs">
                    <img
                      src={selectedPackage.pkg.image}
                      alt={selectedPackage.pkg.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Package Overview</h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {selectedPackage.pkg.description}
                    </p>
                  </div>

                  {/* Highlights/Activities badges */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Key Activities / Experience</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPackage.pkg.activities.map((activity, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold border border-slate-200/50">
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Itinerary Milestones Steps */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Tour Schedule & Itinerary</h3>
                    <div className="relative pl-6 border-l border-slate-200 space-y-5">
                      {selectedPackage.pkg.itinerary.map((stepText, idx) => (
                        <div key={idx} className="relative">
                          {/* Stepper Dot */}
                          <div className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] text-white font-black ring-4 ring-white">
                            {idx + 1}
                          </div>
                          <div className="space-y-1">
                            <span className="block text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Stop {idx + 1}</span>
                            <p className="text-xs font-bold text-slate-700 leading-relaxed">{stepText}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Booking Widget Box */}
                <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between max-h-[85vh] bg-slate-50/50">
                  {/* Close for Desktop */}
                  <div className="hidden md:flex justify-end">
                    <button
                      onClick={() => setSelectedPackage(null)}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {isBookedSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-4 text-center my-auto py-12"
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">Booking Requested!</h3>
                        <p className="text-xs leading-relaxed text-slate-500">
                          We sent your request to <span className="font-bold text-slate-800">{selectedPackage.operator.companyName}</span>. Go to **My Bookings** in the navbar to track direct payment confirmation!
                        </p>
                        <button
                          onClick={() => setSelectedPackage(null)}
                          className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 text-xs transition-all cursor-pointer mt-4"
                        >
                          Keep Exploring
                        </button>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleConfirmBooking} className="space-y-4 my-auto">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase">DIRECT BOOKING REGISTRY</span>
                          <h3 className="text-lg font-bold text-slate-800">Secure Direct Seats</h3>
                          <p className="text-xs text-slate-500 mt-1">Direct rates locked. Paid on meetup/arrival.</p>
                        </div>

                        <div className="space-y-3 pt-2">
                          {/* Date selection */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">Trip Date *</label>
                            <input
                              type="date"
                              value={tourDate}
                              onChange={(e) => setTourDate(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs focus:border-emerald-500 focus:outline-none"
                              required
                            />
                          </div>

                          {/* Guests count */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">Guests count (Seats) *</label>
                            <input
                              type="number"
                              min="1"
                              max={selectedPackage.pkg.maxGroupSize}
                              value={guestCount}
                              onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                              className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs focus:border-emerald-500 focus:outline-none font-mono"
                              required
                            />
                            <p className="text-[9px] text-slate-400 mt-1">Available group limits up to {selectedPackage.pkg.maxGroupSize} seats</p>
                          </div>

                          {/* Guest Name */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">Your Full Name *</label>
                            <input
                              type="text"
                              placeholder="e.g. Tanzir Rahman"
                              value={guestName}
                              onChange={(e) => setGuestName(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs focus:border-emerald-500 focus:outline-none"
                              required
                            />
                          </div>

                          {/* Guest Email */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">Email Address *</label>
                            <input
                              type="email"
                              placeholder="e.g. traveler@gmail.com"
                              value={guestEmail}
                              onChange={(e) => setGuestEmail(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs focus:border-emerald-500 focus:outline-none"
                              required
                            />
                          </div>
                        </div>

                        {/* Calculation Summary */}
                        <div className="border-t border-slate-200 pt-3 space-y-1.5">
                          <div className="flex justify-between text-xs text-slate-500">
                            <span>Package Rate:</span>
                            <span>৳{formatPrice(selectedPackage.pkg.discountPrice || selectedPackage.pkg.price)} × {guestCount}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-800">
                            <span>Grand Total:</span>
                            <span className="text-emerald-600 font-black">
                              ৳{formatPrice((selectedPackage.pkg.discountPrice || selectedPackage.pkg.price) * guestCount)}
                            </span>
                          </div>
                        </div>

                        {/* Booking Submit Button */}
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold py-3 text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-slate-950/10 cursor-pointer"
                        >
                          <Landmark className="h-4 w-4" />
                          <span>{currentUser ? 'Submit Booking Request' : 'Login to Continue'}</span>
                        </button>
                      </form>
                    )}
                  </AnimatePresence>

                  {/* Trust indicator */}
                  <div className="pt-4 border-t border-slate-200/60 flex items-center gap-2 text-[10px] text-slate-400">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>Cancel anytime directly with operator with zero service charges.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
