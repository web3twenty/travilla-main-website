import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Star, MapPin, CheckCircle2, User, Mail, Phone, Calendar, CreditCard, Sparkles, Printer, Check, Clock, Users, Compass, Award, ShieldCheck, ThumbsUp, Send, MessageSquare, Briefcase } from 'lucide-react';
import { TourOperator, TourPackage, TourBooking, User as UserType } from '../types';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  languages: string[];
}

interface Certificate {
  title: string;
  authority: string;
  licenseNumber: string;
  issueDate: string;
  image: string;
}

interface OperatorReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  likes: number;
}

const OPERATOR_TEAM_DATA: Record<string, TeamMember[]> = {
  to1: [
    {
      name: 'আরিফ বিল্লাহ (Arif Billah)',
      role: 'Senior Expedition Trekking Specialist',
      bio: 'শ্রীমঙ্গল ও বান্দরবানের ট্রেইল গুলোতে ১০ বছরেরও বেশি সময় ট্র্যাকিং গাইড হিসেবে সফলতার সাথে দায়িত্ব পালন করছেন। ট্রেইলে সুরক্ষা এবং বন্যপ্রাণী সনাক্তকরণে তিনি অনন্য।',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'English', 'Sylheti']
    },
    {
      name: 'মুনতাসির ফয়সাল (Muntasir Faisal)',
      role: 'Water Safety Lead & Swamp Skipper',
      bio: 'রাতারগুল এবং বিছনাকান্দির চমৎকার জলমগ্ন ট্রেইলে দক্ষ বোট স্টিয়ারিং এবং ওয়াটার রেসকিউতে ৭ বছরের কাজের অভিজ্ঞতা।',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'Sylheti']
    },
    {
      name: 'রিফাত জাহান (Rifat Jahan)',
      role: 'Native Culture Specialist & Coordinator',
      bio: 'সিলেট অঞ্চলের মণিপুরী এবং খাসিয়া উপজাতি সংস্কৃতির গবেষক। ট্যুরিস্টদের সাথে স্থানীয়দের সংযোগ স্থাপন করতে সহায়তা করেন।',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'English', 'Monipuri', 'Khasia']
    }
  ],
  to2: [
    {
      name: 'ক্যাপ্টেন সারোয়ার (Captain Sarwar)',
      role: 'Maritime Cruise Coordinator',
      bio: '১৫ বছর সেন্টমার্টিন সমুদ্রপথে নেভিগেশন ও ট্যুরিস্ট জাহাজ নিরাপত্তা ব্যবস্থার সমন্বয় করছেন। বাংলাদেশ কোস্ট গার্ড কর্তৃক স্বীকৃত সেইফটি অফিসার।',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'English', 'Chatgaya']
    },
    {
      name: 'সায়েম চৌধুরী (Sayem Chowdhury)',
      role: 'Bandarban Expedition Leader',
      bio: 'পাহাড় ও ঝর্ণা ট্রেইলে ট্রেকিং করার ক্ষেত্রে এক অনন্য নাম। বান্দরবানের বগালেক ও কেওক্রাডং ট্রেইলে অসংখ্য গ্রুপকে নিরাপদে লিড করেছেন।',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'English', 'Marma']
    },
    {
      name: 'জান্নাতুল ফেরদৌস (Jannatul Ferdous)',
      role: 'Coastal Relations & Booking Lead',
      bio: 'কক্সবাজার সমুদ্র সৈকতের প্রিমিয়াম হোটেল ও রিসোর্ট গুলোর সাথে কর্পোরেট ডিল ও ফ্যামিলি লাক্সারি ট্যুর প্যাকেজ সাজানোর দায়িত্বে রয়েছেন।',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
      languages: ['Bangla', 'English']
    }
  ]
};

