export interface Room {
  id: string;
  name: string;
  price: number;
  maxGuests: number;
  amenities: string[];
  isAvailable: boolean;
  image: string;
  discountPrice?: number;
  offerTag?: string;
}

export interface Hotel {
  id: string;
  name: string;
  address: string;
  mapUrl: string;
  images: string[];
  legalDocs: string[];
  isApproved: boolean;
  rating: number;
  reviewCount: number;
  propertyType: string; // 'Resort' | 'Villa' | 'Apartment' | 'Eco-Lodge' | 'Hotel'
  pricePerNight: number;
  description: string;
  amenities: string[];
  rooms: Room[];
  ownerName?: string;
  ownerPhone?: string;
  hotelHotline?: string;
  hotelTin?: string;
  hotelVat?: string;
  checkInTime?: string;
  checkOutTime?: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  roomId: string;
  hotelName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  guestEmail: string;
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}

export interface HotelApplication {
  id: string;
  hotelName: string;
  address: string;
  mapUrl: string;
  propertyType: string;
  contactEmail: string;
  images: string[];
  legalDocs: string[];
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  ownerName?: string;
  ownerPhone?: string;
  hotelHotline?: string;
  hotelTin?: string;
  hotelVat?: string;
  checkInTime?: string;
  checkOutTime?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'traveler' | 'admin';
  phone?: string;
  address?: string;
  bio?: string;
  gender?: string;
  memberSince?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: number;
  discountPrice?: number;
  maxGroupSize: number;
  image: string;
  description: string;
  itinerary: string[];
  activities: string[];
  isAvailable: boolean;
  startLocation: string;
}

export interface TourOperator {
  id: string;
  companyName: string;
  tagline: string;
  address: string;
  logo: string;
  contactEmail: string;
  contactPhone: string;
  description: string;
  isApproved: boolean;
  rating: number;
  reviewCount: number;
  packages: TourPackage[];
}

export interface TourOperatorApplication {
  id: string;
  companyName: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  tagline: string;
  description: string;
  logo: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface TourBooking {
  id: string;
  operatorId: string;
  packageId: string;
  operatorName: string;
  packageTitle: string;
  tourDate: string;
  guestName: string;
  guestEmail: string;
  guestCount: number;
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}

export interface BookingReview {
  id: string;
  bookingId: string;
  targetId: string; // hotelId or operatorId
  targetType: 'hotel' | 'tour';
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  reviewDate: string;
  likes: number;
}
