import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  CreditCard, 
  Receipt, 
  Printer, 
  Ban, 
  Compass, 
  Users, 
  Edit3, 
  Save, 
  CheckCircle2, 
  TrendingUp, 
  DollarSign,
  Briefcase,
  AlertCircle,
  Clock,
  X,
  FileText,
  Award,
  Gift,
  Star,
  Percent,
  Zap,
  Sparkles,
  Crown,
  Share2,
  Copy,
  Check,
  Filter,
  LayoutDashboard,
  Building2
} from 'lucide-react';
import { Booking, TourBooking, User as UserType } from '../types';
import ReviewSection from './ReviewSection';

interface UserProfileDashboardProps {
  currentUser: UserType | null;
  onUpdateProfile: (updatedUser: UserType) => void;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  tourBookings: TourBooking[];
  onCancelTourBooking: (bookingId: string) => void;
  initialTab?: TabType;
}

type TabType = 'profile' | 'bookings' | 'payments' | 'rewards' | 'referral';
type BookingSubTab = 'hotels' | 'tours';

export default function UserProfileDashboard({
  currentUser,
  onUpdateProfile,
  bookings,
  onCancelBooking,
  tourBookings = [],
  onCancelTourBooking,
  initialTab = 'bookings'
}: UserProfileDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [bookingSubTab, setBookingSubTab] = useState<BookingSubTab>('hotels');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  
  // Profile edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editGender, setEditGender] = useState('Male');
  
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<{
    id: string;
    type: 'hotel' | 'tour';
    title: string;
    subTitle: string;
    date: string;
    amount: number;
    method: string;
    txId: string;
    status: string;
  } | null>(null);

  // Referral System States
  const [referrals, setReferrals] = useState([
    { id: 'ref-1', name: 'Zahid Hasan', email: 'zahid.hasan@gmail.com', status: 'Completed', date: '2026-07-02', referrerBonus: 200, refereeBonus: 100 },
    { id: 'ref-2', name: 'Nusrat Jahan', email: 'nusrat.j@yahoo.com', status: 'Signed Up', date: '2026-07-08', referrerBonus: 0, refereeBonus: 0 },
    { id: 'ref-3', name: 'Rashedul Bari', email: 'rashed.bari@outlook.com', status: 'Pending', date: '2026-07-11', referrerBonus: 0, refereeBonus: 0 }
  ]);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteSuccess, setInviteSuccess] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  // Initialize form fields when currentUser loads
  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name || '');
      setEditEmail(currentUser.email || '');
      setEditPhone(currentUser.phone || '01712-345678');
      setEditAddress(currentUser.address || 'Dhaka, Bangladesh');
      setEditBio(currentUser.bio || 'Eco-travel enthusiast and adventure seeker.');
      setEditGender(currentUser.gender || 'Male');
    }
  }, [currentUser]);

  // Helpers to categorize booking status based on current date (2026-07-12) and confirmation status
  const getHotelBookingCategory = (booking: Booking): 'upcoming' | 'completed' | 'cancelled' => {
    if (booking.status === 'cancelled') return 'cancelled';
    
    try {
      const today = new Date('2026-07-12');
      today.setHours(0, 0, 0, 0);
      
      const checkInDate = new Date(booking.checkIn);
      checkInDate.setHours(0, 0, 0, 0);
      
      return checkInDate >= today ? 'upcoming' : 'completed';
    } catch (e) {
      return 'upcoming';
    }
  };

  const getTourBookingCategory = (tBooking: TourBooking): 'upcoming' | 'completed' | 'cancelled' => {
    if (tBooking.status === 'cancelled') return 'cancelled';
    
    try {
      const today = new Date('2026-07-12');
      today.setHours(0, 0, 0, 0);
      
      const tourDate = new Date(tBooking.tourDate);
      tourDate.setHours(0, 0, 0, 0);
      
      return tourDate >= today ? 'upcoming' : 'completed';
    } catch (e) {
      return 'upcoming';
    }
  };

  const getHotelBookingsCountByStatus = (status: 'all' | 'upcoming' | 'completed' | 'cancelled') => {
    if (status === 'all') return bookings.length;
    return bookings.filter(b => getHotelBookingCategory(b) === status).length;
  };

  const getTourBookingsCountByStatus = (status: 'all' | 'upcoming' | 'completed' | 'cancelled') => {
    if (status === 'all') return tourBookings.length;
    return tourBookings.filter(tb => getTourBookingCategory(tb) === status).length;
  };

  const filteredHotelBookings = bookings.filter(b => {
    if (statusFilter === 'all') return true;
    return getHotelBookingCategory(b) === statusFilter;
  });

  const filteredTourBookings = tourBookings.filter(tb => {
    if (statusFilter === 'all') return true;
    return getTourBookingCategory(tb) === statusFilter;
  });

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-amber-50 flex items-center justify-center border border-amber-100 mb-4 animate-bounce">
          <AlertCircle className="h-8 w-8 text-amber-500" />
        </div>
        <h2 className="text-xl font-black text-slate-800">Please Log In (Authentication Required)</h2>
        <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
          To view your profile, booking details, and payment transactions, please sign-in or register on Travila.
        </p>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserType = {
      ...currentUser,
      name: editName,
      email: editEmail,
      phone: editPhone,
      address: editAddress,
      bio: editBio,
      gender: editGender,
      memberSince: currentUser.memberSince || 'July 2026'
    };
    onUpdateProfile(updated);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  // Dynamic transactional ledger builder
  const paymentLedger = [
    ...bookings.map(b => ({
      id: b.id,
      type: 'hotel' as const,
      title: b.hotelName,
      subTitle: b.roomName,
      date: b.bookingDate,
      amount: b.totalPrice,
      method: b.totalPrice > 15000 ? 'SSLCommerz (Credit Card)' : 'bKash Wallet',
      txId: `TRX-${b.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: b.status === 'confirmed' ? 'Success' : 'Refunded'
    })),
    ...tourBookings.map(t => ({
      id: t.id,
      type: 'tour' as const,
      title: t.packageTitle,
      subTitle: `Organized by: ${t.operatorName}`,
      date: t.bookingDate,
      amount: t.totalPrice,
      method: t.totalPrice > 20000 ? 'Nagad Personal' : 'bKash Personal',
      txId: `TRX-${t.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: t.status === 'confirmed' ? 'Success' : 'Refunded'
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Aggregate stats
  const totalSpent = paymentLedger
    .filter(p => p.status === 'Success')
    .reduce((sum, curr) => sum + curr.amount, 0);

  const activeBookingsCount = bookings.filter(b => b.status === 'confirmed').length + 
                               tourBookings.filter(t => t.status === 'confirmed').length;

  // Travila Rewards Logic: 150 starter points + 1 point for every ৳100 spent + referral points
  const starterPoints = 150;
  const pointsFromBookings = Math.floor(totalSpent / 100);
  const pointsFromReferrals = referrals
    .filter(r => r.status === 'Completed')
    .reduce((sum, r) => sum + r.referrerBonus, 0);
  const totalPoints = starterPoints + pointsFromBookings + pointsFromReferrals;

  // Determine current tier
  let tierName = 'Bronze';
  let tierBangla = 'ব্রোঞ্জ';
  let discountPercentage = 2;
  let tierBadgeStyle = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  let nextTierName = 'Silver';
  let nextTierPoints = 200;
  let prevTierPoints = 0;
  let tierDescription = 'Starter rewards tier. Enjoy standard benefits and 2% discount savings on all premium stays.';

  if (totalPoints >= 1500) {
    tierName = 'Platinum';
    tierBangla = 'প্ল্যাটিনাম';
    discountPercentage = 15;
    tierBadgeStyle = 'bg-indigo-500/25 text-indigo-300 border-indigo-500/40';
    nextTierName = 'Max Level';
    nextTierPoints = 1500;
    prevTierPoints = 1500;
    tierDescription = 'Elite VIP tier. Enjoy 15% discount savings, free premium breakfast, late checkouts, and dedicated 24/7 concierge services.';
  } else if (totalPoints >= 600) {
    tierName = 'Gold';
    tierBangla = 'গোল্ড';
    discountPercentage = 10;
    tierBadgeStyle = 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    nextTierName = 'Platinum';
    nextTierPoints = 1500;
    prevTierPoints = 600;
    tierDescription = 'Premium traveler tier. Enjoy 10% discount savings, priority check-in, and complimentary room upgrades.';
  } else if (totalPoints >= 200) {
    tierName = 'Silver';
    tierBangla = 'সিলভার';
    discountPercentage = 5;
    tierBadgeStyle = 'bg-slate-400/20 text-slate-300 border-slate-400/30';
    nextTierName = 'Gold';
    nextTierPoints = 600;
    prevTierPoints = 200;
    tierDescription = 'Active traveler tier. Enjoy 5% discount savings and free late check-outs.';
  }

  // Progress Bar percentage calculation
  let progressPercent = 0;
  if (tierName === 'Platinum') {
    progressPercent = 100;
  } else {
    const segmentPoints = totalPoints - prevTierPoints;
    const segmentTotal = nextTierPoints - prevTierPoints;
    progressPercent = Math.min(100, Math.max(0, (segmentPoints / segmentTotal) * 100));
  }
  const pointsToNextTier = Math.max(0, nextTierPoints - totalPoints);

  // Discount savings potential on their profile
  const savingsAmount = Math.floor((totalSpent * discountPercentage) / 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-emerald-950 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden mb-10 border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-teal-500/10 rounded-full blur-2xl" />
        
        <div className="relative z-10 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg">
              <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-2xl md:text-3xl text-emerald-400">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl md:text-2xl font-black tracking-tight">{currentUser.name}</h1>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> VERIFIED USER
                </span>
                <span className={`border ${tierBadgeStyle} text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1`}>
                  <Crown className="h-3 w-3" /> {tierName} MEMBER
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-1">{currentUser.email}</p>
              <p className="text-[11px] text-teal-300 font-medium mt-1">Member Since: {currentUser.memberSince || 'July 2026'}</p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full xl:w-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
              <span className="block text-[10px] text-slate-400 uppercase font-black">Active Bookings</span>
              <span className="text-lg font-black text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
                <Briefcase className="h-4 w-4 shrink-0 text-emerald-500" />
                {activeBookingsCount}
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
              <span className="block text-[10px] text-slate-400 uppercase font-black">Total Transactions</span>
              <span className="text-lg font-black text-teal-300 font-mono mt-0.5 flex items-center gap-1">
                <DollarSign className="h-4 w-4 shrink-0 text-teal-400" />
                ৳{formatPrice(totalSpent)}
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
              <span className="block text-[10px] text-slate-400 uppercase font-black">Travila Points</span>
              <span className="text-lg font-black text-amber-400 font-mono mt-0.5 flex items-center gap-1">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
                {totalPoints} <span className="text-[10px] font-medium text-slate-400">PTS</span>
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
              <span className="block text-[10px] text-slate-400 uppercase font-black">Potential Savings</span>
              <span className="text-lg font-black text-rose-400 font-mono mt-0.5 flex items-center gap-1" title={`${discountPercentage}% average tier savings applied to transactions`}>
                <Percent className="h-4 w-4 shrink-0 text-rose-400" />
                ৳{formatPrice(savingsAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side Sidebar Navigation Panel */}
        <div className="lg:col-span-1 space-y-3">
          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-xs space-y-1">
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-2">
              Dashboard Menu
            </span>

            <button
              id="dashboard-tab-profile"
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <User className="h-4 w-4 shrink-0" />
              <span>My Profile</span>
            </button>

            <button
              id="dashboard-tab-rewards"
              onClick={() => setActiveTab('rewards')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'rewards'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Award className="h-4 w-4 shrink-0" />
              <span>Travila Rewards</span>
            </button>

            <button
              id="dashboard-tab-referral"
              onClick={() => setActiveTab('referral')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'referral'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users className="h-4 w-4 shrink-0" />
              <span>Refer & Earn</span>
            </button>

            <button
              id="dashboard-tab-bookings"
              onClick={() => setActiveTab('bookings')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'bookings'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>My Bookings</span>
            </button>

            <button
              id="dashboard-tab-payments"
              onClick={() => setActiveTab('payments')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'payments'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard className="h-4 w-4 shrink-0" />
              <span>Payments History</span>
            </button>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-100/60 rounded-2xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" /> Direct Verification

            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Every booking on Travila is completed directly with the hotel or operator. After confirmation, please present your printed copy at the check-in counter.
            </p>
          </div>
        </div>

        {/* Right Side Tab Panel Content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {/* TAB 1: PROFILE MANAGEMENT */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-lg font-black text-slate-800">My Profile Details</h2>
                    <p className="text-xs text-slate-400">Update or modify your personal traveler profile information.</p>
                  </div>
                  {!isEditing && (
                    <button
                      id="btn-edit-profile"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-black px-4 py-2 transition-all cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Edit Profile</span>
                    </button>
                  )}
                </div>

                {saveSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-emerald-800 text-xs font-bold flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 animate-bounce" />
                    <span>Profile successfully updated!</span>
                  </motion.div>
                )}

                {isEditing ? (
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Full Name</label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Email</label>
                        <input
                          type="type"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Phone Number</label>
                        <input
                          type="text"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          placeholder="e.g. 01712-345678"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Location / Address</label>
                        <input
                          type="text"
                          value={editAddress}
                          onChange={(e) => setEditAddress(e.target.value)}
                          placeholder="e.g. Dhaka, Bangladesh"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Gender</label>
                        <select
                          value={editGender}
                          onChange={(e) => setEditGender(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800 cursor-pointer"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Short Bio</label>
                      <textarea
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        rows={3}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        id="btn-save-profile"
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-5 py-2.5 transition-all cursor-pointer shadow-xs"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold px-4 py-2.5 transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-6">
                    {/* Visual Details Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <User className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Full Name</span>
                            <span className="text-xs font-bold text-slate-800">{currentUser.name || 'Not Added'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <Mail className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Email Address</span>
                            <span className="text-xs font-bold text-slate-800 font-mono">{currentUser.email || 'Not Added'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <Phone className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Phone Contact</span>
                            <span className="text-xs font-bold text-slate-800 font-mono">{editPhone || 'Not Added'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <MapPin className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Current Location</span>
                            <span className="text-xs font-bold text-slate-800">{editAddress || 'Not Added'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <Calendar className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Gender Identity</span>
                            <span className="text-xs font-bold text-slate-800">{editGender || 'Not Added'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                            <ShieldCheck className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">User Status</span>
                            <span className="text-xs font-bold text-emerald-600">Active Verified Traveler</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-50 pt-4">
                      <span className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">About Me</span>
                      <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                        "{editBio}"
                      </p>
                    </div>

                    {/* Travila Rewards Profile Overview Component */}
                    <div className="border-t border-slate-100 pt-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Travila Rewards Status</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">Your current membership tier and accumulated reward points.</p>
                        </div>
                        <span className={`border ${tierBadgeStyle} text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5`}>
                          <Crown className="h-3.5 w-3.5" /> {tierName} Member
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Current Points */}
                        <div className="bg-amber-50/40 border border-amber-100/60 rounded-2xl p-4 flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                            <Sparkles className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Total Points</span>
                            <span className="text-sm font-black text-slate-800 font-mono">{totalPoints} PTS</span>
                          </div>
                        </div>

                        {/* Potential Discount Savings */}
                        <div className="bg-rose-50/40 border border-rose-100/60 rounded-2xl p-4 flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-500">
                            <Percent className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Potential Savings</span>
                            <span className="text-sm font-black text-rose-600 font-mono">৳{formatPrice(savingsAmount)}</span>
                          </div>
                        </div>

                        {/* Current Discount Benefit */}
                        <div className="bg-emerald-50/40 border border-emerald-100/60 rounded-2xl p-4 flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <Gift className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-black uppercase text-slate-400">Tier Discount</span>
                            <span className="text-sm font-black text-emerald-700 font-mono">{discountPercentage}% Direct Off</span>
                          </div>
                        </div>
                      </div>

                      {/* Tier Progress Bar */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-bold">
                            Tier Progress: <span className="text-slate-800">{totalPoints} PTS</span>
                          </span>
                          {tierName === 'Platinum' ? (
                            <span className="text-emerald-600 font-black flex items-center gap-1">
                              <Crown className="h-3.5 w-3.5" /> Max Level Reached!
                            </span>
                          ) : (
                            <span className="text-slate-500 font-medium">
                              <strong className="text-slate-800">{pointsToNextTier} PTS</strong> to {nextTierName} ({nextTierPoints} PTS)
                            </span>
                          )}
                        </div>

                        {/* Progress Bar Track */}
                        <div className="w-full bg-slate-200 rounded-full h-3.5 overflow-hidden p-0.5 border border-slate-300/30">
                          <div 
                            className="bg-gradient-to-r from-amber-500 via-emerald-500 to-teal-500 h-2.5 rounded-full transition-all duration-500"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold pt-0.5">
                          <span>Bronze (0 PTS)</span>
                          <span>Silver (200 PTS)</span>
                          <span>Gold (600 PTS)</span>
                          <span>Platinum (1500 PTS)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 1.5: TRAVILA REWARDS DASHBOARD */}
            {activeTab === 'rewards' && (
              <motion.div
                key="rewards-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Hero Bento Rewards Card */}
                <div className="bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 border border-emerald-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-2xl" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 w-fit">
                          <Crown className="h-3.5 w-3.5 text-amber-400" /> Travila Elite Rewards
                        </span>
                        <h2 className="text-xl md:text-2xl font-black mt-2">Your Membership Tier & Rewards Portfolio</h2>
                        <p className="text-xs text-slate-300 mt-1">Earn reward points with every booking and unlock next-level privileges.</p>
                      </div>

                      <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center min-w-[150px]">
                        <span className="block text-[10px] text-emerald-300 uppercase font-black tracking-wider">Current Balance</span>
                        <span className="text-3xl font-black text-amber-300 font-mono block mt-1">{totalPoints}</span>
                        <span className="text-[10px] text-slate-300 font-bold uppercase mt-1 block">Accumulated Points</span>
                      </div>
                    </div>

                    {/* Tier Progress Bar */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 backdrop-blur-xs">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-300 font-bold flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-emerald-400" /> Current Rank: 
                          <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase ${tierBadgeStyle} text-[10px]`}>
                            {tierName}
                          </span>
                        </span>
                        {tierName === 'Platinum' ? (
                          <span className="text-amber-300 font-black flex items-center gap-1">
                            <Sparkles className="h-4 w-4 text-amber-300 animate-spin-slow" /> Elite Status Unlocked!
                          </span>
                        ) : (
                          <span className="text-slate-300 font-medium">
                            Need <strong className="text-white font-mono text-xs">{pointsToNextTier}</strong> points to reach <strong>{nextTierName}</strong>
                          </span>
                        )}
                      </div>

                      {/* Bar Track */}
                      <div className="w-full bg-slate-950/60 rounded-full h-4 overflow-hidden p-0.5 border border-white/10">
                        <div 
                          className="bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-400 h-3 rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(52,211,153,0.3)]"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                        <span className={totalPoints >= 0 ? 'text-amber-400' : ''}>Bronze (0)</span>
                        <span className={totalPoints >= 200 ? 'text-slate-300' : ''}>Silver (200)</span>
                        <span className={totalPoints >= 600 ? 'text-yellow-400' : ''}>Gold (600)</span>
                        <span className={totalPoints >= 1500 ? 'text-indigo-400' : ''}>Platinum (1500)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rewards Grid Block */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1: Benefits Overview */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <Gift className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">My Benefits & Perks</h4>
                        <p className="text-[10px] text-slate-400">Membership Perks & Benefits</p>
                      </div>
                    </div>

                    <ul className="space-y-3 text-xs text-slate-600 font-medium">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>{discountPercentage}% Direct Discount</strong> on future hotel stays and packages.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>1% to 2% cash-back value</strong> converted to shopping points.</span>
                      </li>
                      {totalPoints >= 200 ? (
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-emerald-700 font-bold"><strong>Complimentary late check-out</strong> unlocked! (Silver benefit)</span>
                        </li>
                      ) : (
                        <li className="flex items-start gap-2.5 text-slate-400">
                          <Clock className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                          <span>Silver Benefit: Late check-out (Unlock at 200 PTS)</span>
                        </li>
                      )}
                      {totalPoints >= 600 ? (
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-emerald-700 font-bold"><strong>Room Upgrade Voucher</strong> unlocked! (Gold benefit)</span>
                        </li>
                      ) : (
                        <li className="flex items-start gap-2.5 text-slate-400">
                          <Star className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                          <span>Gold Benefit: Free Room Upgrades (Unlock at 600 PTS)</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Card 2: Potential Lifetime Savings */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
                      <div className="h-10 w-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
                        <Percent className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">My Potential Savings</h4>
                        <p className="text-[10px] text-slate-400">Total savings and discounts breakdown</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-rose-50/50 border border-rose-100/50 rounded-2xl p-4 text-center">
                        <span className="text-[11px] text-slate-500 font-bold block">Estimated Savings Applied</span>
                        <span className="text-3xl font-black text-rose-600 font-mono mt-1 block">৳{formatPrice(savingsAmount)}</span>
                        <p className="text-[9px] text-slate-400 mt-2 leading-relaxed">
                          Savings calculated based on your current {discountPercentage}% tier discount level applied to confirmed bookings.
                        </p>
                      </div>

                      <div className="text-[11px] text-slate-500 leading-relaxed font-semibold italic bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                        "The more you travel with Travila, the more rewards points you collect!"
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Interactive Point Converter / Calculator */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-3">
                    <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
                      <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">Points Estimator</h4>
                        <p className="text-[10px] text-slate-400">Travel expense point estimator</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-600">
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Enter estimated costs of your next trip to preview the rewards you will earn:
                      </p>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold">৳</span>
                        <input
                          id="points-calculator-input"
                          type="number"
                          placeholder="e.g. 15,000"
                          defaultValue="10000"
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            const calcPoints = Math.floor(val / 100);
                            const element = document.getElementById('calc-output-points');
                            if (element) {
                              element.innerText = `${calcPoints} PTS`;
                            }
                          }}
                          className="w-full rounded-xl border border-slate-200 bg-white pl-7 pr-3 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors font-medium text-slate-800"
                        />
                      </div>
                      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5 flex justify-between items-center text-xs font-bold text-emerald-800">
                        <span>You Will Earn:</span>
                        <span id="calc-output-points" className="font-mono text-emerald-700">100 PTS</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Point Ledger Breakdown Section */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
                  <div>
                    <h3 className="text-base font-black text-slate-800">Rewards Ledger & Statements</h3>
                    <p className="text-xs text-slate-400">Detailed overview of your accumulated loyalty and reward points.</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                          <th className="py-3">Activity Description</th>
                          <th className="py-3">Date</th>
                          <th className="py-3 text-right">Amount Spent</th>
                          <th className="py-3 text-right">Points Earned</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-xs">
                        {/* Starter points */}
                        <tr className="hover:bg-slate-50/50">
                          <td className="py-3 font-bold text-slate-800 flex items-center gap-2">
                            <span className="h-5 w-5 rounded bg-amber-50 text-amber-600 flex items-center justify-center text-[10px] font-black">
                              ★
                            </span>
                            <span>Starter Registration Bonus (Welcome Bonus)</span>
                          </td>
                          <td className="py-3 text-slate-500">{currentUser.memberSince || 'July 2026'}</td>
                          <td className="py-3 text-right text-slate-400 font-mono">--</td>
                          <td className="py-3 text-right font-black text-emerald-600 font-mono">+150 PTS</td>
                        </tr>

                        {/* Completed Referral points */}
                        {referrals.filter(r => r.status === 'Completed').map((ref) => (
                          <tr key={`point-ledger-${ref.id}`} className="hover:bg-slate-50/50">
                            <td className="py-3 font-semibold text-slate-800 flex items-center gap-2">
                              <span className="h-5 w-5 rounded bg-purple-50 text-purple-600 flex items-center justify-center text-[10px] font-bold">
                                🤝
                              </span>
                              <span>Referral Completed: {ref.name} (Referral Bonus)</span>
                            </td>
                            <td className="py-3 text-slate-500">{ref.date}</td>
                            <td className="py-3 text-right text-slate-400 font-mono">--</td>
                            <td className="py-3 text-right font-black text-emerald-600 font-mono">
                              +{ref.referrerBonus} PTS
                            </td>
                          </tr>
                        ))}

                        {/* confirmed Bookings points */}
                        {paymentLedger.filter(p => p.status === 'Success').map((payment) => (
                          <tr key={`point-ledger-${payment.id}`} className="hover:bg-slate-50/50">
                            <td className="py-3 font-semibold text-slate-800 flex items-center gap-2">
                              <span className="h-5 w-5 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center text-[10px] font-bold">
                                ✓
                              </span>
                              <span>Booking Reward: {payment.title}</span>
                            </td>
                            <td className="py-3 text-slate-500">{payment.date}</td>
                            <td className="py-3 text-right font-bold text-slate-700 font-mono">৳{formatPrice(payment.amount)}</td>
                            <td className="py-3 text-right font-black text-emerald-600 font-mono">
                              +{Math.floor(payment.amount / 100)} PTS
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 1.7: REFER & EARN DASHBOARD */}
            {activeTab === 'referral' && (
              <motion.div
                key="referral-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Hero Gradient Header */}
                <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 border border-purple-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-2xl" />

                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-3 max-w-2xl">
                      <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 w-fit">
                        <Gift className="h-3.5 w-3.5 text-pink-400" /> Travila Referrals
                      </span>
                      <h2 className="text-xl md:text-2xl font-black">Invite Friends & Earn Reward Points!</h2>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        When a friend completes their first booking on Travila using your shared link, **you will earn 200 points** and **your friend will receive 100 points** as a welcome bonus!
                      </p>
                    </div>

                    <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center min-w-[160px] backdrop-blur-xs">
                      <span className="block text-[9px] text-purple-300 uppercase font-black tracking-wider">Referral Benefits</span>
                      <span className="text-3xl font-black text-pink-400 font-mono block mt-1">+200 <span className="text-xs font-bold text-slate-300">PTS</span></span>
                      <span className="text-[10px] text-slate-300 font-bold uppercase mt-1 block">per active friend</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Grid: Invite and Share links */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Share Link Card */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4 lg:col-span-2">
                    <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
                      <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                        <Share2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">Your Unique Referral Link</h4>
                        <p className="text-[10px] text-slate-400">Share your unique referral link with your friends</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Send this special link to your friends via social media, messenger, or email. Your referral will be automatically linked when they sign up.
                      </p>

                      <div className="flex gap-2">
                        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between overflow-hidden">
                          <span className="text-xs font-mono font-medium text-slate-600 select-all truncate">
                            {`https://travila.com/join?ref=usr_${currentUser.name?.toLowerCase().replace(/\s+/g, '_') || 'friend'}`}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const link = `https://travila.com/join?ref=usr_${currentUser.name?.toLowerCase().replace(/\s+/g, '_') || 'friend'}`;
                            navigator.clipboard.writeText(link);
                            setShowCopySuccess(true);
                            setTimeout(() => setShowCopySuccess(false), 3000);
                          }}
                          className="px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
                        >
                          {showCopySuccess ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                      </div>

                      {showCopySuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-emerald-50 border border-emerald-150 text-emerald-800 rounded-xl text-xs flex items-center gap-2"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>The link has been copied! Share it with your friends now.</span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Quick Email Inviter Card */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
                      <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">Direct Invitation</h4>
                        <p className="text-[10px] text-slate-400">Send an invitation directly via email</p>
                      </div>
                    </div>

                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!inviteName || !inviteEmail) return;

                        setIsSendingInvite(true);
                        setTimeout(() => {
                          const newRef = {
                            id: `ref-${Date.now()}`,
                            name: inviteName,
                            email: inviteEmail,
                            status: 'Pending',
                            date: new Date().toISOString().split('T')[0],
                            referrerBonus: 200,
                            refereeBonus: 100
                          };
                          setReferrals(prev => [newRef, ...prev]);
                          setIsSendingInvite(false);
                          setInviteSuccess(true);
                          setInviteName('');
                          setInviteEmail('');
                          setTimeout(() => setInviteSuccess(false), 4000);
                        }, 1200);
                      }}
                      className="space-y-3"
                    >
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Friend's Name</label>
                        <input
                          type="text"
                          required
                          value={inviteName}
                          onChange={(e) => setInviteName(e.target.value)}
                          placeholder="e.g. Asif Ahmed"
                          className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Friend's Email Address</label>
                        <input
                          type="email"
                          required
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          placeholder="asif@gmail.com"
                          className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSendingInvite}
                        className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm disabled:opacity-50"
                      >
                        {isSendingInvite ? 'Sending...' : 'Send Invitation'}
                      </button>

                      {inviteSuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl text-[11px] text-center"
                        >
                          Invitation email has been sent successfully and added below!
                        </motion.div>
                      )}
                    </form>
                  </div>
                </div>

                {/* Referred Friends Tracker Table */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-base font-black text-slate-800">Referred Friends List</h3>
                      <p className="text-xs text-slate-400">Tracking status of friends who joined Travila using your referral.</p>
                    </div>

                    <div className="flex items-center gap-3 bg-indigo-50/50 border border-indigo-100 px-4 py-2 rounded-2xl text-xs font-bold text-indigo-800">
                      <span>Total Referrals:</span>
                      <span className="font-mono text-indigo-600 text-sm">{referrals.length}</span>
                      <span className="text-slate-300">|</span>
                      <span>Completed:</span>
                      <span className="font-mono text-emerald-600 text-sm">{referrals.filter(r => r.status === 'Completed').length}</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                          <th className="py-3">Friend's Name</th>
                          <th className="py-3">Email Address</th>
                          <th className="py-3">Invited Date</th>
                          <th className="py-3">Referral Status</th>
                          <th className="py-3 text-right">Actions / Simulation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-xs">
                        {referrals.map((friend) => (
                          <tr key={friend.id} className="hover:bg-slate-50/50">
                            <td className="py-3.5 font-bold text-slate-800">
                              {friend.name}
                            </td>
                            <td className="py-3.5 text-slate-500 font-medium">
                              {friend.email}
                            </td>
                            <td className="py-3.5 text-slate-400 font-mono">
                              {friend.date}
                            </td>
                            <td className="py-3.5">
                              {friend.status === 'Completed' ? (
                                <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit">
                                  <Check className="h-3 w-3" /> Booking Completed
                                </span>
                              ) : friend.status === 'Signed Up' ? (
                                <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit">
                                  <Users className="h-3 w-3" /> Registered Account
                                </span>
                              ) : (
                                <span className="bg-amber-50 text-amber-700 border border-amber-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit">
                                  <Clock className="h-3 w-3 animate-pulse" /> Pending Signup
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 text-right">
                              {friend.status !== 'Completed' ? (
                                <button
                                  onClick={() => {
                                    // Update the list of referrals to Completed
                                    setReferrals(prev => prev.map(r => {
                                      if (r.id === friend.id) {
                                        return { ...r, status: 'Completed', referrerBonus: 200, refereeBonus: 100 };
                                      }
                                      return r;
                                    }));
                                  }}
                                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
                                  title="Simulate booking completion to test rewards"
                                >
                                  <Sparkles className="h-3 w-3 text-emerald-500" />
                                  <span>Simulate First Booking</span>
                                </button>
                              ) : (
                                <span className="text-[10px] font-black text-emerald-600 uppercase font-mono tracking-wider flex items-center justify-end gap-1">
                                  🏆 Received +200 PTS
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Helpful Bangla Context Banner */}
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3 mt-4 text-[11px] leading-relaxed text-slate-500">
                    <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block mb-0.5">Rewards Simulation Guide:</strong>
                      Click on the **"Simulate First Booking"** button next to any "Pending" or "Signed Up" friend in the list above. This will simulate their first booking completion and instantly credit **200 reward points** to your Travila Rewards balance. You will immediately see your points increase in your profile and a new transaction recorded in your rewards ledger!
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: UNIFIED BOOKINGS */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Bookings Sub-Tabs & Filter Interface */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-slate-50/70 p-4 rounded-3xl border border-slate-100 shadow-3xs">
                  {/* Switch sub-tabs */}
                  <div className="bg-white border border-slate-100 p-1 rounded-2xl shadow-xs flex w-full lg:w-auto min-w-[280px]">
                    <button
                      id="sub-tab-hotels"
                      onClick={() => setBookingSubTab('hotels')}
                      className={`flex-1 px-4 py-2 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                        bookingSubTab === 'hotels'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      🏨 Hotels ({bookings.length})
                    </button>
                    <button
                      id="sub-tab-tours"
                      onClick={() => setBookingSubTab('tours')}
                      className={`flex-1 px-4 py-2 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                        bookingSubTab === 'tours'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      🧭 Tours ({tourBookings.length})
                    </button>
                  </div>

                  {/* Booking Status Filter (Upcoming, Completed, Cancelled) */}
                  <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider mr-1.5 flex items-center gap-1 shrink-0">
                      <Filter className="h-3.5 w-3.5 text-slate-400" /> Filter status:
                    </span>
                    {(['all', 'upcoming', 'completed', 'cancelled'] as const).map((status) => {
                      const count = bookingSubTab === 'hotels' 
                        ? getHotelBookingsCountByStatus(status) 
                        : getTourBookingsCountByStatus(status);
                      
                      return (
                        <button
                          key={status}
                          id={`filter-btn-${status}`}
                          onClick={() => setStatusFilter(status)}
                          className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer border ${
                            statusFilter === status
                              ? 'bg-emerald-600 text-white border-emerald-600 font-black shadow-xs'
                              : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {status === 'all' && `All (${count})`}
                          {status === 'upcoming' && `Upcoming (${count})`}
                          {status === 'completed' && `Completed (${count})`}
                          {status === 'cancelled' && `Cancelled (${count})`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {bookingSubTab === 'hotels' ? (
                  filteredHotelBookings.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
                      <Calendar className="mx-auto h-12 w-12 text-slate-300 mb-4 animate-pulse" />
                      <h3 className="text-sm font-black text-slate-700">
                        {statusFilter === 'all' && "No hotel booking records found!"}
                        {statusFilter === 'upcoming' && "No upcoming hotel bookings found!"}
                        {statusFilter === 'completed' && "No completed hotel bookings found!"}
                        {statusFilter === 'cancelled' && "No cancelled hotel bookings found!"}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 max-w-md mx-auto">
                        {statusFilter === 'all' && "You don't have any hotel booking records. Go to 'Find Hotels' to search for your favorite destinations."}
                        {statusFilter === 'upcoming' && "You have no upcoming hotel bookings. Go to 'Find Hotels' to make a new booking."}
                        {statusFilter === 'completed' && "You have no completed hotel booking history."}
                        {statusFilter === 'cancelled' && "You have no cancelled hotel bookings."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredHotelBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs hover:shadow-md transition-all space-y-4"
                        >
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-mono font-bold text-slate-600">
                                  ID: {booking.id}
                                </span>
                                <span className="text-[10px] text-slate-400 font-medium">
                                  Booked On: {booking.bookingDate}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                                    getHotelBookingCategory(booking) === 'upcoming'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                      : getHotelBookingCategory(booking) === 'completed'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                      : 'bg-red-50 text-red-700 border border-red-100'
                                  }`}
                                >
                                  {getHotelBookingCategory(booking) === 'upcoming' && 'Upcoming'}
                                  {getHotelBookingCategory(booking) === 'completed' && 'Completed'}
                                  {getHotelBookingCategory(booking) === 'cancelled' && 'Cancelled'}
                                </span>
                              </div>

                              <h3 className="text-base font-extrabold text-slate-800">{booking.hotelName}</h3>
                              <p className="text-xs font-semibold text-emerald-600">{booking.roomName}</p>

                              <div className="grid grid-cols-2 gap-6 text-xs text-slate-500 pt-1">
                                <div>
                                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Check-In</span>
                                  <span className="font-bold text-slate-700">{booking.checkIn}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Check-Out</span>
                                  <span className="font-bold text-slate-700">{booking.checkOut}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex md:flex-col items-end justify-between w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-4 md:pt-0 gap-3">
                              <div className="md:text-right">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Total Bill</span>
                                <span className="text-base font-black text-slate-800 font-mono">
                                  ৳{formatPrice(booking.totalPrice)}
                                </span>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  id={`print-invoice-${booking.id}`}
                                  onClick={() => window.print()}
                                  className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 p-2.5 text-slate-600 transition-colors cursor-pointer"
                                  title="Download / Print Invoice"
                                >
                                  <Printer className="h-4 w-4" />
                                </button>
                                {booking.status === 'confirmed' && (
                                  <button
                                    id={`cancel-booking-${booking.id}`}
                                    onClick={() => onCancelBooking(booking.id)}
                                    className="rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 p-2.5 text-red-600 transition-colors cursor-pointer"
                                    title="Cancel Booking"
                                  >
                                    <Ban className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {getHotelBookingCategory(booking) === 'completed' && (
                            <ReviewSection
                              currentUser={currentUser}
                              booking={booking}
                              bookingType="hotel"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  filteredTourBookings.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
                      <Compass className="mx-auto h-12 w-12 text-slate-300 mb-4 animate-spin-slow" />
                      <h3 className="text-sm font-black text-slate-700">
                        {statusFilter === 'all' && "No tour booking records found!"}
                        {statusFilter === 'upcoming' && "No upcoming tour bookings found!"}
                        {statusFilter === 'completed' && "No completed tour bookings found!"}
                        {statusFilter === 'cancelled' && "No cancelled tour bookings found!"}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 max-w-md mx-auto">
                        {statusFilter === 'all' && "You have no tour adventure bookings. Go to 'Find Tours' to book the best guided tours."}
                        {statusFilter === 'upcoming' && "You have no upcoming tour adventure bookings. Go to 'Find Tours' to book the best guided tours."}
                        {statusFilter === 'completed' && "You have no completed tour booking history."}
                        {statusFilter === 'cancelled' && "You have no cancelled tour bookings."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredTourBookings.map((tBooking) => (
                        <div
                          key={tBooking.id}
                          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs hover:shadow-md transition-all space-y-4"
                        >
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-700 border border-emerald-100">
                                  TOUR ID: {tBooking.id}
                                </span>
                                <span className="text-[10px] text-slate-400 font-medium">
                                  Booked On: {tBooking.bookingDate}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                                    getTourBookingCategory(tBooking) === 'upcoming'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                      : getTourBookingCategory(tBooking) === 'completed'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                      : 'bg-red-50 text-red-700 border border-red-100'
                                  }`}
                                >
                                  {getTourBookingCategory(tBooking) === 'upcoming' && 'Upcoming'}
                                  {getTourBookingCategory(tBooking) === 'completed' && 'Completed'}
                                  {getTourBookingCategory(tBooking) === 'cancelled' && 'Cancelled'}
                                </span>
                              </div>

                              <h3 className="text-base font-extrabold text-slate-800">{tBooking.packageTitle}</h3>
                              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-bold">
                                <span>Organized by:</span>
                                <span className="text-slate-600 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100 font-medium">{tBooking.operatorName}</span>
                              </div>

                              <div className="grid grid-cols-2 gap-6 text-xs text-slate-500 pt-1">
                                <div>
                                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Tour Date</span>
                                  <span className="font-bold text-slate-700">{tBooking.tourDate}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Travelers Count</span>
                                  <span className="font-bold text-slate-700 flex items-center gap-1">
                                    <Users className="h-3.5 w-3.5 text-slate-400" />
                                    {tBooking.guestCount} Persons
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex md:flex-col items-end justify-between w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-4 md:pt-0 gap-3">
                              <div className="md:text-right">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Total Bill</span>
                                <span className="text-base font-black text-slate-800 font-mono">
                                  ৳{formatPrice(tBooking.totalPrice)}
                                </span>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  id={`print-tour-invoice-${tBooking.id}`}
                                  onClick={() => window.print()}
                                  className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 p-2.5 text-slate-600 transition-colors cursor-pointer"
                                  title="Download / Print Invoice"
                                >
                                  <Printer className="h-4 w-4" />
                                </button>
                                {tBooking.status === 'confirmed' && (
                                  <button
                                    id={`cancel-tour-booking-${tBooking.id}`}
                                    onClick={() => onCancelTourBooking(tBooking.id)}
                                    className="rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 p-2.5 text-red-600 transition-colors cursor-pointer"
                                    title="Cancel Tour"
                                  >
                                    <Ban className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {getTourBookingCategory(tBooking) === 'completed' && (
                            <ReviewSection
                              currentUser={currentUser}
                              booking={tBooking}
                              bookingType="tour"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )
                )}
              </motion.div>
            )}

            {/* TAB 3: PAYMENTS HISTORY & LEDGER */}
            {activeTab === 'payments' && (
              <motion.div
                key="payments-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4"
              >
                <div>
                  <h2 className="text-lg font-black text-slate-800">My Payment History</h2>
                  <p className="text-xs text-slate-400">Payment transactions and money receipt ledger settled via Travila.</p>
                </div>

                {paymentLedger.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-16 text-center">
                    <Receipt className="mx-auto h-12 w-12 text-slate-300 mb-3" />
                    <h3 className="text-sm font-black text-slate-700">No financial transactions found!</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Once a booking is completed, your automated transaction receipt will be generated here.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto -mx-6 px-6">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                          <th className="py-3">Invoice Details</th>
                          <th className="py-3">Transaction ID</th>
                          <th className="py-3">Payment Method</th>
                          <th className="py-3 text-right">Amount</th>
                          <th className="py-3 text-center">Status</th>
                          <th className="py-3 text-center">Invoice</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-xs">
                        {paymentLedger.map((payment) => (
                          <tr key={payment.txId} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4">
                              <span className="block font-extrabold text-slate-800 leading-tight truncate max-w-[180px]">{payment.title}</span>
                              <span className="block text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                                {payment.type === 'hotel' ? '🏨 Hotel Stay' : '🧭 Guided Tour'} • {payment.date}
                              </span>
                            </td>
                            <td className="py-4 font-mono text-[10px] font-bold text-slate-500">
                              {payment.txId}
                            </td>
                            <td className="py-4 text-slate-600 font-medium">
                              {payment.method}
                            </td>
                            <td className="py-4 text-right font-black text-slate-800 font-mono">
                              ৳{formatPrice(payment.amount)}
                            </td>
                            <td className="py-4 text-center">
                              <span className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                                payment.status === 'Success'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                  : 'bg-red-50 text-red-700 border border-red-100'
                              }`}>
                                {payment.status}
                              </span>
                            </td>
                            <td className="py-4 text-center">
                              <button
                                id={`btn-view-receipt-${payment.id}`}
                                onClick={() => setSelectedReceipt(payment)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2 py-1 text-[10px] font-black text-emerald-600 cursor-pointer transition-colors"
                              >
                                <FileText className="h-3.5 w-3.5 text-emerald-600" />
                                <span>Receipt</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* PRINTABLE RECEIPT POPUP MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100 p-6 md:p-8 animate-scale-up">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Receipt Printable Area */}
            <div id="printable-receipt" className="space-y-6 pt-2">
              <div className="flex justify-between items-start border-b border-dashed border-slate-100 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-black text-sm">
                      T
                    </div>
                    <div>
                      <span className="block text-base font-black text-slate-800">Travila</span>
                      <span className="block text-[8px] uppercase tracking-wider text-emerald-600 font-bold">Premium Tourism</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">SSL-Secure Booking Verification Receipt</p>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] font-black px-2.5 py-0.5 rounded">
                    PAID SUCCESS
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1.5 font-mono">Receipt No: #{selectedReceipt.txId.split('-')[2]}</p>
                </div>
              </div>

              {/* Dynamic Transaction Information Ledger */}
              <div className="bg-slate-50 rounded-2xl p-4 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Customer Name</span>
                  <span className="font-bold text-slate-700">{currentUser.name}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Email Address</span>
                  <span className="font-bold text-slate-700 font-mono text-[11px] truncate block">{currentUser.email}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Date of Settlement</span>
                  <span className="font-bold text-slate-700">{selectedReceipt.date}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Payment Gateway</span>
                  <span className="font-bold text-slate-700">{selectedReceipt.method}</span>
                </div>
                <div className="col-span-2 border-t border-slate-200/50 pt-2.5">
                  <span className="block text-[9px] text-slate-400 font-bold uppercase">Transaction ID</span>
                  <span className="font-mono text-xs font-black text-emerald-700">{selectedReceipt.txId}</span>
                </div>
              </div>

              {/* Booking Item Particulars */}
              <div>
                <span className="block text-[9px] text-slate-400 font-bold uppercase mb-2 tracking-wider">Booking Details</span>
                <div className="border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-slate-800 leading-tight">{selectedReceipt.title}</h4>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">{selectedReceipt.subTitle}</span>
                  </div>
                  <div className="text-right font-mono text-xs font-black text-slate-800">
                    ৳{formatPrice(selectedReceipt.amount)}
                  </div>
                </div>
              </div>

              {/* Total Summary */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-600 block">Total Settlement</span>
                  <span className="text-[9px] text-slate-400">All direct taxes & commissions included</span>
                </div>
                <span className="text-xl font-black text-emerald-600 font-mono">
                  ৳{formatPrice(selectedReceipt.amount)}
                </span>
              </div>

              {/* Note and print action buttons */}
              <p className="text-[9px] text-slate-400 leading-relaxed text-center italic">
                Thank you for using Travila Premium Tourism Network. Please present this secure payment verification code at the operator desk to redeem services.
              </p>

              <div className="pt-2 flex gap-3">
                <button
                  id="print-receipt-btn"
                  onClick={() => window.print()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-black py-2.5 transition-all cursor-pointer shadow-xs"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="flex-1 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold py-2.5 transition-all cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
