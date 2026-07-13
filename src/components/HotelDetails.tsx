import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Star, MapPin, CheckCircle2, User, Mail, Phone, 
  Calendar, CreditCard, Sparkles, Printer, Check, X, 
  ChevronLeft, ChevronRight, MessageSquare, ThumbsUp, Send, 
  Image as ImageIcon, Compass, Heart, Award, ShieldAlert, Info
} from 'lucide-react';
import { Hotel, Room, Booking, User as UserType } from '../types';

interface HotelDetailsProps {
  hotel: Hotel;
  currentUser: UserType | null;
  onBack: () => void;
  onOpenAuth: () => void;
  onAddBooking: (booking: Booking) => void;
  preSelectedRoomId?: string | null;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  likes: number;
}

// Custom localized points of interest helper based on destination keywords
const getNearbySpots = (hotelName: string, address: string) => {
  const addr = address.toLowerCase();
  
  if (addr.includes('sylhet') || addr.includes('habiganj')) {
    return [
      { name: 'Ratargul Swamp Forest', distance: '45 mins drive', type: 'Nature', icon: 'Compass' },
      { name: 'Lalakhal River Gorge', distance: '55 mins drive', type: 'Adventure', icon: 'Compass' },
      { name: 'Hazrat Shahjalal Shrine', distance: '15 mins drive', type: 'Cultural', icon: 'MapPin' },
      { name: 'Sreemangal Tea Estates', distance: '1.5 hours drive', type: 'Sightseeing', icon: 'Sparkles' },
    ];
  } else if (addr.includes("cox's") || addr.includes('beach') || addr.includes('bazar')) {
    return [
      { name: 'Kolatoli Main Beach', distance: '2 mins walk', type: 'Beach', icon: 'Sun' },
      { name: 'Sugandha & Laboni Points', distance: '5 mins drive', type: 'Dining', icon: 'MapPin' },
      { name: 'Himchari National Park', distance: '15 mins drive', type: 'Nature', icon: 'Compass' },
      { name: 'Inani Coral Beach', distance: '30 mins scenic drive', type: 'Beach', icon: 'Sparkles' },
    ];
  } else if (addr.includes('sajek') || addr.includes('valley') || addr.includes('rangamati') || addr.includes('bandarban')) {
    return [
      { name: 'Konglak Peak Trekpoint', distance: '15 mins trek', type: 'Hiking', icon: 'Compass' },
      { name: 'Sajek Valley Sunset Helipad', distance: '5 mins walk', type: 'Sightseeing', icon: 'Sun' },
      { name: 'Stone Garden Viewpoint', distance: '8 mins walk', type: 'Nature', icon: 'MapPin' },
      { name: 'Alutila Mysterious Cave', distance: '1.5 hours drive', type: 'Adventure', icon: 'Sparkles' },
    ];
  } else if (addr.includes('sunamganj') || addr.includes('niladri')) {
    return [
      { name: 'Niladri Limestone Lake', distance: '1 min walk', type: 'Scenic', icon: 'MapPin' },
      { name: 'Shimul Bagan (Cotton Garden)', distance: '25 mins ride', type: 'Nature', icon: 'Compass' },
      { name: 'Tanguar Haor Wetland', distance: '35 mins boat ride', type: 'Ecotourism', icon: 'Compass' },
      { name: 'Jadukata River Outlook', distance: '20 mins ride', type: 'Sightseeing', icon: 'Sparkles' },
    ];
  } else {
    return [
      { name: 'Local Heritage Marketplace', distance: '5 mins walk', type: 'Shopping', icon: 'MapPin' },
      { name: 'Lakeside Jogging Trail', distance: '10 mins walk', type: 'Nature', icon: 'Compass' },
      { name: 'District Historical Landmark', distance: '12 mins drive', type: 'Historical', icon: 'Sparkles' },
    ];
  }
};

