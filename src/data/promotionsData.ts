export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  banglaTitle: string;
  banglaSubtitle: string;
  shortDescription: string;
  fullDescription: string[];
  campaignPeriod: string;
  terms: string[];
  badge: string;
  imageUrl: string;
  type: 'hotel' | 'flight' | 'student' | 'tour';
  publishedDate: string;
  author: string;
  views: number;
}

export const promotionsData: Promotion[] = [
  {
    id: 'bkash-domestic',
    title: 'bKash Domestic Hotel & Resort Offer',
    subtitle: 'Get up to 20% discount on domestic hotels with bKash payment',
    banglaTitle: 'বিকাশ পেমেন্টে ডমেস্টিক হোটেল ও রিসোর্টে ২০% পর্যন্ত ডিসকাউন্ট',
    banglaSubtitle: 'দেশজুড়ে হোটেল বুকিংয়ে ইনস্ট্যান্ট ক্যাশব্যাক ও মূল্যছাড় অফার',
    shortDescription: 'বিকাশ অ্যাকাউন্ট দিয়ে পেমেন্ট করলেই দেশের শীর্ষস্থানীয় হোটেল ও রিসোর্টে উপভোগ করুন ইনস্ট্যান্ট ডিসকাউন্ট ও ক্যাশব্যাক অফার।',
    fullDescription: [
      'বিকাশ অ্যাকাউন্ট দিয়ে পেমেন্ট করলেই দেশের শীর্ষস্থানীয় হোটেল ও রিসোর্টে পেয়ে যান আকর্ষণীয় ডিসকাউন্ট। এই অফারের আওতায় আপনি কক্সবাজার, সিলেট, বান্দরবান, সাজেক ও কুয়াকাটার প্রিমিয়াম প্রপার্টিগুলোতে বিশেষ মূল্যছাড় উপভোগ করতে পারবেন।',
      'অফারটি উপভোগ করতে ট্রাভিলা প্ল্যাটফর্ম থেকে যেকোনো হোটেল বুক করুন এবং পেমেন্ট করার সময় বিকাশ সিলেক্ট করুন। ডিসকাউন্ট স্বয়ংক্রিয়ভাবে প্রযোজ্য হবে।'
    ],
    campaignPeriod: '১ জুলাই ২০২৬ - ৩১ আগস্ট ২০২৬',
    terms: [
      'ন্যূনতম বুকিং পরিমাণ ৩,০০০ টাকা।',
      'একজন গ্রাহক ক্যাম্পেইন চলাকালীন সর্বোচ্চ ২ বার এই ডিসকাউন্ট উপভোগ করতে পারবেন।',
      'অন্যান্য কোনো চলমান অফারের সাথে এটি যুক্ত হবে না।'
    ],
    badge: 'Hot Deal',
    imageUrl: 'https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=1200&q=80',
    type: 'hotel',
    publishedDate: '1 July 2026',
    author: 'Travila Promotions Team',
    views: 3420
  },
  {
    id: 'flight-summer-sale',
    title: 'Domestic Flight Summer Mega Sale',
    subtitle: 'Save big on all domestic airline routes across Bangladesh',
    banglaTitle: 'ডমেস্টিক ফ্লাইট সামার মেগা সেল ও আকর্ষণীয় ক্যাশব্যাক',
    banglaSubtitle: 'সকল অভ্যন্তরীণ রুটের ফ্লাইটে বিশেষ মূল্যছাড় এবং ফ্রি বেগেজ',
    shortDescription: 'ঢাকা থেকে চট্টগ্রাম, কক্সবাজার, সিলেট ও সৈয়দপুর রুটের ফ্লাইটে সেরা এয়ারফেয়ার এবং ফ্রি বেগেজ সুবিধা।',
    fullDescription: [
      'গ্রীষ্মকালীন ভ্রমণে অভ্যন্তরীণ ফ্লাইট টিকেটে বিশেষ মূল্যছাড় ঘোষণা করেছে ট্রাভিলা। বিমান বাংলাদেশ, ইউএস-বাংলা এবং নভোএয়ারের টিকিটে পাচ্ছেন আকর্ষণীয় ক্যাশব্যাক ও ডিসকাউন্ট।',
      'সহজেই আপনার পছন্দমতো রুট ও তারিখ নির্বাচন করে অনলাইনে বুকিং সম্পন্ন করুন।'
    ],
    campaignPeriod: '৫ জুলাই ২০২৬ - ২৫ জুলাই ২০২৬',
    terms: [
      'রিটার্ন টিকেট বুকিংয়ের ক্ষেত্রে অতিরিক্ত ৫% ডিসকাউন্ট প্রযোজ্য।',
      'টিকিট রিফান্ড ও ডেট চেঞ্জের ক্ষেত্রে বিমান সংস্থার স্ট্যান্ডার্ড পলিসি প্রযোজ্য হবে।'
    ],
    badge: 'Exclusive',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    type: 'flight',
    publishedDate: '3 July 2026',
    author: 'Aviation Desk',
    views: 2890
  },
  {
    id: 'student-fare',
    title: 'Special Student Fare & Extra Baggage',
    subtitle: 'Exclusive student discounts with 10kg extra baggage allowance',
    banglaTitle: 'স্টুডেন্ট স্পেশাল ফেয়ার ও অতিরিক্ত ১০ কেজি লাগেজ ফ্রি',
    banglaSubtitle: 'শিক্ষার্থীদের জন্য বিশেষ ভাড়া ও অতিরিক্ত বেগেজ সুবিধা',
    shortDescription: 'ভেরিফাইড শিক্ষার্থীদের জন্য অভ্যন্তরীণ ও আন্তর্জাতিক ফ্লাইটে বিশেষ ডিসকাউন্ট এবং অতিরিক্ত লাগেজ সুবিধা।',
    fullDescription: [
      'শিক্ষার্থীদের উচ্চশিক্ষা ও স্টাডি ট্যুরের সুবিধার্থে ট্রাভিলা নিয়ে এসেছে স্পেশাল স্টুডেন্ট ফেয়ার। বৈধ স্টুডেন্ট আইডি কার্ড দিয়ে ভেরিফিকেশন সম্পন্ন করলেই পাবেন বিশেষ ছাড়ে টিকিট।',
      'পাশাপাশি স্ট্যান্ডার্ড লাগেজের সাথে অতিরিক্ত ১০ কেজি চেক-ইন লাগেজ সম্পূর্ণ ফ্রি।'
    ],
    campaignPeriod: 'সার্বক্ষণিক প্রযোজ্য',
    terms: [
      'বুকিংয়ের সময় বৈধ স্টুডেন্ট আইডি কার্ড বা স্ট্যাটাস কপি আপলোড করতে হবে।',
      'বয়সসীমা ২৬ বছরের নিচে হতে হবে।'
    ],
    badge: 'Student Special',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    type: 'student',
    publishedDate: '28 June 2026',
    author: 'Student Travel Club',
    views: 4120
  },
  {
    id: 'coxs-bazar-escape',
    title: "Cox's Bazar 3N/4D Luxury Beach Escape",
    subtitle: '3 Nights 4 Days premium stay with breakfast & airport transfers',
    banglaTitle: "কক্সবাজার লাক্সারি বিচ এস্কেপ ৩ রাত ৪ দিন প্যাকেজ",
    banglaSubtitle: "ফ্রি ব্রেকফাস্ট ও এয়ারপোর্ট ট্রান্সফারসহ প্রিমিয়াম বিচ রিসোর্ট স্টে",
    shortDescription: "বিশ্বের দীর্ঘতম সমুদ্র সৈকতে প্রিমিয়াম ফাইভ-স্টার রিসোর্টে ৩ রাত ৪ দিনের হানিমুন ও ফ্যামিলি প্যাকেজ।",
    fullDescription: [
      "কক্সবাজারের সমুদ্র তীরবর্তী প্রিমিয়াম রিসোর্টে কাটান স্মরণীয় মুহূর্ত। প্যাকেজে অন্তর্ভুক্ত রয়েছে লাক্সারি রুম, প্রতিদিনের বুফে ব্রেকফাস্ট, এয়ারপোর্ট/বাস টার্মিনাল পিক-ড্রপ এবং সুইমিং পুল এক্সেস।",
      "পরিবার বা প্রিয়জনকে নিয়ে ঘুরে আসুন বিশ্বের দীর্ঘতম সমুদ্র সৈকত থেকে।"
    ],
    campaignPeriod: '১০ জুলাই ২০২৬ - ৩০ আগস্ট ২০২৬',
    terms: [
      'ন্যূনতম ২ জন অ্যাডাল্ট বুকিংয়ের জন্য প্রযোজ্য।',
      'বুকিং কনফার্মেশনের জন্য ৫০% অ্যাডভান্স পেমেন্ট বাধ্যতামূলক।'
    ],
    badge: 'Hot Deal',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    type: 'tour',
    publishedDate: '5 July 2026',
    author: 'Tour Operators Hub',
    views: 5210
  },
  {
    id: 'sylhet-adventure',
    title: 'Sylhet Wilderness & Tea Valley Adventure',
    subtitle: 'Explore Ratargul Swamp Forest, Bisnakandi & Sreemangal',
    banglaTitle: 'সিলেট সোয়াম্প ফরেস্ট ও চা বাগান অ্যাডভেঞ্চার প্যাকেজ',
    banglaSubtitle: 'রাতারগুল সোয়াম্প ফরেস্ট ও বিছনাকান্দি ডে ট্যুর উইথ রিসোর্ট',
    shortDescription: 'সবুজ পাহাড়, ঝর্ণা ও সোয়াম্প ফরেস্টের জাদুকরী সৌন্দর্য উপভোগ করতে এখনই বুক করুন সিলেটের বিশেষ প্যাকেজ।',
    fullDescription: [
      'সিলেটের রাতারগুল সোয়াম্প ফরেস্টের জলে নৌকা ভ্রমণ, বিছনাকান্দির পাথর ও স্বচ্ছ জলের ধারা এবং শ্রীমঙ্গলের সাত রঙের চা পাতা দেখার রোমাঞ্চকর অভিজ্ঞতা।',
      'অভিজ্ঞ গাইড, প্রাইভেট ট্রান্সপোর্ট এবং পাহাড়ি রিসোর্টে থাকার সুব্যবস্থা।'
    ],
    campaignPeriod: '১৫ জুলাই ২০২৬ - ১৫ সেপ্টেম্বর ২০২৬',
    terms: [
      'গ্রুপ সাইজ কমপক্ষে ৪ জন হলে বিশেষ ডিসকাউন্ট প্রযোজ্য।',
      'আবহাওয়া অনুকূল না থাকলে ইটারিনারিতে সামান্য পরিবর্তন হতে পারে।'
    ],
    badge: 'Exclusive',
    imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
    type: 'tour',
    publishedDate: '2 July 2026',
    author: 'Sylhet Explorer',
    views: 2190
  },
  {
    id: 'sajek-cloud-valley',
    title: 'Sajek Valley Cloud & Sunrise Tour 2N/3D',
    subtitle: 'Touch the clouds and experience indigenous culture in Sajek',
    banglaTitle: 'সাজেক ভ্যালি মেঘের রাজ্য ও সূর্যোদয় ট্যুর ৩ দিন ২ রাত',
    banglaSubtitle: 'পাহাড়ের চূড়ায় মেঘের সাথে মিতালি এবং ট্রাইবাল কটেজ স্টে',
    shortDescription: 'খাগড়াছড়ি ও সাজেক ভ্যালির রুইলুই পাড়ায় মেঘের রাজ্যে ৩ দিন ২ রাতের রোমাঞ্চকর ও আরামদায়ক ট্যুর প্যাকেজ।',
    fullDescription: [
      'পাহাড়ি কুয়াশা ও মেঘের হাতছানি দেখতে ঘুরে আসুন সাজেক ভ্যালি। কটেজ স্টে, জিপ রাইড (চাঁদের গাড়ি), ঐতিহ্যবাহী পাহাড়ি খাবার এবং গাইড সেবা অন্তর্ভুক্ত।',
      'প্রকৃতিপ্রেমীদের জন্য এটি অন্যতম সেরা একটি অভিজ্ঞতা।'
    ],
    campaignPeriod: '২০ জুলাই ২০২৬ - ৩০ সেপ্টেম্বর ২০২৬',
    terms: [
      'সেনাবাহিনীর এসকর্ট শিডিউল অনুযায়ী যাতায়াত করতে হবে।',
      'আইডি কার্ডের কপি সাবমিট করা বাধ্যতামূলক।'
    ],
    badge: 'Hot Deal',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    type: 'tour',
    publishedDate: '8 July 2026',
    author: 'Hill Track Adventure',
    views: 3840
  }
];