const OPERATOR_AWARDS_DATA: Record<string, Certificate[]> = {
  to1: [
    {
      title: 'TOAB Verified Operator Membership',
      authority: 'Tour Operators Association of Bangladesh',
      licenseNumber: 'TOAB-2026-M405',
      issueDate: 'January 2026',
      image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'Bangladesh Tourism Board Authorized Certificate',
      authority: 'Ministry of Civil Aviation & Tourism, Bangladesh',
      licenseNumber: 'REG-MT-09884',
      issueDate: 'October 2025',
      image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'Wilderness First Aid (WFA) Safety Compliance',
      authority: 'Red Cross Bangladesh First Aid Department',
      licenseNumber: 'WFA-RED-9923',
      issueDate: 'March 2026',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'Eco-Tourism Integrity Seal',
      authority: 'Green Planet Foundation & Forest Department',
      licenseNumber: 'ECO-GRN-1029',
      issueDate: 'December 2025',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=250&h=180&q=80'
    }
  ],
  to2: [
    {
      title: 'TOAB Premium Gold Member Certificate',
      authority: 'Tour Operators Association of Bangladesh',
      licenseNumber: 'TOAB-2026-M099',
      issueDate: 'February 2026',
      image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'Coastal Marine Travel Safety Approval Permit',
      authority: 'Bangladesh Inland Water Transport Authority (BIWTA)',
      licenseNumber: 'BIWTA-COX-8820',
      issueDate: 'November 2025',
      image: 'https://images.unsplash.com/photo-1520262494112-9fe481d36ec3?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'Safe Travels International Certification Stamp',
      authority: 'World Travel & Tourism Council (WTTC)',
      licenseNumber: 'WTTC-ST-2026',
      issueDate: 'January 2026',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=250&h=180&q=80'
    },
    {
      title: 'PADI Certified Snorkeling Expedition Partner',
      authority: 'Professional Association of Diving Instructors',
      licenseNumber: 'PADI-EXP-5502',
      issueDate: 'April 2026',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=250&h=180&q=80'
    }
  ]
};

const INITIAL_OPERATOR_REVIEWS: Record<string, OperatorReview[]> = {
  to1: [
    {
      id: 'rev-to1-1',
      author: 'তানভীর আহমেদ',
      rating: 5,
      date: 'June 15, 2026',
      comment: 'রাতারগুল ও বিছনাকান্দি ডে ট্যুরটা অসাধারণ ছিল। আমাদের গাইড আরিফ ভাই অনেক আন্তরিক ছিলেন এবং আমাদের চমৎকার কিছু ছবি তুলে দিয়েছেন। খাবারও বেশ সুস্বাদু ছিল।',
      likes: 42
    },
    {
      id: 'rev-to1-2',
      author: 'নাজিয়া ইয়াছমিন',
      rating: 4,
      date: 'June 28, 2026',
      comment: 'শ্রীমঙ্গলের চা বাগান ট্র্যাকিং বেশ রোমাঞ্চকর লেগেছে। গ্রুপ সাইজ ছোট থাকায় সবাই অনেক এনজয় করেছি। লাওয়াছড়া বনে বানর ও গিবন দেখতে পেয়ে বাচ্চারা অনেক খুশি।',
      likes: 18
    }
  ],
  to2: [
    {
      id: 'rev-to2-1',
      author: 'ইশতিয়াক হাসান',
      rating: 5,
      date: 'June 22, 2026',
      comment: 'সেন্টমার্টিন ট্যুরটা লাইফটাইম এক্সপেরিয়েন্স ছিল। বিলাসবহুল শিপে যাতায়াত এবং বিচফ্রন্ট রিসোর্টে থাকার ব্যবস্থা দারুণ ছিল। রাতের বারবিকিউ ডিনার ছিল চমৎকার।',
      likes: 35
    },
    {
      id: 'rev-to2-2',
      author: 'কামরুল হাসান',
      rating: 4,
      date: 'July 02, 2026',
      comment: 'বান্দরবান নীলগিরি ও সাঙ্গু নদীর বোট ট্রিপ অসাধারণ ছিল। সায়েম ভাই অত্যন্ত দক্ষ গাইড, পাহাড়ের কঠিন ট্রেইলেও আমাদের দারুণ নিরাপত্তা দিয়েছেন।',
      likes: 21
    }
  ]
};

interface TourOperatorDetailsProps {
  operator: TourOperator;
  currentUser: UserType | null;
  onBack: () => void;
  onOpenAuth: () => void;
  onAddTourBooking: (booking: TourBooking) => void;
}