const getInitialReviews = (hotelId: string): Review[] => {
  switch (hotelId) {
    case 'h1':
      return [
        {
          id: 'r1-1',
          author: 'Mahmudul Hasan',
          rating: 5,
          date: 'July 2, 2026',
          comment: 'অসাধারণ পরিবেশ! চায়ের বাগানের মাঝে শান্ত ও নিরিবিলি। বিশেষ করে প্রাইভেট পুল ও বাথটাব খুবই ভালো লেগেছে। খাবারের স্বাদও অসাধারণ।',
          likes: 24
        },
        {
          id: 'r1-2',
          author: 'Ayesha Rahman',
          rating: 5,
          date: 'June 15, 2026',
          comment: 'The infinity pool and hill views are top notch. Staff behavior was very polite. Worth every penny for a luxury getaway.',
          likes: 18
        },
        {
          id: 'r1-3',
          author: 'Zahidul Islam',
          rating: 4,
          date: 'May 30, 2026',
          comment: 'Very premium property. Helipad and dynamic indoor theaters added special luxury feel. Slightly overpriced but quality is unmatched.',
          likes: 12
        }
      ];
    case 'h2':
      return [
        {
          id: 'r2-1',
          author: 'Tanvir Ahmed',
          rating: 5,
          date: 'July 8, 2026',
          comment: 'সরাসরি সমুদ্রের ভিউ রুম থেকে দেখা যায়। Marine Drive এ ঘোরার জন্য পারফেক্ট লোকেশন। সুইমিং পুল টা দারুণ ছিল।',
          likes: 31
        },
        {
          id: 'r2-2',
          author: 'Nusrat Jahan',
          rating: 4,
          date: 'June 28, 2026',
          comment: 'Great sunset view from the balcony. Room service was a bit slow on weekend rush, but the overall hospitality was excellent.',
          likes: 15
        },
        {
          id: 'r2-3',
          author: 'Christopher Walker',
          rating: 5,
          date: 'May 14, 2026',
          comment: 'Fantastic beachfront hotel. The breakfast buffet has a rich spread of local and continental delicacies. Highly recommended.',
          likes: 9
        }
      ];
    case 'h3':
      return [
        {
          id: 'r3-1',
          author: 'Sajid Islam',
          rating: 5,
          date: 'July 5, 2026',
          comment: 'মেঘের উপর সজেক ভ্যালির অসাধারণ অনুভূতি। কাঠের কটেজটা একদম প্রাকৃতিক ছোঁয়া এনে দেয়। রাতে আকাশের তারা দেখতে অসাধারন লাগে।',
          likes: 42
        },
        {
          id: 'r3-2',
          author: 'Nabila Tabassum',
          rating: 4,
          date: 'June 20, 2026',
          comment: 'Eco-friendly cozy cottage with wonderful cloud vistas. Authentic tribal food options were highly delicious.',
          likes: 11
        }
      ];
    case 'h4':
      return [
        {
          id: 'r4-1',
          author: 'Raqibul Islam',
          rating: 5,
          date: 'June 30, 2026',
          comment: 'নীলাদ্রি লেকের সৌন্দর্য রুমের ডেক থেকেই উপভোগ করা যায়। কায়াকিং এর অভিজ্ঞতা দারুণ ছিল। খুবই প্রাইভেট এবং নিরিবিলি।',
          likes: 19
        },
        {
          id: 'r4-2',
          author: 'Farhana Yasmin',
          rating: 4,
          date: 'May 22, 2026',
          comment: 'Splendid limestone mountain reflections in azure water. The private chef cooked delicious local duck curry!',
          likes: 7
        }
      ];
    case 'h5':
      return [
        {
          id: 'r5-1',
          author: 'Jamil Chowdhury',
          rating: 4,
          date: 'June 12, 2026',
          comment: 'পরিবারের সাথে থাকার জন্য পারফেক্ট সার্ভিস অ্যাপার্টমেন্ট। রান্নাঘরের সব আধুনিক সুবিধা ছিল। নিরাপত্তা অনেক ভালো।',
          likes: 14
        },
        {
          id: 'r5-2',
          author: 'Sultana Begum',
          rating: 5,
          date: 'May 05, 2026',
          comment: 'Super clean and spacious flat. Very close to the main city sights and Hazrat Shahjalal Shrine. Kids loved the spacious balcony.',
          likes: 8
        }
      ];
    default:
      return [
        {
          id: 'rd-1',
          author: 'Shoriful Islam',
          rating: 5,
          date: 'July 10, 2026',
          comment: 'Beautifully verified premium space. Extremely clean rooms, excellent service, and friendly management.',
          likes: 5
        }
      ];
  }
};

