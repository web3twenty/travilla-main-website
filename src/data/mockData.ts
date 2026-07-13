import { Hotel, TourOperator } from '../types';

export const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'The Palace Luxury Resort',
    address: 'Bahubal, Habiganj, Sylhet',
    mapUrl: 'https://maps.google.com/maps?q=The%20Palace%20Luxury%20Resort,%20Habiganj&t=&z=13&ie=UTF8&iwloc=&output=embed',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80'
    ],
    legalDocs: ['trade_license_2026.pdf', 'fire_safety_cert.pdf'],
    isApproved: true,
    rating: 4.9,
    reviewCount: 428,
    propertyType: 'Resort',
    pricePerNight: 12500,
    description: 'Nestled within lush tea gardens and pristine hills, The Palace Luxury Resort offers an enchanting escape. Experience a perfect blend of natural beauty and premium hospitality. Amenities include an infinity swimming pool, dynamic indoor theaters, private helipad, and exquisite fine dining options.',
    amenities: ['Swimming Pool', 'Free Wi-Fi', 'Fitness Center', 'Room Service', 'Private Parking', 'Kids Play Area'],
    rooms: [
      {
        id: 'h1-r1',
        name: 'Deluxe Hill View Room',
        price: 12500,
        maxGuests: 2,
        amenities: ['Hill-view Balcony', 'King Size Bed', 'Air Conditioning', 'LED TV', 'Mini Bar'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'h1-r2',
        name: 'Luxury Suite with Private Pool',
        price: 25000,
        discountPrice: 19999,
        offerTag: '20% OFF Summer Special',
        maxGuests: 4,
        amenities: ['Private Swimming Pool', 'Spacious Living Room', 'Private Garden', 'Bathtub', 'Smart Home Controls'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'h2',
    name: 'Sayeman Beach Resort',
    address: 'Marine Drive Road, Kolatoli, Cox\'s Bazar',
    mapUrl: 'https://maps.google.com/maps?q=Sayeman%20Beach%20Resort,%20Cox%27s%20Bazar&t=&z=13&ie=UTF8&iwloc=&output=embed',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80'
    ],
    legalDocs: ['cox_municipal_clearance.pdf', 'trade_noc_sayeman.pdf'],
    isApproved: true,
    rating: 4.8,
    reviewCount: 312,
    propertyType: 'Hotel',
    pricePerNight: 8500,
    description: 'Overlooking the vast blue waves of the Bay of Bengal, Sayeman Beach Resort is an iconic coastal retreat. Almost every room features stunning, unobstructed sunset views over the sea. Book today for legendary hospitality.',
    amenities: ['Ocean View Pool', 'Private Beach Access', 'Rooftop Restaurant', 'Free Wi-Fi', 'Airport Shuttle'],
    rooms: [
      {
        id: 'h2-r1',
        name: 'Ocean View Super Deluxe',
        price: 8500,
        maxGuests: 2,
        amenities: ['Ocean View', 'King Bed', 'Private Balcony', 'Premium Coffee Maker', 'Rain Shower'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'h2-r2',
        name: 'Panoramic Ocean Suite',
        price: 16000,
        discountPrice: 12800,
        offerTag: 'Exclusive Flash Deal',
        maxGuests: 3,
        amenities: ['180-Degree Ocean View', 'Private Lounge', 'Spacious Bathroom', 'Luxury Dining Table'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'h3',
    name: 'Meghalay Eco Resort',
    address: 'Ruilui Para, Sajek Valley, Rangamati',
    mapUrl: 'https://maps.google.com/maps?q=Sajek%20Valley,%20Rangamati&t=&z=13&ie=UTF8&iwloc=&output=embed',
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=600&q=80'
    ],
    legalDocs: ['hill_tracts_council_license.pdf'],
    isApproved: true,
    rating: 4.7,
    reviewCount: 185,
    propertyType: 'Eco-Lodge',
    pricePerNight: 5500,
    description: 'Perched high in the cloud-kissed Sajek Valley, this beautiful eco-resort is constructed entirely from natural wood and bamboo. Open your windows to touch the fluffy white clouds. Savor authentic tribal cuisine and enjoy peace.',
    amenities: ['Cloud View Balcony', 'Authentic Local Dining', 'Guided Tour Services', 'Free Spring Water', 'Barbecue Zone'],
    rooms: [
      {
        id: 'h3-r1',
        name: 'Cloud Facing Wooden Cottage',
        price: 5500,
        discountPrice: 4500,
        offerTag: 'Monsoon Special Deal',
        maxGuests: 2,
        amenities: ['Cloud View', 'Wooden Interior', 'Double Bed', 'Private Bathroom', 'Hot Water'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'h3-r2',
        name: 'Family Cloud Villa',
        price: 9000,
        maxGuests: 4,
        amenities: ['Extravagant Balcony', '2 Double Beds', 'Barbecue Setup', 'Outdoor Sitting Lounge'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'h4',
    name: 'Niladri Heaven Villa',
    address: 'Takerghat, Sreepur, Sunamganj',
    mapUrl: 'https://maps.google.com/maps?q=Takerghat,%20Sunamganj&t=&z=13&ie=UTF8&iwloc=&output=embed',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
    ],
    legalDocs: ['sylhet_tourism_noc.pdf'],
    isApproved: true,
    rating: 4.6,
    reviewCount: 94,
    propertyType: 'Villa',
    pricePerNight: 9500,
    description: 'Located right next to the crystal-clear waters of Niladri Lake (the Switzerland of Bengal). Gaze at limestone mountains reflecting off azure waters. This luxury villa offers the ultimate exclusive, highly private getaway.',
    amenities: ['Lake-view Deck', 'Private Chef Service', 'Campfire Area', 'Complimentary Kayaking', 'High-speed Wi-Fi'],
    rooms: [
      {
        id: 'h4-r1',
        name: 'Lake Side Premium Villa',
        price: 9500,
        discountPrice: 7999,
        offerTag: '15% OFF Weekday Escape',
        maxGuests: 3,
        amenities: ['Direct Lake View', 'King Bed + Extra Mattress', 'Luxury Bathtub', 'Smart TV', 'Chef-equipped Kitchen Access'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'h5',
    name: 'Bonalata Premium Apartment',
    address: 'Housing Estate Road, Sylhet Sadar, Sylhet',
    mapUrl: 'https://maps.google.com/maps?q=Sylhet%20City,%20Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80'
    ],
    legalDocs: ['sylhet_cc_trade.pdf'],
    isApproved: true,
    rating: 4.5,
    reviewCount: 76,
    propertyType: 'Apartment',
    pricePerNight: 4000,
    description: 'A beautifully furnished service apartment designed for families. Includes a fully-equipped kitchen, modern living room, and high-end home appliances. Located close to historical landmarks and the vibrant city center.',
    amenities: ['Fully-Equipped Kitchen', 'Washing Machine', '24/7 Security Guard', 'Free Wi-Fi', 'Air Conditioning'],
    rooms: [
      {
        id: 'h5-r1',
        name: '2-Bedroom Luxury Flat',
        price: 4000,
        maxGuests: 5,
        amenities: ['2 Premium Bedrooms', '2 Modern Bathrooms', 'Full Kitchen', 'Drawing & Dining Space', 'Spacious Balcony'],
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

export const PROPERTY_TYPES = [
  { label: 'All Categories', value: 'All' },
  { label: 'Resort', value: 'Resort' },
  { label: 'Hotel', value: 'Hotel' },
  { label: 'Eco-Lodge', value: 'Eco-Lodge' },
  { label: 'Villa', value: 'Villa' },
  { label: 'Apartment', value: 'Apartment' }
];

export const AMENITY_LIST = [
  'Swimming Pool',
  'Free Wi-Fi',
  'Rooftop Restaurant',
  'Private Beach Access',
  'Air Conditioning',
  'Fitness Center',
  'Kids Play Area',
  'Lake-view Deck',
  'Fully-Equipped Kitchen'
];

export const INITIAL_TOUR_OPERATORS: TourOperator[] = [
  {
    id: 'to1',
    companyName: 'Sylhet Adventure Club',
    tagline: 'Explore the Green Heaven of Bangladesh',
    address: 'Zindabazar, Sylhet',
    logo: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=150&h=150&q=80',
    contactEmail: 'info@sylhetadventure.com',
    contactPhone: '+8801712345678',
    description: 'We are Sylhet\'s premier adventure tour operator. Specialized in tea garden hiking, swamp forest boat trips, waterfall trekking, and tribal village experiences.',
    isApproved: true,
    rating: 4.9,
    reviewCount: 156,
    packages: [
      {
        id: 'tp1-1',
        title: 'Ratargul Swamp Forest & Bisnakandi Day Tour',
        duration: '1 Day',
        price: 3500,
        discountPrice: 2800,
        maxGroupSize: 10,
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
        description: 'Explore the only freshwater swamp forest in Bangladesh and bathe in the crystal-clear mountain streams of Bisnakandi. Includes traditional lunch, boat hires, tour guide, and AC transport.',
        itinerary: [
          '08:00 AM - Depart from Sylhet city',
          '09:30 AM - Reach Ratargul Swamp Forest & take a traditional wooden boat ride',
          '01:00 PM - Authentic Sylheti lunch with local fish and vhorta items',
          '02:30 PM - Journey to the limestone rocks and clear waters of Bisnakandi',
          '06:00 PM - Return to Sylhet and drop off'
        ],
        activities: ['Swamp Forest Boating', 'Mountain Stream Bathing', 'Sylheti Local Dining', 'Photography'],
        isAvailable: true,
        startLocation: 'Sylhet City'
      },
      {
        id: 'tp1-2',
        title: 'Sreemangal Tea Capital Exploration',
        duration: '2 Days, 1 Night',
        price: 7500,
        maxGroupSize: 6,
        image: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=800&q=80',
        description: 'Discover Sreemangal, the tea capital of Bangladesh. Walk through endless tea estates, spot wildlife in Lawachara National Park, visit tribal villages, and taste the famous 7-layer tea.',
        itinerary: [
          'Day 1: Travel to Sreemangal, visit scenic tea estates, and taste the iconic 7-layer tea at Nilkantha Cabin.',
          'Day 2: Morning trek in Lawachara Rainforest to spot gibbons, visit Monipuri tribal handloom village, and return.'
        ],
        activities: ['Rainforest Trekking', 'Tea Tasting', 'Cultural Village Visit', 'Cycling through Tea Gardens'],
        isAvailable: true,
        startLocation: 'Sreemangal'
      }
    ]
  },
  {
    id: 'to2',
    companyName: 'Himalayan & Coastal Escapes',
    tagline: 'From Sea to Peaks, We Guide Your Journey',
    address: 'Kolatoli Beach Road, Cox\'s Bazar',
    logo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=150&h=150&q=80',
    contactEmail: 'bookings@coastalescapes.com',
    contactPhone: '+8801812345679',
    description: 'We offer exceptional premium coastal tours in Cox\'s Bazar, Saint Martin\'s Island, and hill tract hiking in Bandarban. Travel with certified guides and premium logistics.',
    isApproved: true,
    rating: 4.8,
    reviewCount: 204,
    packages: [
      {
        id: 'tp2-1',
        title: 'Saint Martin\'s Coral Island Cruise & Stay',
        duration: '3 Days, 2 Nights',
        price: 12000,
        discountPrice: 9999,
        maxGroupSize: 12,
        image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80',
        description: 'A magical island getaway to Bangladesh\'s only coral island. Cruise on a luxury ship, stay in a beachfront resort, and witness breathtaking starry nights over the ocean.',
        itinerary: [
          'Day 1: Board the luxury cruise liner from Teknaf, reach Saint Martin\'s, check in, and enjoy beach relaxation.',
          'Day 2: Take a boat tour to Chera Dwip, experience coral spotting, and enjoy an evening beach barbecue dinner.',
          'Day 3: Sunrise beach walk, free shopping time, and return cruise back to Teknaf.'
        ],
        activities: ['Sea Cruise', 'Chera Dwip Boat Trip', 'Beach Barbecue', 'Snorkeling & Coral Spotting'],
        isAvailable: true,
        startLocation: 'Cox\'s Bazar / Teknaf'
      },
      {
        id: 'tp2-2',
        title: 'Bandarban Hill Tracks Adventure',
        duration: '3 Days, 2 Nights',
        price: 15000,
        maxGroupSize: 8,
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        description: 'Trek the beautiful trails of Bandarban. Visit Nilgiri Peak, explore mysterious Alutila Cave, take a boat trip down the scenic Sangu River, and visit indigenous villages.',
        itinerary: [
          'Day 1: Reach Bandarban, journey to Nilgiri Peak to touch the clouds, and overnight stay.',
          'Day 2: Thrilling boat safari through Sangu River Gorge and trekking to indigenous village.',
          'Day 3: Explore Alutila Cave and return journey.'
        ],
        activities: ['Hill Trekking', 'River Boat Safari', 'Cave Exploration', 'Tribal Interaction'],
        isAvailable: true,
        startLocation: 'Bandarban Town'
      }
    ]
  }
];