export default function TourOperatorDetails({
  operator,
  currentUser,
  onBack,
  onOpenAuth,
  onAddTourBooking
}: TourOperatorDetailsProps) {
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [tourDate, setTourDate] = useState('');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || '');
  const [guestPhone, setGuestPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<TourBooking | null>(null);

  // States for tabbed structure
  const [activeTab, setActiveTab] = useState<'about' | 'team' | 'awards' | 'reviews'>('about');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [reviewsState, setReviewsState] = useState<OperatorReview[]>(() => {
    return INITIAL_OPERATOR_REVIEWS[operator.id] || [
      {
        id: 'rev-default-1',
        author: 'তানিম রহমান',
        rating: 5,
        date: 'July 01, 2026',
        comment: 'অনেক চমৎকার সার্ভিস ছিল এদের। গাইড খুবই প্রফেশনাল এবং আন্তরিক।',
        likes: 12
      }
    ];
  });

  // Sync with localStorage central reviews
  useEffect(() => {
    try {
      const storedReviews = localStorage.getItem('travila_reviews');
      if (storedReviews) {
        const customReviewsList = JSON.parse(storedReviews);
        const matchingCustomReviews = customReviewsList
          .filter((r: any) => r.targetId === operator.id && r.targetType === 'tour')
          .map((r: any) => ({
            id: r.id,
            author: r.userName,
            rating: r.rating,
            date: r.reviewDate,
            comment: r.comment,
            likes: r.likes || 0
          }));
        
        const baseReviews = INITIAL_OPERATOR_REVIEWS[operator.id] || [
          {
            id: 'rev-default-1',
            author: 'তানিম রহমান',
            rating: 5,
            date: 'July 01, 2026',
            comment: 'অনেক চমৎকার সার্ভিস ছিল এদের। গাইড খুবই প্রফেশনাল এবং আন্তরিক।',
            likes: 12
          }
        ];
        
        setReviewsState([...matchingCustomReviews, ...baseReviews]);
      }
    } catch (e) {
      console.error('Failed to load custom reviews in TourOperatorDetails', e);
    }
  }, [operator.id]);
  
  const [formRating, setFormRating] = useState(5);
  const [formHoverRating, setFormHoverRating] = useState<number | null>(null);
  const [formAuthor, setFormAuthor] = useState('');
  const [formComment, setFormComment] = useState('');

  const handleLikeReview = (reviewId: string) => {
    setReviewsState(prev => prev.map(rev => 
      rev.id === reviewId ? { ...rev, likes: rev.likes + 1 } : rev
    ));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formAuthor.trim() || !formComment.trim()) return;
    const newRev: OperatorReview = {
      id: 'rev-' + Date.now(),
      author: formAuthor,
      rating: formRating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      comment: formComment,
      likes: 0
    };
    setReviewsState(prev => [newRev, ...prev]);
    setFormAuthor('');
    setFormComment('');
    setFormRating(5);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  const calculateTotal = (packagePrice: number) => {
    return packagePrice * guestCount;
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!selectedPackage || !tourDate || !guestName || !guestEmail || !guestPhone) {
      alert('Please fill out all fields correctly!');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const packagePrice = selectedPackage.discountPrice || selectedPackage.price;
      const newBooking: TourBooking = {
        id: 'TB-' + Math.floor(100000 + Math.random() * 900000),
        operatorId: operator.id,
        packageId: selectedPackage.id,
        operatorName: operator.companyName,
        packageTitle: selectedPackage.title,
        tourDate,
        guestName,
        guestEmail,
        guestCount,
        totalPrice: calculateTotal(packagePrice),
        bookingDate: new Date().toLocaleDateString('en-US'),
        status: 'confirmed',
      };

      onAddTourBooking(newBooking);
      setCreatedBooking(newBooking);
      setIsSubmitting(false);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Tour Operator Directory / ট্যুর অপারেটর তালিকায় ফিরে যান</span>
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: Tour Operator Profile & Packages */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Brand Profile Header Card */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8 shadow-xs relative overflow-hidden flex flex-col md:flex-row gap-6 items-start md:items-center">
            {/* Logo in avatar form */}
            <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl overflow-hidden border border-slate-100 shadow-sm shrink-0 bg-slate-50 flex items-center justify-center">
              <img
                src={operator.logo || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=150&h=150&q=80'}
                alt={operator.companyName}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Brand Info */}
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-100 uppercase">
                  ✓ Verified Tour Operator
                </span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl leading-tight">
                {operator.companyName}
              </h1>
              <p className="text-xs font-semibold text-emerald-600 italic">
                "{operator.tagline}"
              </p>
              
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span>{operator.address}</span>
                </span>
                <span className="flex items-center gap-1 font-semibold text-slate-800">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
                  <span>{operator.rating}</span>
                  <span className="text-slate-400 font-normal">({operator.reviewCount} reviews)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Information Tabs Container */}
          <div className="rounded-3xl border border-slate-100 bg-white shadow-xs overflow-hidden">
            {/* Tabs Selector Bar */}
            <div className="flex border-b border-slate-100 bg-slate-50/50 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('about')}
                className={`flex-1 min-w-[100px] text-center py-4 px-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'about'
                    ? 'border-emerald-600 text-emerald-600 bg-white font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                }`}
              >
                ℹ️ About
              </button>
              <button
                onClick={() => setActiveTab('team')}
                className={`flex-1 min-w-[100px] text-center py-4 px-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'team'
                    ? 'border-emerald-600 text-emerald-600 bg-white font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                }`}
              >
                👥 Our Team
              </button>
              <button
                onClick={() => setActiveTab('awards')}
                className={`flex-1 min-w-[130px] text-center py-4 px-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'awards'
                    ? 'border-emerald-600 text-emerald-600 bg-white font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                }`}
              >
                🏆 Awards & Legals
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 min-w-[120px] text-center py-4 px-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'reviews'
                    ? 'border-emerald-600 text-emerald-600 bg-white font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                }`}
              >
                ⭐ Review & Ratings ({reviewsState.length})
              </button>
            </div>

            {/* Tab Contents Area */}
            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'about' && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">About Our Agency / আমাদের সম্পর্কে</h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {operator.description || 'Verified domestic operator with highly customized wildlife trails, nature preservation expeditions, and eco-friendly excursions.'}
                      </p>
                    </div>

                    <div className="bg-emerald-50/40 border border-emerald-100/50 rounded-2xl p-4 space-y-2">
                      <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4" /> Why Choose Us / কেন আমাদের নির্বাচন করবেন?
                      </h4>
                      <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                        <li>Government Approved Tour Operator / সরকারি অনুমোদন প্রাপ্ত এবং নিবন্ধিত সংস্থা</li>
                        <li>Local Experts & Certified Guides / স্থানীয় গাইড এবং ট্র্যাকিং বিশেষজ্ঞদের সাথে ভ্রমণ</li>
                        <li>Tailor-Made Guided Itineraries / আপনাদের সুবিধা অনুযায়ী কাস্টমাইজড ভ্রমণ পরিকল্পনা</li>
                        <li>Safe Travels Compliance Standards / বিশ্বমানের স্বাস্থ্য ও ভ্রমণ নিরাপত্তা মেনে চলা</li>
                      </ul>
                    </div>

                    <div className="border-t border-slate-50 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                        <div>
                          <span className="block text-[10px] uppercase text-slate-400 font-bold">Contact Email / ইমেইল ঠিকানা</span>
                          <span className="font-semibold text-slate-700">{operator.contactEmail}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                        <div>
                          <span className="block text-[10px] uppercase text-slate-400 font-bold">Contact Phone / ফোন নম্বর</span>
                          <span className="font-semibold text-slate-700 font-mono">{operator.contactPhone}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'team' && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">Our Guides & Expedition Leaders / আমাদের বিশেষজ্ঞ টিম</h3>
                      <p className="text-xs text-slate-500 mb-6">
                        Meet our highly professional, certified and local tour specialists who ensure your trips are secure, educational, and absolutely unforgettable.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(OPERATOR_TEAM_DATA[operator.id] || []).map((member, idx) => (
                        <div key={idx} className="rounded-2xl border border-slate-100 p-4 bg-slate-50/50 hover:bg-white hover:shadow-xs transition-all flex flex-col sm:flex-row gap-4 items-start">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                          />
                          <div className="space-y-1.5 flex-1">
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                              <Briefcase className="h-2.5 w-2.5" /> Licensed Guide
                            </span>
                            <h4 className="text-sm font-bold text-slate-800 leading-tight">
                              {member.name}
                            </h4>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase">
                              {member.role}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed pt-1">
                              {member.bio}
                            </p>
                            <div className="flex flex-wrap gap-1.5 pt-2">
                              {member.languages.map((lang, lIdx) => (
                                <span key={lIdx} className="bg-white px-2 py-0.5 rounded text-[9px] font-bold text-slate-500 border border-slate-200/60 uppercase">
                                  🗣️ {lang}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'awards' && (
                  <motion.div
                    key="awards"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">Awards, Accreditations & Legal Certifications / আইনি ও নিরাপত্তা অনুমোদন</h3>
                      <p className="text-xs text-slate-500 mb-6">
                        Verified government certifications, license registrations and safety stamps of {operator.companyName} that guarantee a fully secured tourism service. Click any certificate to view in high resolution.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(OPERATOR_AWARDS_DATA[operator.id] || []).map((cert, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => setSelectedCertificate(cert)}
                          className="rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md hover:border-emerald-500/30 transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer"
                        >
                          {/* Top: Large certificate preview mockup with zoom effect on hover */}
                          <div className="h-48 w-full bg-slate-100 relative overflow-hidden border-b border-slate-100 shrink-0">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                              <span className="bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-[11px] font-black text-slate-800 flex items-center gap-1 shadow-sm">
                                <Compass className="h-3.5 w-3.5 text-emerald-600 animate-spin-slow" />
                                পূর্ণাঙ্গ প্রিভিউ দেখুন (View Full Copy)
                              </span>
                            </div>
                            <span className="absolute top-3 right-3 bg-emerald-600/95 backdrop-blur-xs text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                              <ShieldCheck className="h-3 w-3" /> VERIFIED BY TRAVILA
                            </span>
                          </div>

                          {/* Bottom: Certificate details */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-1.5 text-emerald-600">
                                <Award className="h-4 w-4 shrink-0 text-emerald-600" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">{cert.authority}</span>
                              </div>
                              <h4 className="text-sm font-black text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors">
                                {cert.title}
                              </h4>
                              
                              <div className="grid grid-cols-2 gap-3 pt-2.5 text-[11px] text-slate-500 font-mono border-t border-slate-100">
                                <div>
                                  <span className="block text-[9px] font-sans text-slate-400 font-bold uppercase tracking-wide">License ID / রেজিস্ট্রি নম্বর</span>
                                  <span className="font-bold text-slate-700">{cert.licenseNumber}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] font-sans text-slate-400 font-bold uppercase tracking-wide">Issue Date / প্রকাশের তারিখ</span>
                                  <span className="font-bold text-slate-700">{cert.issueDate}</span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCertificate(cert);
                              }}
                              className="w-full text-center bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 text-xs font-bold py-2 rounded-xl transition-all border border-slate-100 hover:border-emerald-200 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>সার্টিফিকেট ও অনুমোদন কপি দেখুন</span>
                              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/40 p-4 flex gap-3">
                      <Award className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-amber-900 uppercase">A Note on Legal Registrations / আইনি নিরাপত্তা নিশ্চয়তা</h4>
                        <p className="text-xs text-amber-800 leading-relaxed">
                          All certificates listed here have been manually vetted and authorized by Travila Trust Verification Team. We keep trade license copies on secure servers to protect you from any false representation or local ticketing disputes.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    {/* Review Ratings summary and form */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                      {/* Left: Star rating overview */}
                      <div className="rounded-2xl bg-slate-50/50 border border-slate-100 p-5 text-center space-y-2">
                        <div className="text-3xl font-black text-slate-800 font-mono">
                          {operator.rating}
                        </div>
                        <div className="flex justify-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-4 w-4 ${
                                s <= Math.round(operator.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-xs text-slate-400 font-semibold">
                          Based on {reviewsState.length} verified traveler experiences
                        </div>
                      </div>

                      {/* Right: Write Review Form Card */}
                      <div className="md:col-span-2 rounded-2xl border border-slate-100 bg-slate-50/30 p-5">
                        <form onSubmit={handleReviewSubmit} className="space-y-3">
                          <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                            <MessageSquare className="h-4 w-4 text-emerald-600" /> Share Your Experience / রিভিউ লিখুন
                          </h4>
                          
                          {/* Rating selector stars */}
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold text-slate-400 uppercase">Your Rating:</span>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((starIdx) => {
                                const currentStar = starIdx;
                                const isFilled = formHoverRating !== null
                                  ? currentStar <= formHoverRating
                                  : currentStar <= formRating;

                                return (
                                  <button
                                    key={starIdx}
                                    type="button"
                                    onClick={() => setFormRating(currentStar)}
                                    onMouseEnter={() => setFormHoverRating(currentStar)}
                                    onMouseLeave={() => setFormHoverRating(null)}
                                    className="p-0.5 cursor-pointer hover:scale-110 transition-transform"
                                  >
                                    <Star
                                      className={`h-4 w-4 ${
                                        isFilled
                                          ? 'fill-amber-400 text-amber-400'
                                          : 'text-slate-300'
                                      }`}
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <input
                                type="text"
                                placeholder="আপনার নাম / Your Name"
                                value={formAuthor}
                                onChange={(e) => setFormAuthor(e.target.value)}
                                className="w-full rounded-lg border border-slate-200 bg-white py-1.5 px-3 text-xs focus:border-emerald-500 focus:outline-none"
                                required
                              />
                            </div>
                            <div>
                              <button
                                type="submit"
                                className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-1.5 px-4 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                              >
                                <Send className="h-3 w-3" />
                                <span>Submit Review</span>
                              </button>
                            </div>
                          </div>

                          <div>
                            <textarea
                              rows={2}
                              placeholder="আপনার ট্যুরের অভিজ্ঞতা শেয়ার করুন... (e.g., Guides were helpful, safety was premium!)"
                              value={formComment}
                              onChange={(e) => setFormComment(e.target.value)}
                              className="w-full rounded-lg border border-slate-200 bg-white py-1.5 px-3 text-xs focus:border-emerald-500 focus:outline-none"
                              required
                            />
                          </div>
                        </form>
                      </div>
                    </div>

                    {/* Review list */}
                    <div className="space-y-4 pt-4 border-t border-slate-50">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Travelers Reviews ({reviewsState.length})</h4>
                      
                      {reviewsState.length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-6">No reviews submitted yet. Be the first one to review!</p>
                      ) : (
                        <div className="space-y-4">
                          {reviewsState.map((rev) => (
                            <div key={rev.id} className="rounded-2xl border border-slate-50 bg-white p-4 space-y-3 shadow-xs">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-xs">
                                    {rev.author.substring(0, 1)}
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-black text-slate-800">{rev.author}</h5>
                                    <span className="text-[10px] text-slate-400">{rev.date}</span>
                                  </div>
                                </div>
                                
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((s) => (
                                    <Star
                                      key={s}
                                      className={`h-3 w-3 ${
                                        s <= rev.rating
                                          ? 'fill-amber-400 text-amber-400'
                                          : 'text-slate-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>

                              <p className="text-xs text-slate-600 leading-relaxed font-sans pl-1">
                                {rev.comment}
                              </p>

                              <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 border-t border-slate-50/50">
                                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                                  ✓ Verified Tour Booking
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleLikeReview(rev.id)}
                                  className="flex items-center gap-1 hover:text-emerald-600 transition-colors cursor-pointer font-bold bg-slate-50 px-2 py-0.5 rounded border border-slate-100"
                                >
                                  <ThumbsUp className="h-3 w-3" />
                                  <span>Helpful ({rev.likes})</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Available Tour Packages List */}
          <div>
            <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-wider">
              <Compass className="h-5 w-5 text-emerald-600" />
              <span>Guided Tour Itineraries & Packages ({operator.packages?.length || 0})</span>
            </h2>

            {(!operator.packages || operator.packages.length === 0) ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-slate-400">
                This operator hasn't published any tour packages yet.
              </div>
            ) : (
              <div className="space-y-6">
                {operator.packages.map((pkg) => {
                  const currentPrice = pkg.discountPrice || pkg.price;
                  const isSelected = selectedPackage?.id === pkg.id;

                  return (
                    <div
                      key={pkg.id}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50/10 ring-1 ring-emerald-500'
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-5 sm:p-6">
                        {/* Package Thumbnail */}
                        <div className="h-40 sm:h-auto rounded-xl overflow-hidden relative">
                          <img
                            src={pkg.image}
                            alt={pkg.title}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute top-2.5 left-2.5 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-md">
                            {pkg.duration}
                          </div>
                        </div>

                        {/* Package Details */}
                        <div className="sm:col-span-2 flex flex-col justify-between space-y-4">
                          <div className="space-y-1.5">
                            <h3 className="text-base font-bold text-slate-800 leading-snug">
                              {pkg.title}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-2">
                              {pkg.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-slate-400" />
                                <span>{pkg.duration}</span>
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="h-3.5 w-3.5 text-slate-400" />
                                <span>Max Group: {pkg.maxGroupSize} pax</span>
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                <span>Starts: {pkg.startLocation}</span>
                              </span>
                            </div>
                          </div>

                          {/* Itinerary & Activities */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Highlights</span>
                              <div className="flex flex-wrap gap-1">
                                {pkg.activities?.slice(0, 3).map((act, idx) => (
                                  <span key={idx} className="bg-white px-2 py-0.5 rounded border border-slate-100 text-[10px] font-semibold text-slate-600">
                                    {act}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Stops / Route</span>
                              <div className="text-[10px] text-slate-600 truncate font-semibold">
                                {pkg.itinerary?.join(' → ') || 'Customized Eco Trails'}
                              </div>
                            </div>
                          </div>

                          {/* Pricing & Button */}
                          <div className="flex flex-wrap items-end justify-between gap-4 pt-2 border-t border-slate-50">
                            <div>
                              <span className="block text-[9px] font-bold text-slate-400 uppercase">Per Person Direct Price</span>
                              <div className="flex items-baseline gap-1.5 font-mono">
                                <span className="text-lg font-black text-slate-800">৳{formatPrice(currentPrice)}</span>
                                {pkg.discountPrice && (
                                  <span className="text-xs text-slate-400 line-through">৳{formatPrice(pkg.price)}</span>
                                )}
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                setSelectedPackage(pkg);
                                setCreatedBooking(null);
                              }}
                              className={`rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-600 text-white shadow-sm'
                                  : 'bg-slate-900 hover:bg-emerald-600 text-white'
                              }`}
                            >
                              {isSelected ? '✓ Selected' : 'Select Package'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: Sticky Ticket Calculator Booking Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
            
            {/* Handle Invoice Display upon Booking success */}
            <AnimatePresence mode="wait">
              {createdBooking ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  <div className="text-center space-y-2">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Tour Booking Confirmed!</h3>
                    <p className="text-xs text-slate-400">Direct booking invoice copy generated.</p>
                  </div>

                  {/* Aesthetic Tour Ticket Visual representation */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono space-y-4 text-xs relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-teal-600" />
                    
                    <div className="flex justify-between font-bold text-slate-700">
                      <span>TICKET</span>
                      <span>#{createdBooking.id}</span>
                    </div>

                    <div className="border-t border-dashed border-slate-300 my-2" />

                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400 uppercase">Operator</div>
                      <div className="font-bold text-slate-800">{createdBooking.operatorName}</div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400 uppercase">Adventures</div>
                      <div className="font-bold text-slate-800">{createdBooking.packageTitle}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Tour Date</span>
                        <span className="font-bold text-slate-700">{createdBooking.tourDate}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Guests count</span>
                        <span className="font-bold text-slate-700">{createdBooking.guestCount} Person(s)</span>
                      </div>
                    </div>

                    <div className="border-t border-dashed border-slate-300 my-2" />

                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400 uppercase">Traveler</div>
                      <div className="font-semibold text-slate-700">{createdBooking.guestName}</div>
                      <div className="text-[10px] text-slate-400">{createdBooking.guestEmail}</div>
                    </div>

                    <div className="border-t border-dashed border-slate-300 my-2" />

                    <div className="flex justify-between font-bold text-slate-800 text-sm">
                      <span>TOTAL PRICE:</span>
                      <span className="text-emerald-600">৳{formatPrice(createdBooking.totalPrice)}</span>
                    </div>

                    {/* Ticket notch cutouts */}
                    <div className="absolute left-0 top-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full bg-white border-r border-slate-200" />
                    <div className="absolute right-0 top-1/2 -mr-2 -mt-2 h-4 w-4 rounded-full bg-white border-l border-slate-200" />
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handlePrint}
                      className="flex-1 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Ticket</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPackage(null);
                        setCreatedBooking(null);
                      }}
                      className="flex-1 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 text-xs flex items-center justify-center cursor-pointer"
                    >
                      Book Another
                    </button>
                  </div>
                </motion.div>
              ) : selectedPackage ? (
                /* Booking Form */
                <form onSubmit={handleBookSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Book This Adventure</h3>
                    <p className="text-xs font-semibold text-emerald-600 mt-1 truncate">{selectedPackage.title}</p>
                  </div>

                  <div className="border-t border-slate-100 pt-3 space-y-3.5">
                    
                    {/* Tour Date */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Select Trip Date *</label>
                      <div className="relative">
                        <Calendar className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="date"
                          value={tourDate}
                          onChange={(e) => setTourDate(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Guests Count */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Number of Persons (Guests) *</label>
                      <div className="relative">
                        <Users className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="number"
                          min="1"
                          max={selectedPackage.maxGroupSize}
                          value={guestCount}
                          onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                          className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none font-mono"
                          required
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 mt-1">Maximum allowed per group size: {selectedPackage.maxGroupSize} persons</p>
                    </div>

                    {/* Guest Name */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Full Name *</label>
                      <div className="relative">
                        <User className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          placeholder="e.g. Tanzir Rahman"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Guest Email */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          placeholder="traveler@gmail.com"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Guest Phone */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="tel"
                          placeholder="e.g. +880 1700-000000"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none font-mono"
                          required
                        />
                      </div>
                    </div>

                    {/* Cost breakdown */}
                    <div className="border-t border-slate-100 pt-3 space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Price per person:</span>
                        <span>৳{formatPrice(selectedPackage.discountPrice || selectedPackage.price)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Guests count:</span>
                        <span className="font-bold">{guestCount} pax</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-800">
                        <span>Grand Total:</span>
                        <span className="text-emerald-600 font-black">৳{formatPrice(calculateTotal(selectedPackage.discountPrice || selectedPackage.price))}</span>
                      </div>
                    </div>

                    {/* Submit CTA */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold py-2.5 transition-all text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer mt-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Generating ticket...</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4" />
                          <span>{currentUser ? 'Book guided package' : 'Login to book trip'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* No Package Selected state */
                <div className="py-12 text-center text-slate-400">
                  <Sparkles className="mx-auto mb-3 h-8 w-8 text-slate-200 animate-bounce" />
                  <p className="text-xs leading-relaxed px-4">
                    Choose one of our amazing guided tour itineraries above and click <span className="font-bold text-slate-600">"Select Package"</span> to lock in your direct rate.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 hover:bg-slate-950 text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </button>

              {/* Left Column: Image with dynamic stamp */}
              <div className="md:w-1/2 bg-slate-950 relative min-h-[250px] md:min-h-[400px] flex items-center justify-center">
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                  <div className="flex items-center gap-2.5 bg-emerald-600/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-500/30 text-white shadow-lg">
                    <ShieldCheck className="h-4 w-4 text-white animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-wider">Travila Verified Copy</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Information & Verification Badges */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6 bg-slate-50/50">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                    <Award className="h-3.5 w-3.5 text-emerald-600" /> Government & TOAB Approved
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-slate-800 leading-tight">
                      {selectedCertificate.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Issued and verified by the official governing authority of tourism and travel associations in Bangladesh.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-slate-100 p-4 space-y-3 font-sans">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wide font-sans">Issuing Body / অনুমোদনকারী</span>
                        <span className="font-extrabold text-slate-700 leading-tight block">{selectedCertificate.authority}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wide font-sans">Valid Since / মেয়াদকাল</span>
                        <span className="font-extrabold text-slate-700 leading-tight block">{selectedCertificate.issueDate}</span>
                      </div>
                    </div>
                    <div className="border-t border-slate-50 pt-2.5">
                      <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wide font-sans">License Registry ID / আইডি নম্বর</span>
                      <span className="font-mono text-xs font-bold text-slate-800">{selectedCertificate.licenseNumber}</span>
                    </div>
                  </div>

                  <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100/50 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-800">১০০% বৈধতা ও নিরাপত্তা গ্যারান্টি:</strong> এই অপারেটরটি সরকারিভাবে নিবন্ধিত এবং পরিবেশবান্ধব ইকো-ট্যুর গাইডলাইন্স মেনে পরিচালিত হয়।
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedCertificate(null)}
                    className="flex-1 rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-black text-xs py-2.5 transition-all cursor-pointer text-center"
                  >
                    বন্ধ করুন (Close Preview)
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
