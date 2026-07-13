import React, { useState } from 'react';
import { Star, MapPin, Tag, ArrowRight, Heart } from 'lucide-react';
import { Hotel } from '../types';

interface HotelCardProps {
  key?: string;
  hotel: Hotel;
  onSelect: (hotelId: string) => void;
}

export default function HotelCard({ hotel, onSelect }: HotelCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div
      id={`hotel-card-${hotel.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Property Image Cover */}
      <div 
        onClick={() => onSelect(hotel.id)}
        className="relative h-48 w-full overflow-hidden bg-slate-900 cursor-pointer"
      >
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

        {/* Category Badge */}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-md shadow-xs">
          <Tag className="h-2.5 w-2.5 text-emerald-400" />
          <span>{hotel.propertyType}</span>
        </span>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className={`absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-xs cursor-pointer ${
            isLiked ? 'bg-rose-500 text-white' : 'bg-slate-900/60 text-white hover:bg-slate-900/90'
          }`}
          aria-label="Save hotel"
        >
          <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Rating Badge Overlay */}
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 backdrop-blur-md px-2.5 py-1 text-xs font-black text-white shadow-md border border-slate-700/50">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
          <span>{hotel.rating}</span>
          <span className="text-slate-400 text-[10px] font-semibold">({hotel.reviewCount})</span>
        </div>
      </div>

      {/* Card Information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center gap-1 text-[11px] font-bold text-slate-400">
          <MapPin className="h-3 w-3 text-emerald-600 shrink-0" />
          <span className="truncate">{hotel.address}</span>
        </div>

        <h3 
          onClick={() => onSelect(hotel.id)}
          className="mb-2 text-base font-extrabold text-slate-900 hover:text-emerald-600 transition-colors leading-snug line-clamp-1 cursor-pointer hover:underline"
        >
          {hotel.name}
        </h3>

        <p className="mb-4 text-xs text-slate-500 line-clamp-2 leading-relaxed font-sans">
          {hotel.description}
        </p>

        {/* Selected Amenities List */}
        <div className="mb-4 flex flex-wrap gap-1">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <span
              key={idx}
              className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-100"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
              +{hotel.amenities.length - 3}
            </span>
          )}
        </div>

        {/* Pricing and Action */}
        <div className="mt-auto border-t border-slate-100 pt-3 flex items-center justify-between">
          <div>
            <span className="block text-[9px] uppercase font-bold tracking-wider text-slate-400">প্রতি রাত (Per Night)</span>
            <span className="text-base font-black text-emerald-600">
              ৳{formatPrice(hotel.pricePerNight)}
            </span>
          </div>

          <button
            id={`view-hotel-${hotel.id}`}
            onClick={() => onSelect(hotel.id)}
            className="flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-emerald-600 active:scale-95 cursor-pointer shadow-xs"
          >
            <span>বুক করুন</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

