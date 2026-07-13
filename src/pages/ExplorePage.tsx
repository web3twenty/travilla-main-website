import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROPERTY_TYPES } from '../data/mockData';
import HotelCard from '../components/HotelCard';

export const ExplorePage: React.FC = () => {
  const {
    hotels,
    searchParams,
    hotelSearchTerm,
    setHotelSearchTerm,
    categoryFilter,
    setCategoryFilter,
    handleResetSearch,
    setSelectedHotelId
  } = useApp();

  // Filter hotels based on current selection and searches
  const filteredHotels = hotels.filter((hotel) => {
    // 1. Property Type category filter
    if (categoryFilter !== 'All' && hotel.propertyType !== categoryFilter) {
      return false;
    }

    // 2. Destination matching
    if (searchParams?.destination) {
      const q = searchParams.destination.toLowerCase();
      const matchName = hotel.name.toLowerCase().includes(q);
      const matchAddr = hotel.address.toLowerCase().includes(q);
      if (!matchName && !matchAddr) {
        return false;
      }
    }

    // 3. Search term matching (fuzzy match on name, address, amenities, and rooms)
    if (hotelSearchTerm.trim() !== '') {
      const term = hotelSearchTerm.toLowerCase();
      const matchName = hotel.name.toLowerCase().includes(term);
      const matchAddr = hotel.address.toLowerCase().includes(term);
      const matchDesc = hotel.description.toLowerCase().includes(term);
      const matchAmenity = hotel.amenities.some((a) => a.toLowerCase().includes(term));
      const matchRoom = hotel.rooms.some(
        (r) =>
          r.name.toLowerCase().includes(term) ||
          r.amenities.some((ra) => ra.toLowerCase().includes(term))
      );

      if (!matchName && !matchAddr && !matchDesc && !matchAmenity && !matchRoom) {
        return false;
      }
    }

    return true;
  });

  return (
    <div id="explore-view-section" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Hotel & Resort Explorer</h1>
          <p className="mt-1 text-xs text-slate-400">
            {searchParams
              ? `Destination: ${searchParams.destination || 'All'} | Guests: ${searchParams.guests} guests`
              : 'Filter and find your perfect stay with live availability'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Dedicated Hotel Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={hotelSearchTerm}
              onChange={(e) => setHotelSearchTerm(e.target.value)}
              placeholder="Search hotel name, room, amenities..."
              className="w-full pl-9 pr-8 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-all shadow-xs"
            />
            {hotelSearchTerm && (
              <button
                onClick={() => setHotelSearchTerm('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs font-bold leading-none"
              >
                ✕
              </button>
            )}
          </div>

          <select
            id="explore-category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white py-2 px-4 text-xs font-semibold text-slate-700 cursor-pointer w-full sm:w-auto shadow-xs"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          {(searchParams || hotelSearchTerm) && (
            <button
              id="btn-clear-search"
              onClick={handleResetSearch}
              className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 cursor-pointer whitespace-nowrap shrink-0 w-full sm:w-auto shadow-xs"
            >
              Reset Search
            </button>
          )}
        </div>
      </div>

      {filteredHotels.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400">
          Sorry! No approved hotels found matching your destination or filters at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onSelect={(id) => setSelectedHotelId(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
