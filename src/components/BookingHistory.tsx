import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, ShieldCheck, Printer, Trash2, Ban, Compass, Users } from 'lucide-react';
import { Booking, TourBooking } from '../types';

interface BookingHistoryProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  tourBookings: TourBooking[];
  onCancelTourBooking: (bookingId: string) => void;
}

export default function BookingHistory({
  bookings,
  onCancelBooking,
  tourBookings = [],
  onCancelTourBooking
}: BookingHistoryProps) {
  const [activeSubTab, setActiveSubTab] = useState<'hotels' | 'tours'>('hotels');

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight sm:text-3xl">
          My Bookings & Travel History
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          View details of all hotel stays and booked tour packages made through your Travila account.
        </p>
      </div>

      {/* Booking Tabs */}
      <div className="flex border-b border-slate-200 mb-6 bg-white rounded-xl p-1 shadow-xs max-w-md">
        <button
          onClick={() => setActiveSubTab('hotels')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'hotels'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🏨 Hotel Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setActiveSubTab('tours')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'tours'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🧭 Tour Bookings ({tourBookings.length})
        </button>
      </div>

      {activeSubTab === 'hotels' ? (
        bookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
            <Calendar className="mx-auto h-12 w-12 text-slate-300 mb-4 animate-pulse" />
            <h3 className="text-lg font-bold text-slate-700">No hotel booking records found!</h3>
            <p className="mt-1 text-sm text-slate-400">
              Visit our find hotels section to find and book the perfect property for your next vacation.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in"
              >
                {/* Left Column Booking Info */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-mono font-bold text-slate-600">
                      ID: {booking.id}
                    </span>
                    <span className="text-[11px] text-slate-400 font-sans font-medium">
                      Booked On: {booking.bookingDate}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase ${
                        booking.status === 'confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-red-50 text-red-700 border border-red-100'
                      }`}
                    >
                      {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800">{booking.hotelName}</h3>
                  <p className="text-sm font-semibold text-emerald-600">{booking.roomName}</p>

                  <div className="grid grid-cols-2 gap-4 text-xs text-slate-500 pt-1">
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold uppercase">Check-In</span>
                      <span className="font-semibold text-slate-700">{booking.checkIn}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold uppercase">Check-Out</span>
                      <span className="font-semibold text-slate-700">{booking.checkOut}</span>
                    </div>
                  </div>
                </div>

                {/* Right Column Pricing & Action CTA */}
                <div className="flex md:flex-col items-end justify-between w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-4 md:pt-0 gap-3">
                  <div className="md:text-right">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase">Total Price</span>
                    <span className="text-xl font-black text-slate-800">
                      ৳{formatPrice(booking.totalPrice)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id={`print-invoice-${booking.id}`}
                      onClick={() => window.print()}
                      className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 p-2.5 text-slate-600 transition-colors cursor-pointer"
                      title="Download Invoice"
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
            ))}
          </div>
        )
      ) : (
        tourBookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
            <Compass className="mx-auto h-12 w-12 text-slate-300 mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-slate-700">No tour booking records found!</h3>
            <p className="mt-1 text-sm text-slate-400">
              Check out our tour operator deals in Find Tours to schedule an incredible sightseeing pack!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {tourBookings.map((tBooking) => (
              <div
                key={tBooking.id}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in"
              >
                {/* Left Column Booking Info */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-mono font-bold text-emerald-700 border border-emerald-100">
                      TOUR ID: {tBooking.id}
                    </span>
                    <span className="text-[11px] text-slate-400 font-sans font-medium">
                      Booked On: {tBooking.bookingDate}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase ${
                        tBooking.status === 'confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-red-50 text-red-700 border border-red-100'
                      }`}
                    >
                      {tBooking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800">{tBooking.packageTitle}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                    <span>Organized by: </span>
                    <span className="text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">{tBooking.operatorName}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs text-slate-500 pt-1">
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold uppercase">Tour Date</span>
                      <span className="font-semibold text-slate-700">{tBooking.tourDate}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold uppercase">Travelers Count</span>
                      <span className="font-semibold text-slate-700 flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {tBooking.guestCount} Travelers
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column Pricing & Action CTA */}
                <div className="flex md:flex-col items-end justify-between w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-4 md:pt-0 gap-3">
                  <div className="md:text-right">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase">Total Bill (BDT)</span>
                    <span className="text-xl font-black text-slate-800 font-mono">
                      ৳{formatPrice(tBooking.totalPrice)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id={`print-tour-invoice-${tBooking.id}`}
                      onClick={() => window.print()}
                      className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 p-2.5 text-slate-600 transition-colors cursor-pointer"
                      title="Download Invoice"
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
            ))}
          </div>
        )
      )}
    </div>
  );
}
