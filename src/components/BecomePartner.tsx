import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Compass, ArrowLeft, ArrowRight, ShieldCheck, HelpCircle, CheckCircle2, Zap, Sparkles } from 'lucide-react';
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {selectedType === null ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-black tracking-wider text-emerald-600 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Partner Program & Pricing</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Grow Your Business with Travila
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Explore our transparent hotel management subscription packages below and register your property or tour agency with a 14-day free trial.
            </p>
          </div>

          {/* Highlighted 'What happens after registration?' Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 p-5 sm:p-6 text-white shadow-lg border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4" />
                <span>What happens after registration?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                Once submitted, your application is queued instantly. Our verification desk audits your licensing info within hours. Upon approval, you can list rooms or tours in real-time.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-300">
                <Zap className="h-3.5 w-3.5" />
                <span>14 Days Free Trial</span>
              </span>
            </div>
          </div>

          {/* Two-column layout for Hotel Management Packages (Left) and Tour Operator Registration (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Hotel Management Packages */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200/80 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">Hotels & Resorts</span>
                    <h2 className="text-lg font-black text-slate-900 mt-1">Hotel Management Packages</h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Package 1: Standard (15 Rooms) */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Standard Plan</span>
                          <h3 className="text-base font-black text-slate-900">15 Rooms Package</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-black text-emerald-600">৳2,000</div>
                          <div className="text-[10px] text-slate-400">/ month</div>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Ideal for boutique hotels & cottages. Manage up to 15 rooms in real-time with instant booking alerts.
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100">
                      <button
                        onClick={() => setSelectedType('hotel')}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-2.5 rounded-lg text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Choose 15-Room Package & Register</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Package 2: Professional (30 Rooms) */}
                  <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white border border-emerald-500 rounded-xl p-4 shadow-md relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-bl-md">
                      Popular
                    </div>

                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Professional Plan</span>
                          <h3 className="text-base font-black text-white">30 Rooms Package</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-black text-emerald-400">৳4,000</div>
                          <div className="text-[10px] text-slate-400">/ month</div>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Designed for resorts and larger hotels. Complete Hotel Management Suite (POS, Billing & Inventory).
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/10 relative z-10">
                      <button
                        onClick={() => setSelectedType('hotel')}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-2.5 rounded-lg text-xs transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Choose 30-Room Package & Register</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Tour Operator Registration Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-gradient-to-br from-teal-50 via-emerald-50/30 to-white p-5 sm:p-6 rounded-2xl border border-teal-200 shadow-sm space-y-4 sticky top-20">
                <div className="space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-teal-600 bg-teal-100 px-2.5 py-0.5 rounded-full border border-teal-200">Tour Agencies & Guides</span>
                  <h2 className="text-lg font-black text-slate-900">Tour Operator Registration</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Register your eco-tourism agency or guided treks license. Publish customizable tour packages, local expeditions, and schedule guided trips instantly with 14-day free trial and dummy package support.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-teal-100 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                    <span>Dummy tour package creation & scheduling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                    <span>14-day free trial for all agency features</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                    <span>Verification response within 24 hours</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setSelectedType('tour')}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-3 px-5 rounded-xl text-xs shadow-md shadow-teal-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Compass className="h-4 w-4" />
                    <span>Register Tour Agency Free</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="rounded-xl border border-teal-100 bg-white p-3 flex items-start gap-2.5">
                  <HelpCircle className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <div className="text-[10px] text-slate-500 leading-relaxed">
                    <span className="font-bold text-slate-700 block">Need custom agency setup?</span>
                    Contact hotline: <span className="font-bold text-slate-900">+880 1685-720308</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {/* Back Action Button */}
          <button
            onClick={handleBackToChoice}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-2 px-3.5 transition-all shadow-xs cursor-pointer mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-slate-500" />
            <span>Back to Business Selection</span>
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