export default function HotelDetails({ hotel, currentUser, onBack, onOpenAuth, onAddBooking, preSelectedRoomId }: HotelDetailsProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(() => {
    if (preSelectedRoomId && hotel.rooms) {
      return hotel.rooms.find(r => r.id === preSelectedRoomId) || null;
    }
    return null;
  });
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || '');
  const [guestPhone, setGuestPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Expanded Photo Lightbox State
  const [activeLightbox, setActiveLightbox] = useState<{ images: string[]; index: number } | null>(null);

  // Content Tabs state
  const [infoTab, setInfoTab] = useState<'about' | 'policy' | 'nearby' | 'reviews'>('about');

  const scrollToReviews = () => {
    setInfoTab('reviews');
    setTimeout(() => {
      const element = document.getElementById('hotel-info-tabs');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Dynamic Rating and Reviews local state
  const [reviews, setReviews] = useState<Review[]>(() => getInitialReviews(hotel.id));
  const [averageRating, setAverageRating] = useState(hotel.rating);
  const [reviewCount, setReviewCount] = useState(hotel.reviewCount);

  // Sync with localStorage central reviews
  useEffect(() => {
    try {
      const storedReviews = localStorage.getItem('travila_reviews');
      if (storedReviews) {
        const customReviewsList = JSON.parse(storedReviews);
        const matchingCustomReviews = customReviewsList
          .filter((r: any) => r.targetId === hotel.id && r.targetType === 'hotel')
          .map((r: any) => ({
            id: r.id,
            author: r.userName,
            rating: r.rating,
            date: r.reviewDate,
            comment: r.comment,
            likes: r.likes || 0
          }));
        
        const baseReviews = getInitialReviews(hotel.id);
        const combined = [...matchingCustomReviews, ...baseReviews];
        setReviews(combined);
        
        if (matchingCustomReviews.length > 0) {
          const totalRating = combined.reduce((acc, r) => acc + r.rating, 0);
          setAverageRating(parseFloat((totalRating / combined.length).toFixed(1)));
          setReviewCount(combined.length);
        }
      }
    } catch (e) {
      console.error('Failed to load custom reviews in HotelDetails', e);
    }
  }, [hotel.id]);

  // Review Form state
  const [formRating, setFormRating] = useState(5);
  const [formHoverRating, setFormHoverRating] = useState<number | null>(null);
  const [formAuthor, setFormAuthor] = useState(currentUser?.name || '');
  const [formComment, setFormComment] = useState('');

  // Sync user values if current user changes
  useEffect(() => {
    if (currentUser) {
      setGuestName(currentUser.name);
      setGuestEmail(currentUser.email);
      setFormAuthor(currentUser.name);
    }
  }, [currentUser]);

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  const getRatingLabel = (rating: number) => {
    if (rating >= 4.8) return 'Superb';
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 4.0) return 'Very Good';
    return 'Good';
  };

  const getDayCount = () => {
    if (!checkIn || !checkOut) return 1;
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    const diffTime = Math.abs(date2.getTime() - date1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const calculateTotal = (roomPrice: number) => {
    return roomPrice * getDayCount();
  };

  // Generate percentage breakdown dynamically
  const getBreakdown = (reviewsList: Review[]) => {
    const counts = [0, 0, 0, 0, 0]; // 1, 2, 3, 4, 5 stars count
    reviewsList.forEach(r => {
      const idx = Math.min(Math.max(r.rating - 1, 0), 4);
      counts[idx]++;
    });
    const total = reviewsList.length || 1;
    return counts.map(c => Math.round((c / total) * 100)).reverse(); // From 5 to 1 star
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!selectedRoom || !checkIn || !checkOut || !guestName || !guestEmail || !guestPhone) {
      alert('Please fill out all fields correctly!');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: 'B-' + Math.floor(100000 + Math.random() * 900000),
        hotelId: hotel.id,
        roomId: selectedRoom.id,
        hotelName: hotel.name,
        roomName: selectedRoom.name,
        checkIn,
        checkOut,
        guestName,
        guestEmail,
        totalPrice: calculateTotal(selectedRoom.discountPrice || selectedRoom.price),
        bookingDate: new Date().toLocaleDateString('en-US'),
        status: 'confirmed',
      };

      onAddBooking(newBooking);
      setCreatedBooking(newBooking);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleLikeReview = (id: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formAuthor.trim() || !formComment.trim()) return;

    const newReview: Review = {
      id: 'R-' + Math.floor(100000 + Math.random() * 900000),
      author: formAuthor,
      rating: formRating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      comment: formComment,
      likes: 0
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // Live rating calculations update
    const sum = updatedReviews.reduce((acc, curr) => acc + curr.rating, 0);
    const newAvg = sum / updatedReviews.length;
    setAverageRating(Number(newAvg.toFixed(2)));
    setReviewCount(prev => prev + 1);

    // Reset form
    setFormComment('');
    setFormRating(5);
  };

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!activeLightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveLightbox(prev => {
          if (!prev) return null;
          const idx = prev.index === 0 ? prev.images.length - 1 : prev.index - 1;
          return { ...prev, index: idx };
        });
      } else if (e.key === 'ArrowRight') {
        setActiveLightbox(prev => {
          if (!prev) return null;
          const idx = prev.index === prev.images.length - 1 ? 0 : prev.index + 1;
          return { ...prev, index: idx };
        });
      } else if (e.key === 'Escape') {
        setActiveLightbox(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightbox]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <button
        id="btn-back-to-hotels"
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Hotel List</span>
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: Hotel Info & Rooms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
              {hotel.propertyType}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl leading-tight">
              {hotel.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{hotel.address}</span>
              </span>
              <button
                onClick={scrollToReviews}
                className="flex items-center gap-1.5 font-bold text-slate-800 hover:text-emerald-700 transition-all cursor-pointer group"
              >
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-xs font-black text-white shadow-sm group-hover:bg-emerald-700">
                  <Star className="h-3 w-3 fill-amber-300 text-amber-300 shrink-0" />
                  <span>{averageRating.toFixed(1)}</span>
                </span>
                <span className="text-emerald-700 text-xs font-black uppercase tracking-wider group-hover:text-emerald-800">{getRatingLabel(averageRating)}</span>
                <span className="text-slate-400 font-normal underline decoration-dashed group-hover:text-emerald-600">({reviewCount} reviews)</span>
              </button>
            </div>
          </div>

          {/* Photo Showcase - Interactive Zoom Viewer Enabled */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 rounded-3xl overflow-hidden shadow-md group/gallery">
            <div 
              onClick={() => setActiveLightbox({ images: hotel.images, index: 0 })}
              className="sm:col-span-2 h-80 sm:h-96 relative overflow-hidden cursor-zoom-in"
            >
              <img
                src={hotel.images[0]}
                alt={hotel.name}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-slate-950/10 hover:bg-slate-950/0 transition-colors" />
              <div className="absolute bottom-4 left-4 rounded-xl bg-slate-950/70 text-white backdrop-blur-md px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-md">
                <ImageIcon className="h-3.5 w-3.5 text-emerald-400" />
                <span>Expand Photo Gallery ({hotel.images.length} images)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 h-40 sm:h-96">
              {hotel.images.slice(1, 3).map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setActiveLightbox({ images: hotel.images, index: idx + 1 })}
                  className="h-full overflow-hidden relative cursor-zoom-in"
                >
                  <img
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 hover:bg-slate-950/0 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Info Tabs: About Property, Policies, What's Nearby */}
          <div id="hotel-info-tabs" className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm">
            {/* Tabs Header */}
            <div className="flex border-b border-slate-100 mb-6 gap-2 overflow-x-auto pb-1 scrollbar-thin">
              <button
                onClick={() => setInfoTab('about')}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  infoTab === 'about'
                    ? 'bg-emerald-50 text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                About the Property
              </button>
              <button
                onClick={() => setInfoTab('policy')}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  infoTab === 'policy'
                    ? 'bg-emerald-50 text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                Policies & House Rules
              </button>
              <button
                onClick={() => setInfoTab('nearby')}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  infoTab === 'nearby'
                    ? 'bg-emerald-50 text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                What's Nearby?
              </button>
              <button
                onClick={() => setInfoTab('reviews')}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  infoTab === 'reviews'
                    ? 'bg-emerald-50 text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                Reviews & Ratings ({reviews.length})
              </button>
            </div>

            {/* Tab content renders */}
            <div className="min-h-[200px]">
              {infoTab === 'about' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-2">Property Overview</h4>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {hotel.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-3">Popular Amenities</h4>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {hotel.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {infoTab === 'policy' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Standard Check-In</span>
                        <span className="text-xs font-bold text-slate-700">
                          {hotel.checkInTime ? `${hotel.checkInTime} onwards` : '02:00 PM onwards'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 border-t sm:border-t-0 sm:border-l border-slate-200/60 pt-3 sm:pt-0 sm:pl-4">
                      <Calendar className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Standard Check-Out</span>
                        <span className="text-xs font-bold text-slate-700">
                          {hotel.checkOutTime ? `By ${hotel.checkOutTime}` : 'By 12:00 PM noon'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Owner, Hotline and Tax Identification Details */}
                  {(hotel.ownerName || hotel.hotelHotline || hotel.hotelTin || hotel.hotelVat) && (
                    <div className="bg-emerald-500/5 rounded-2xl border border-emerald-500/10 p-5 space-y-3">
                      <h4 className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-emerald-600" />
                        <span>Ownership & Verified Registration / মালিকানার বিবরণ ও নিবন্ধন</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                        {hotel.ownerName && (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-600">Hotel Owner Name:</span>
                            <span className="text-slate-800 font-semibold">{hotel.ownerName}</span>
                          </div>
                        )}
                        {hotel.ownerPhone && (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-600">Owner Phone:</span>
                            <span className="text-slate-800 font-semibold">{hotel.ownerPhone}</span>
                          </div>
                        )}
                        {hotel.hotelHotline && (
                          <div className="flex items-center gap-2 sm:col-span-2">
                            <span className="font-bold text-slate-600">Hotel Hotline / Support Desk:</span>
                            <span className="bg-emerald-600 text-white px-2 py-0.5 rounded font-black text-[11px] tracking-wide font-sans">{hotel.hotelHotline}</span>
                          </div>
                        )}
                        {hotel.hotelTin && (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-600">Hotel TIN Number:</span>
                            <span className="text-slate-800 font-mono font-bold bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[11px]">{hotel.hotelTin}</span>
                          </div>
                        )}
                        {hotel.hotelVat && (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-600">Hotel VAT / BIN:</span>
                            <span className="text-slate-800 font-mono font-bold bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[11px]">{hotel.hotelVat}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 pt-2">
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">House Rules & Conditions</h4>
                    <ul className="space-y-2.5">
                      <li className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span><strong>Valid Identification:</strong> Government-issued NID, Passport, or driving license is strictly required for all guests at check-in.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span><strong>Cancellation Policy:</strong> Free cancellation up to 48 hours prior to arrival. Late cancellations or no-shows incur a 1-night cancellation fee.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span><strong>Child & Extra Bed:</strong> Children under 5 years stay free using existing beds. Children above 5 require an extra mattress/bed, extra charges apply.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span><strong>Strict No-Smoking Policy:</strong> All indoor rooms and suites are non-smoking. Please use designated outdoor smoking areas to avoid penalties.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span><strong>No Pets Allowed:</strong> Due to health and hygiene standards, pets are not allowed in rooms or around the property grounds.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {infoTab === 'nearby' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-2">Explore the Area</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {getNearbySpots(hotel.name, hotel.address).map((spot, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                        <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                          <Compass className="h-4 w-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-slate-800">{spot.name}</h5>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="rounded-md bg-emerald-100/55 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800 uppercase tracking-wider">{spot.type}</span>
                            <span className="text-[10px] font-semibold text-slate-500">{spot.distance}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {infoTab === 'reviews' && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-4">
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <MessageSquare className="h-4.5 w-4.5 text-emerald-600" />
                      <span>Guest Ratings & Reviews</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">Verified reviews submitted by actual travelers who booked through Travila.</p>
                  </div>

                  {/* Ratings Aggregate breakdown card */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-slate-50/55 p-6 rounded-2xl border border-slate-100">
                    {/* Big aggregate card */}
                    <div className="text-center md:border-r border-slate-200/60 md:pr-6 space-y-2">
                      <span className="block text-5xl font-black text-emerald-600 font-mono">
                        {averageRating.toFixed(1)}
                      </span>
                      <div>
                        <div className="flex items-center justify-center gap-0.5 text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${
                                i < Math.round(averageRating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                              }`} 
                            />
                          ))}
                        </div>
                        <span className="block text-xs font-black text-emerald-700 uppercase tracking-wider mt-1.5">{getRatingLabel(averageRating)}</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Based on {reviewCount} reviews</span>
                      </div>
                    </div>

                    {/* Progress bars star breakdown */}
                    <div className="space-y-2">
                      {getBreakdown(reviews).map((percentage, idx) => {
                        const starNum = 5 - idx;
                        return (
                          <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-500">
                            <span className="w-10 font-bold text-slate-600 text-right shrink-0">{starNum} stars</span>
                            <div className="flex-1 h-2 rounded-full bg-slate-200/60 overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="w-8 font-semibold text-slate-400 text-left shrink-0">{percentage}%</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Category Ratings */}
                    <div className="space-y-3 md:pl-6 border-t md:border-t-0 border-slate-200/60 pt-4 md:pt-0">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-slate-600">
                          <span>Cleanliness</span>
                          <span className="font-bold text-slate-800">4.9 / 5</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
                          <div className="h-full bg-emerald-600 rounded-full" style={{ width: '98%' }} />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-slate-600">
                          <span>Location & View</span>
                          <span className="font-bold text-slate-800">4.8 / 5</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
                          <div className="h-full bg-emerald-600 rounded-full" style={{ width: '96%' }} />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-slate-600">
                          <span>Service & Staff</span>
                          <span className="font-bold text-slate-800">4.9 / 5</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
                          <div className="h-full bg-emerald-600 rounded-full" style={{ width: '98%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* List of guest reviews */}
                  <div className="space-y-5">
                    <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Guest Experiences ({reviews.length})</h3>
                    
                    <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 divide-y divide-slate-100 font-sans">
                      {reviews.map((rev) => (
                        <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold shrink-0">
                                {rev.author.charAt(0)}
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-800">{rev.author}</h4>
                                <span className="text-[10px] text-slate-400">{rev.date}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-3 w-3 ${
                                    i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed pl-10">
                            {rev.comment}
                          </p>
                          <div className="pl-10 flex items-center gap-4">
                            <button 
                              onClick={() => handleLikeReview(rev.id)}
                              className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                            >
                              <ThumbsUp className="h-3 w-3" />
                              <span>Helpful ({rev.likes})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Write a Review Section */}
                  <div className="border-t border-slate-100 pt-6 space-y-4">
                    <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Write Your Review</h3>
                    
                    <form onSubmit={handleReviewSubmit} className="space-y-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                      {/* Score Selector */}
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-600">Your Rating:</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => {
                            const starValue = i + 1;
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setFormRating(starValue)}
                                onMouseEnter={() => setFormHoverRating(starValue)}
                                onMouseLeave={() => setFormHoverRating(null)}
                                className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                              >
                                <Star 
                                  className={`h-6 w-6 ${
                                    starValue <= (formHoverRating ?? formRating) 
                                      ? 'fill-amber-400 text-amber-400' 
                                      : 'text-slate-300'
                                  }`} 
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="text-xs font-black text-emerald-600 ml-1">
                          {formRating === 5 ? 'Excellent!' :
                           formRating === 4 ? 'Good' :
                           formRating === 3 ? 'Average' :
                           formRating === 2 ? 'Below Average' :
                           'Poor'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-1">Your Name</label>
                          <input 
                            type="text"
                            placeholder="e.g. Shakib Al Hasan"
                            value={formAuthor}
                            onChange={(e) => setFormAuthor(e.target.value)}
                            className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-1">Stay Period (Optional)</label>
                          <input 
                            type="text"
                            placeholder="e.g. June 2026"
                            className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Your Comments</label>
                        <textarea 
                          rows={3}
                          placeholder="Tell other travelers about your stay, cleanliness, location view, and hospitality..."
                          value={formComment}
                          onChange={(e) => setFormComment(e.target.value)}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          required
                        />
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/10 cursor-pointer"
                        >
                          <Send className="h-3 w-3" />
                          <span>Submit Review</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Available Rooms */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-600" />
              <span>Available Rooms & Deals</span>
            </h2>

            <div className="space-y-4">
              {hotel.rooms.map((room) => (
                <div
                  key={room.id}
                  className={`group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row ${
                    selectedRoom?.id === room.id ? 'ring-2 ring-emerald-500' : ''
                  }`}
                >
                  <div 
                    onClick={() => setActiveLightbox({ images: [room.image], index: 0 })}
                    className="md:w-64 h-48 shrink-0 overflow-hidden relative cursor-zoom-in group/roomimg"
                  >
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/10 hover:bg-slate-950/0 transition-colors" />
                    <div className="absolute top-3 right-3 rounded-full bg-slate-950/60 text-white p-1.5 opacity-0 group-hover/roomimg:opacity-100 transition-opacity">
                      <ImageIcon className="h-3.5 w-3.5" />
                    </div>
                    {room.discountPrice && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md animate-pulse">
                        {room.offerTag || 'Special Deal'}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">{room.name}</h3>
                          <p className="mt-1 text-xs text-slate-400">Max Guests: {room.maxGuests} guests</p>
                        </div>
                        <div className="text-right">
                          {room.discountPrice ? (
                            <>
                              <span className="block text-[10px] text-slate-400 line-through">
                                ৳{formatPrice(room.price)}
                              </span>
                              <span className="text-xl font-black text-red-500 font-mono">
                                ৳{formatPrice(room.discountPrice)} <span className="text-xs font-normal text-slate-400">/ night</span>
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-black text-emerald-600 font-mono">
                              ৳{formatPrice(room.price)} <span className="text-xs font-normal text-slate-400">/ night</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {room.amenities.map((am, index) => (
                          <span
                            key={index}
                            className="rounded-full bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] text-slate-500"
                          >
                            {am}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-end">
                      <button
                        id={`select-room-${room.id}`}
                        onClick={() => setSelectedRoom(room)}
                        className={`rounded-xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                          selectedRoom?.id === room.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 text-white hover:bg-emerald-600'
                        }`}
                      >
                        <span>
                          {selectedRoom?.id === room.id ? 'Selected Room' : 'Select Room'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Location Embed Map & Interactive Checkout */}
        <div className="space-y-6">
          {/* Google Map Viewer */}
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-600" />
              <span>Google Map Location</span>
            </h3>
            <div className="overflow-hidden rounded-2xl h-52 bg-slate-100">
              <iframe
                src={hotel.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${hotel.name} Location Map`}
              />
            </div>
            <span className="block mt-2.5 text-[10px] text-slate-400 leading-relaxed text-center">
              *Verified property map location on Travila.
            </span>
          </div>

          {/* Interactive Booking Checkout Sidecar */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-md relative">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-1.5">
              <CreditCard className="h-5 w-5 text-emerald-600" />
              <span>Direct Booking Engine</span>
            </h3>

            {createdBooking ? (
              /* High fidelity voucher printable confirmation */
              <div className="text-center py-4">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-base font-bold text-emerald-700">Booking Confirmed!</h4>
                <p className="mt-1 text-xs text-slate-400">Our support representative will contact you shortly.</p>

                {/* Simulated Ticket Voucher card */}
                <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-left space-y-3 font-sans relative overflow-hidden">
                  <div className="absolute top-0 right-0 rounded-bl-xl bg-emerald-600 text-[9px] font-black tracking-wider text-white px-2 py-0.5 uppercase">
                    Paid
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Booking ID</span>
                    <span className="text-sm font-bold text-slate-800 font-mono">{createdBooking.id}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Hotel / Resort</span>
                    <span className="text-xs font-bold text-slate-700 line-clamp-1">{createdBooking.hotelName}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Room Category</span>
                    <span className="text-xs text-slate-600">{createdBooking.roomName}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Check In</span>
                      <span className="text-[11px] font-semibold text-slate-600">{createdBooking.checkIn}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Check Out</span>
                      <span className="text-[11px] font-semibold text-slate-600">{createdBooking.checkOut}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Amount Paid</span>
                      <span className="text-sm font-black text-emerald-600">৳{formatPrice(createdBooking.totalPrice)}</span>
                    </div>
                    {/* Simulated Voucher QR code representation */}
                    <div className="h-10 w-10 border border-slate-200 bg-white p-0.5 flex flex-wrap">
                      <div className="grid grid-cols-4 gap-0.5 w-full h-full">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div
                            key={i}
                            className={`rounded-xs ${
                              Math.random() > 0.4 ? 'bg-slate-800' : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button
                    id="btn-print-voucher"
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-3 transition-colors cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Receipt</span>
                  </button>
                  <button
                    id="btn-new-booking"
                    onClick={() => { setCreatedBooking(null); setSelectedRoom(null); }}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 transition-colors cursor-pointer"
                  >
                    <span>New Booking</span>
                  </button>
                </div>
              </div>
            ) : selectedRoom ? (
              /* Active booking checkout form inputs */
              <form onSubmit={handleBookSubmit} className="space-y-4">
                <div className="rounded-xl bg-emerald-50/50 p-3.5 border border-emerald-100">
                  <span className="block text-[10px] font-bold text-emerald-800 uppercase">Selected Room</span>
                  <span className="block text-sm font-bold text-slate-800">{selectedRoom.name}</span>
                  <span className="mt-1 block text-xs text-emerald-600 font-bold">
                    ৳{formatPrice(selectedRoom.discountPrice || selectedRoom.price)} <span className="text-[10px] font-normal text-slate-400">/ night</span>
                  </span>
                </div>

                {/* Check In Check Out Inputs */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Check-In</label>
                    <div className="relative">
                      <Calendar className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="chkout-check-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Check-Out</label>
                    <div className="relative">
                      <Calendar className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="chkout-check-out"
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Guest Details */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Guest Full Name</label>
                  <div className="relative">
                    <User className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="chkout-name"
                      type="text"
                      placeholder="e.g. Sohel Rana"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="chkout-email"
                      type="email"
                      placeholder="yourname@gmail.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="chkout-phone"
                      type="tel"
                      placeholder="e.g. +88017XXXXXXXX"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 pr-2 pl-7 text-xs focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Total Calculation breakdown */}
                {checkIn && checkOut && (
                  <div className="border-t border-slate-100 pt-3 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Total Nights:</span>
                      <span className="font-bold">{getDayCount()} nights</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Room Rent:</span>
                      <span>৳{formatPrice(selectedRoom.discountPrice || selectedRoom.price)} × {getDayCount()}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-800">
                      <span>Grand Total:</span>
                      <span className="text-emerald-600 font-black">৳{formatPrice(calculateTotal(selectedRoom.discountPrice || selectedRoom.price))}</span>
                    </div>
                  </div>
                )}

                {/* Payment & Book CTA */}
                <button
                  id="checkout-confirm-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold py-2.5 transition-all text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      <span>
                        {currentUser ? 'Confirm Booking' : 'Login to Book'}
                      </span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Empty selection guide state */
              <div className="py-12 text-center text-slate-400">
                <Sparkles className="mx-auto mb-3 h-8 w-8 text-slate-200 animate-bounce" />
                <p className="text-xs leading-relaxed px-4">
                  To start booking, choose one of the available rooms above by clicking the <span className="font-bold text-slate-600">"Select Room"</span> button.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dynamic Photo Lightbox / Zoom Overlay */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-md p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-6 right-6 rounded-full bg-white/10 hover:bg-white/20 text-white p-3.5 transition-all cursor-pointer z-50 border border-white/10 shadow-lg"
              title="Close Gallery (Esc)"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Main Image Container */}
            <div className="relative max-w-5xl w-full flex items-center justify-center px-4 md:px-12 flex-1">
              <motion.img
                key={activeLightbox.index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={activeLightbox.images[activeLightbox.index]}
                alt="Expanded View"
                className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/5 select-none"
              />

              {/* Prev/Next Navigation Controls - only if multiple images */}
              {activeLightbox.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLightbox(prev => {
                        if (!prev) return null;
                        const idx = prev.index === 0 ? prev.images.length - 1 : prev.index - 1;
                        return { ...prev, index: idx };
                      });
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 text-white p-3.5 transition-all cursor-pointer border border-white/10 shadow-md"
                    title="Previous Photo (Left Arrow)"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLightbox(prev => {
                        if (!prev) return null;
                        const idx = prev.index === prev.images.length - 1 ? 0 : prev.index + 1;
                        return { ...prev, index: idx };
                      });
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 text-white p-3.5 transition-all cursor-pointer border border-white/10 shadow-md"
                    title="Next Photo (Right Arrow)"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom thumbnail & counter strip */}
            <div className="py-4 text-center space-y-3 z-10 w-full max-w-lg">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
                Photo {activeLightbox.index + 1} of {activeLightbox.images.length}
              </span>

              {/* Dot navigation */}
              {activeLightbox.images.length > 1 && (
                <div className="flex items-center justify-center gap-1.5">
                  {activeLightbox.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveLightbox(prev => prev ? { ...prev, index: i } : null)}
                      className={`h-2 rounded-full transition-all ${
                        activeLightbox.index === i ? 'w-6 bg-emerald-400' : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
