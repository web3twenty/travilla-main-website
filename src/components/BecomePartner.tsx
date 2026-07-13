import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Compass, ArrowLeft, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { HotelApplication, TourOperatorApplication } from '../types';
import OwnerRegistration from './OwnerRegistration';
import TourOperatorRegistration from './TourOperatorRegistration';

interface BecomePartnerProps {
  onSubmitHotelApplication: (app: HotelApplication) => void;
  onSubmitTourApplication: (app: TourOperatorApplication) => void;
  initialSelectedType?: 'hotel' | 'tour' | null;
}

export default function BecomePartner({
  onSubmitHotelApplication,
  onSubmitTourApplication,
  initialSelectedType = null
}: BecomePartnerProps) {
  const [selectedType, setSelectedType] = useState<'hotel' | 'tour' | null>(initialSelectedType);

  const handleBackToChoice = () => {
    setSelectedType(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {selectedType === null ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-10"
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold tracking-wider text-emerald-600 uppercase">
              <span>Partner Program / পার্টনার প্রোগ্রাম</span>
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Grow Your Business with Travila
            </h1>
            <p className="text-sm text-slate-500">
              Choose your business type below to register and list your premium services for thousands of travelers in Bangladesh.
            </p>
          </div>

          {/* Dual Options Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-4">
            {/* Card 1: Hotel / Resort */}
            <div
              onClick={() => setSelectedType('hotel')}
              className="group cursor-pointer rounded-3xl border border-slate-100 bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 -mr-6 -mt-6 h-32 w-32 rounded-full bg-emerald-50 opacity-50 group-hover:scale-125 transition-transform duration-500" />
              
              <div className="space-y-6 relative z-10">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <Building2 className="h-7 w-7" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span>Hotel & Resort Partner</span>
                    <span className="text-xs font-normal text-slate-400 font-sans">(হোটেল ও রিসোর্ট)</span>
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    List your boutique hotel, premium cottage, or luxury resort. Provide direct room availability, custom booking rules, and showcase verified rooms.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                <div className="text-xs font-semibold text-slate-400">Direct booking commission: <span className="text-emerald-600 font-bold">0% (First 6 months)</span></div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 group-hover:translate-x-1.5 transition-transform">
                  <span>List Property</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Card 2: Tour Operator */}
            <div
              onClick={() => setSelectedType('tour')}
              className="group cursor-pointer rounded-3xl border border-slate-100 bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 -mr-6 -mt-6 h-32 w-32 rounded-full bg-teal-50 opacity-50 group-hover:scale-125 transition-transform duration-500" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                  <Compass className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <span>Tour Operator Partner</span>
                    <span className="text-xs font-normal text-slate-400 font-sans">(ট্যুর এজেন্সি)</span>
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    Register your eco-tourism agency or guided treks license. Publish customizable tour packages, local expeditions, and schedule guided trips instantly.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                <div className="text-xs font-semibold text-slate-400">Verification response: <span className="text-teal-600 font-bold">Within 24 Hours</span></div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 group-hover:translate-x-1.5 transition-transform">
                  <span>Register Licence</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQ info */}
          <div className="max-w-xl mx-auto rounded-2xl border border-slate-100 bg-slate-50/50 p-5 flex items-start gap-3">
            <HelpCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-500 leading-relaxed">
              <span className="font-bold text-slate-700 block mb-1">What happens after registration?</span>
              Once submitted, our admin panel instantly queues your application. Our legal verification desk audits your licensing info within hours. Upon approval, you can list rooms or tours in real-time.
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Back Action Button */}
          <button
            onClick={handleBackToChoice}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 px-4 transition-all shadow-xs cursor-pointer mb-2"
          >
            <ArrowLeft className="h-4 w-4 text-slate-500" />
            <span>← Back to Business Selection / বিকল্পগুলিতে ফিরে যান</span>
          </button>

          {/* Forms */}
          {selectedType === 'hotel' ? (
            <OwnerRegistration onSubmitApplication={onSubmitHotelApplication} />
          ) : (
            <TourOperatorRegistration onSubmitApplication={onSubmitTourApplication} />
          )}
        </div>
      )}
    </div>
  );
}
