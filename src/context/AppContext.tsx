import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Hotel, 
  HotelApplication, 
  Booking, 
  User, 
  Room, 
  TourOperator, 
  TourPackage, 
  TourOperatorApplication, 
  TourBooking 
} from '../types';
import { INITIAL_HOTELS, INITIAL_TOUR_OPERATORS } from '../data/mockData';

// Pre-populated default pending applications to showcase Admin Flow immediately
const INITIAL_APPLICATIONS: HotelApplication[] = [
  {
    id: 'APP-8841',
    hotelName: 'Nilgiri Hillside Resort',
    address: 'Nilgiri Peak, Bandarban Sadar, Bandarban',
    mapUrl: 'https://maps.google.com/maps?q=Nilgiri,%20Bandarban&t=&z=13&ie=UTF8&iwloc=&output=embed',
    propertyType: 'Resort',
    contactEmail: 'contact@nilgirihills.com',
    images: ['https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80'],
    legalDocs: ['nilgiri_municipality_trade_lic.pdf'],
    submittedAt: '10/07/2026',
    status: 'pending'
  }
];

// Pre-populated default pending tour operator applications to showcase Admin Flow immediately
const INITIAL_TOUR_APPLICATIONS: TourOperatorApplication[] = [
  {
    id: 'TOUR-APP-9912',
    companyName: 'Sylhet Ecotours & Treks',
    address: 'Zindabazar, Sylhet Sadar, Sylhet',
    contactEmail: 'contact@sylhetecotours.com',
    contactPhone: '+880 1711-223344',
    tagline: 'Deep Wilderness & Indigenous Trails',
    description: 'We specialize in swamp forest canoeing, tea garden trekking, and remote waterfall adventures in Sylhet.',
    logo: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=150&h=150&q=80',
    submittedAt: '11/07/2026',
    status: 'pending'
  }
];

interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface AppContextType {
  hotels: Hotel[];
  pendingApps: HotelApplication[];
  bookings: Booking[];
  currentUser: User | null;
  tourOperators: TourOperator[];
  pendingTourApps: TourOperatorApplication[];
  tourBookings: TourBooking[];
  
  // Search & Filtering State
  tourSearchTerm: string;
  hotelSearchTerm: string;
  categoryFilter: string;
  searchParams: SearchParams | null;
  
  // Navigation & UI States
  activePage: string;
  selectedHotelId: string | null;
  selectedTourOperatorId: string | null;
  preSelectedRoomId: string | null;
  isAuthModalOpen: boolean;
  
  // Setters & Handlers
  setTourSearchTerm: (term: string) => void;
  setHotelSearchTerm: (term: string) => void;
  setCategoryFilter: (filter: string) => void;
  setSearchParams: (params: SearchParams | null) => void;
  setActivePage: (page: string) => void;
  setSelectedHotelId: (id: string | null) => void;
  setSelectedTourOperatorId: (id: string | null) => void;
  setPreSelectedRoomId: (id: string | null) => void;
  setIsAuthModalOpen: (isOpen: boolean) => void;
  
  // Actions
  handleLoginSuccess: (user: User) => void;
  handleLogout: () => void;
  handleUpdateProfile: (updatedUser: User) => void;
  handleSubmitApplication: (newApp: HotelApplication) => void;
  handleApproveApplication: (appId: string) => void;
  handleRejectApplication: (appId: string) => void;
  handleAddRoom: (hotelId: string, newRoom: Room) => void;
  handleAddBooking: (newBooking: Booking) => void;
  handleCancelBooking: (bookingId: string) => void;
  handleSubmitTourApplication: (newApp: TourOperatorApplication) => void;
  handleApproveTourApplication: (appId: string) => void;
  handleRejectTourApplication: (appId: string) => void;
  handlePublishTourPackage: (operatorId: string, newPkg: TourPackage) => void;
  handleBookTourPackage: (newBooking: TourBooking) => void;
  handleCancelTourBooking: (bookingId: string) => void;
  handleSearch: (params: SearchParams) => void;
  handleTourSearch: (term: string) => void;
  handleResetSearch: () => void;
  handleNavigate: (page: string) => void;
  handleSelectDeal: (hotelId: string, roomId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [pendingApps, setPendingApps] = useState<HotelApplication[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tourOperators, setTourOperators] = useState<TourOperator[]>([]);
  const [pendingTourApps, setPendingTourApps] = useState<TourOperatorApplication[]>([]);
  const [tourBookings, setTourBookings] = useState<TourBooking[]>([]);
  
  const [tourSearchTerm, setTourSearchTerm] = useState('');
  const [hotelSearchTerm, setHotelSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  
  const [activePage, setActivePage] = useState<string>('landing');
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [selectedTourOperatorId, setSelectedTourOperatorId] = useState<string | null>(null);
  const [preSelectedRoomId, setPreSelectedRoomId] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Initialize and load from local storage
  useEffect(() => {
    const savedHotels = localStorage.getItem('travila_hotels');
    const savedApps = localStorage.getItem('travila_apps');
    const savedBookings = localStorage.getItem('travila_bookings');
    const savedUser = localStorage.getItem('travila_user');
    const savedTourOps = localStorage.getItem('travila_tourops');
    const savedTourApps = localStorage.getItem('travila_tourapps');
    const savedTourBookings = localStorage.getItem('travila_tourbookings');

    if (savedHotels) {
      setHotels(JSON.parse(savedHotels));
    } else {
      setHotels(INITIAL_HOTELS);
      localStorage.setItem('travila_hotels', JSON.stringify(INITIAL_HOTELS));
    }

    if (savedApps) {
      setPendingApps(JSON.parse(savedApps));
    } else {
      setPendingApps(INITIAL_APPLICATIONS);
      localStorage.setItem('travila_apps', JSON.stringify(INITIAL_APPLICATIONS));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      const defaultBookings: Booking[] = [
        {
          id: 'BK-7701',
          hotelId: 'h1',
          roomId: 'h1-r1',
          hotelName: 'The Palace Luxury Resort',
          roomName: 'Deluxe Hill View Room',
          checkIn: '2026-07-18',
          checkOut: '2026-07-22',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          totalPrice: 50000,
          bookingDate: '2026-07-10',
          status: 'confirmed'
        },
        {
          id: 'BK-5529',
          hotelId: 'h2',
          roomId: 'h2-r1',
          hotelName: 'Sayeman Beach Resort',
          roomName: 'Ocean View Super Deluxe',
          checkIn: '2026-06-15',
          checkOut: '2026-06-18',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          totalPrice: 25500,
          bookingDate: '2026-06-10',
          status: 'confirmed'
        },
        {
          id: 'BK-1102',
          hotelId: 'h3',
          roomId: 'h3-r1',
          hotelName: 'Meghalay Eco Resort',
          roomName: 'Cloud Facing Wooden Cottage',
          checkIn: '2026-07-05',
          checkOut: '2026-07-08',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          totalPrice: 13500,
          bookingDate: '2026-07-01',
          status: 'cancelled'
        }
      ];
      setBookings(defaultBookings);
      localStorage.setItem('travila_bookings', JSON.stringify(defaultBookings));
    }

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      const defaultUser: User = {
        id: 'usr_helloedulife',
        name: 'Hello Edulife',
        email: 'helloedulife@gmail.com',
        role: 'traveler',
        phone: '01712-345678',
        address: 'Dhaka, Bangladesh',
        bio: 'Eco-travel enthusiast and adventure seeker.',
        gender: 'Male',
        memberSince: '2026-01-15'
      };
      setCurrentUser(defaultUser);
      localStorage.setItem('travila_user', JSON.stringify(defaultUser));
    }

    if (savedTourOps) {
      setTourOperators(JSON.parse(savedTourOps));
    } else {
      setTourOperators(INITIAL_TOUR_OPERATORS);
      localStorage.setItem('travila_tourops', JSON.stringify(INITIAL_TOUR_OPERATORS));
    }

    if (savedTourApps) {
      setPendingTourApps(JSON.parse(savedTourApps));
    } else {
      setPendingTourApps(INITIAL_TOUR_APPLICATIONS);
      localStorage.setItem('travila_tourapps', JSON.stringify(INITIAL_TOUR_APPLICATIONS));
    }

    if (savedTourBookings) {
      setTourBookings(JSON.parse(savedTourBookings));
    } else {
      const defaultTourBookings: TourBooking[] = [
        {
          id: 'TBK-9901',
          operatorId: 'to1',
          packageId: 'tp1-2',
          operatorName: 'Sylhet Adventure Club',
          packageTitle: 'Sreemangal Tea Capital Exploration',
          tourDate: '2026-07-25',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          guestCount: 2,
          totalPrice: 15000,
          bookingDate: '2026-07-11',
          status: 'confirmed'
        },
        {
          id: 'TBK-4421',
          operatorId: 'to1',
          packageId: 'tp1-1',
          operatorName: 'Sylhet Adventure Club',
          packageTitle: 'Ratargul Swamp Forest & Bisnakandi Day Tour',
          tourDate: '2026-06-20',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          guestCount: 3,
          totalPrice: 8400,
          bookingDate: '2026-06-15',
          status: 'confirmed'
        },
        {
          id: 'TBK-2230',
          operatorId: 'to2',
          packageId: 'tp2-1',
          operatorName: 'Himalayan & Coastal Escapes',
          packageTitle: "Saint Martin's Coral Island Cruise & Stay",
          tourDate: '2026-07-04',
          guestName: 'Hello Edulife',
          guestEmail: 'helloedulife@gmail.com',
          guestCount: 4,
          totalPrice: 39996,
          bookingDate: '2026-07-02',
          status: 'cancelled'
        }
      ];
      setTourBookings(defaultTourBookings);
      localStorage.setItem('travila_tourbookings', JSON.stringify(defaultTourBookings));
    }
  }, []);

  // Save wrappers
  const saveHotels = (updatedHotels: Hotel[]) => {
    setHotels(updatedHotels);
    localStorage.setItem('travila_hotels', JSON.stringify(updatedHotels));
  };

  const saveApps = (updatedApps: HotelApplication[]) => {
    setPendingApps(updatedApps);
    localStorage.setItem('travila_apps', JSON.stringify(updatedApps));
  };

  const saveBookings = (updatedBookings: Booking[]) => {
    setBookings(updatedBookings);
    localStorage.setItem('travila_bookings', JSON.stringify(updatedBookings));
  };

  const saveTourOps = (updatedOps: TourOperator[]) => {
    setTourOperators(updatedOps);
    localStorage.setItem('travila_tourops', JSON.stringify(updatedOps));
  };

  const saveTourApps = (updatedApps: TourOperatorApplication[]) => {
    setPendingTourApps(updatedApps);
    localStorage.setItem('travila_tourapps', JSON.stringify(updatedApps));
  };

  const saveTourBookings = (updatedBookings: TourBooking[]) => {
    setTourBookings(updatedBookings);
    localStorage.setItem('travila_tourbookings', JSON.stringify(updatedBookings));
  };

  // URL Routing Sync & Dynamic SEO Metadata Management
  useEffect(() => {
    // 1. Initial URL load parsing
    const path = window.location.pathname;
    if (path.startsWith('/hotel/')) {
      const hId = path.replace('/hotel/', '');
      setSelectedHotelId(hId);
    } else if (path.startsWith('/tour-operator/')) {
      const opId = path.replace('/tour-operator/', '');
      setSelectedTourOperatorId(opId);
      setActivePage('tours');
    } else if (path === '/explore') {
      setActivePage('explore');
    } else if (path === '/deals') {
      setActivePage('deals');
    } else if (path === '/tours') {
      setActivePage('tours');
    } else if (path === '/partner') {
      setActivePage('register');
    } else if (path === '/bookings') {
      setActivePage('bookings');
    } else if (path === '/blog') {
      setActivePage('blog');
    } else if (path === '/promotions') {
      setActivePage('promotions');
    }

    // Handle browser back/forward buttons
    const handlePopState = () => {
      const currentPath = window.location.pathname;
      if (currentPath.startsWith('/hotel/')) {
        setSelectedHotelId(currentPath.replace('/hotel/', ''));
      } else if (currentPath.startsWith('/tour-operator/')) {
        setSelectedTourOperatorId(currentPath.replace('/tour-operator/', ''));
        setActivePage('tours');
      } else if (currentPath === '/explore') {
        setActivePage('explore');
        setSelectedHotelId(null);
      } else if (currentPath === '/deals') {
        setActivePage('deals');
        setSelectedHotelId(null);
      } else if (currentPath === '/tours') {
        setActivePage('tours');
        setSelectedTourOperatorId(null);
      } else if (currentPath === '/partner') {
        setActivePage('register');
        setSelectedHotelId(null);
      } else if (currentPath === '/bookings') {
        setActivePage('bookings');
        setSelectedHotelId(null);
      } else if (currentPath === '/blog') {
        setActivePage('blog');
        setSelectedHotelId(null);
      } else if (currentPath === '/promotions') {
        setActivePage('promotions');
        setSelectedHotelId(null);
      } else {
        setActivePage('landing');
        setSelectedHotelId(null);
        setSelectedTourOperatorId(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update URL path and dynamic SEO Meta tags whenever navigation state changes
  useEffect(() => {
    let targetPath = '/';
    let title = 'Travila | Book Premium Hotels, Resorts & Tour Packages in Bangladesh';
    let description = 'Travila is Bangladesh’s leading hotel booking and eco-tourism platform. Reserve luxury resorts, boutique cottages, and guided trek packages with ease.';

    if (selectedHotelId) {
      targetPath = `/hotel/${selectedHotelId}`;
      const hotel = hotels.find(h => h.id === selectedHotelId);
      if (hotel) {
        title = `${hotel.name} - Book Online | Travila`;
        description = `Book ${hotel.name} in ${hotel.address}. Starting at ৳${hotel.pricePerNight.toLocaleString()}/night. Amenities: ${hotel.amenities.slice(0, 3).join(', ')}.`;
      }
    } else if (selectedTourOperatorId) {
      targetPath = `/tour-operator/${selectedTourOperatorId}`;
      const op = tourOperators.find(o => o.id === selectedTourOperatorId);
      if (op) {
        title = `${op.companyName} - Tour Packages & Expeditions | Travila`;
        description = `${op.companyName}: ${op.tagline}. Explore guided treks, swamp forest tours, and coral island trips.`;
      }
    } else if (activePage === 'explore') {
      targetPath = '/explore';
      title = 'Explore Verified Hotels & Resorts in Bangladesh | Travila';
      description = 'Browse top-rated hotels, cottages, and luxury resorts across Sylhet, Cox’s Bazar, Bandarban, and Sreemangal.';
    } else if (activePage === 'deals') {
      targetPath = '/deals';
      title = 'Exclusive Hotel Deals & Discounts | Travila';
      description = 'Save big on resort bookings with Travila exclusive discount packages and promotional offers.';
    } else if (activePage === 'tours') {
      targetPath = '/tours';
      title = 'Guided Tour Packages & Agency Expeditions | Travila';
      description = 'Discover top eco-tourism agencies, tea capital treks, and ocean cruises in Bangladesh.';
    } else if (activePage === 'register' || activePage === 'register-tour') {
      targetPath = '/partner';
      title = 'Become a Partner - List Hotel or Tour Agency | Travila';
      description = 'Join Travila Partner Program. List your hotel or tour operator business with 14-day free trial.';
    } else if (activePage === 'bookings') {
      targetPath = '/bookings';
      title = 'My Bookings & Travel Dashboard | Travila';
      description = 'Manage your hotel reservations and tour package bookings on Travila.';
    } else if (activePage === 'blog' || activePage.startsWith('blog-post-')) {
      targetPath = '/blog';
      title = 'Travel Guides & Tourism Stories | Travila Blog';
      description = 'Read travel tips, destination guides, and eco-tourism stories across Bangladesh.';
    } else if (activePage === 'promotions' || activePage.startsWith('promotion-')) {
      targetPath = '/promotions';
      title = 'Special Offers & Season Discounts | Travila';
      description = 'Claim special seasonal travel discounts and hotel package coupons on Travila.';
    }

    // Sync address bar
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }

    // Update document title and SEO meta tags dynamically
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

  }, [activePage, selectedHotelId, selectedTourOperatorId, hotels, tourOperators]);

  // Actions
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('travila_user', JSON.stringify(user));
    handleNavigate('bookings');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('travila_user');
    handleNavigate('landing');
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('travila_user', JSON.stringify(updatedUser));
  };

  const handleSubmitApplication = (newApp: HotelApplication) => {
    const updated = [newApp, ...pendingApps];
    saveApps(updated);
  };

  const handleApproveApplication = (appId: string) => {
    const targetApp = pendingApps.find(app => app.id === appId);
    if (!targetApp) return;

    const approvedHotel: Hotel = {
      id: 'h-' + Math.random().toString(36).substr(2, 9),
      name: targetApp.hotelName,
      address: targetApp.address,
      mapUrl: targetApp.mapUrl,
      images: targetApp.images.length > 0 ? targetApp.images : ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'],
      legalDocs: targetApp.legalDocs,
      isApproved: true,
      rating: 4.8,
      reviewCount: 1,
      propertyType: targetApp.propertyType,
      pricePerNight: 7500,
      description: 'Welcome to our newly approved premium property. Enjoy modern amenities, exquisite dining, and unparalleled comfort. Book your stay with us today!',
      amenities: ['Swimming Pool', 'Free Wi-Fi', 'Rooftop Restaurant', 'Air Conditioning'],
      ownerName: targetApp.ownerName,
      ownerPhone: targetApp.ownerPhone,
      hotelHotline: targetApp.hotelHotline,
      hotelTin: targetApp.hotelTin,
      hotelVat: targetApp.hotelVat,
      checkInTime: targetApp.checkInTime,
      checkOutTime: targetApp.checkOutTime,
      rooms: [
        {
          id: 'r-' + Math.random().toString(36).substr(2, 9),
          name: 'Deluxe Family Room',
          price: 7500,
          maxGuests: 4,
          amenities: ['Mountain View', 'King Bed', 'Air Conditioning', 'LED TV'],
          isAvailable: true,
          image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
        }
      ]
    };

    saveHotels([approvedHotel, ...hotels]);
    saveApps(pendingApps.filter(app => app.id !== appId));
  };

  const handleRejectApplication = (appId: string) => {
    saveApps(pendingApps.filter(app => app.id !== appId));
  };

  const handleAddRoom = (hotelId: string, newRoom: Room) => {
    const updatedHotels = hotels.map(hotel => {
      if (hotel.id === hotelId) {
        return {
          ...hotel,
          rooms: [newRoom, ...hotel.rooms],
          pricePerNight: Math.min(hotel.pricePerNight, newRoom.price)
        };
      }
      return hotel;
    });
    saveHotels(updatedHotels);
  };

  const handleAddBooking = (newBooking: Booking) => {
    saveBookings([newBooking, ...bookings]);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });
    saveBookings(updated);
  };

  const handleSubmitTourApplication = (newApp: TourOperatorApplication) => {
    const updated = [newApp, ...pendingTourApps];
    saveTourApps(updated);
  };

  const handleApproveTourApplication = (appId: string) => {
    const targetApp = pendingTourApps.find(app => app.id === appId);
    if (!targetApp) return;

    const approvedOperator: TourOperator = {
      id: 'op-' + Math.random().toString(36).substr(2, 9),
      companyName: targetApp.companyName,
      tagline: targetApp.tagline || 'Explore Wildly',
      address: targetApp.address,
      logo: targetApp.logo || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=150&h=150&q=80',
      contactEmail: targetApp.contactEmail,
      contactPhone: targetApp.contactPhone,
      description: targetApp.description || 'Verified Professional Tour Operator listing premium domestic travel itineraries.',
      isApproved: true,
      rating: 5.0,
      reviewCount: 1,
      packages: []
    };

    saveTourOps([approvedOperator, ...tourOperators]);
    saveTourApps(pendingTourApps.filter(app => app.id !== appId));
  };

  const handleRejectTourApplication = (appId: string) => {
    saveTourApps(pendingTourApps.filter(app => app.id !== appId));
  };

  const handlePublishTourPackage = (operatorId: string, newPkg: TourPackage) => {
    const updatedOps = tourOperators.map(op => {
      if (op.id === operatorId) {
        return {
          ...op,
          packages: [newPkg, ...(op.packages || [])]
        };
      }
      return op;
    });
    saveTourOps(updatedOps);
  };

  const handleBookTourPackage = (newBooking: TourBooking) => {
    saveTourBookings([newBooking, ...tourBookings]);
  };

  const handleCancelTourBooking = (bookingId: string) => {
    const updated = tourBookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });
    saveTourBookings(updated);
  };

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setActivePage('explore');
    setTimeout(() => {
      document.getElementById('explore-view-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleTourSearch = (term: string) => {
    setTourSearchTerm(term);
    setActivePage('tours');
    setSelectedTourOperatorId(null);
  };

  const handleResetSearch = () => {
    setSearchParams(null);
    setHotelSearchTerm('');
  };

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setSelectedHotelId(null);
    setSelectedTourOperatorId(null);
    setPreSelectedRoomId(null);
  };

  const handleSelectDeal = (hotelId: string, roomId: string) => {
    setPreSelectedRoomId(roomId);
    setSelectedHotelId(hotelId);
  };

  return (
    <AppContext.Provider value={{
      hotels,
      pendingApps,
      bookings,
      currentUser,
      tourOperators,
      pendingTourApps,
      tourBookings,
      
      tourSearchTerm,
      hotelSearchTerm,
      categoryFilter,
      searchParams,
      
      activePage,
      selectedHotelId,
      selectedTourOperatorId,
      preSelectedRoomId,
      isAuthModalOpen,
      
      setTourSearchTerm,
      setHotelSearchTerm,
      setCategoryFilter,
      setSearchParams,
      setActivePage,
      setSelectedHotelId,
      setSelectedTourOperatorId,
      setPreSelectedRoomId,
      setIsAuthModalOpen,
      
      handleLoginSuccess,
      handleLogout,
      handleUpdateProfile,
      handleSubmitApplication,
      handleApproveApplication,
      handleRejectApplication,
      handleAddRoom,
      handleAddBooking,
      handleCancelBooking,
      handleSubmitTourApplication,
      handleApproveTourApplication,
      handleRejectTourApplication,
      handlePublishTourPackage,
      handleBookTourPackage,
      handleCancelTourBooking,
      handleSearch,
      handleTourSearch,
      handleResetSearch,
      handleNavigate,
      handleSelectDeal
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
