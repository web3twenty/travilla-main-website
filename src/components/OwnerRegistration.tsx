import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, MapPin, Globe, Mail, Upload, FileText, CheckCircle2, 
  ArrowRight, ArrowLeft, Image as ImageIcon, ShieldCheck, DollarSign,
  User, Phone, PhoneCall, Fingerprint, Receipt, Clock 
} from 'lucide-react';
import { HotelApplication } from '../types';

interface OwnerRegistrationProps {
  onSubmitApplication: (app: HotelApplication) => void;
}

export default function OwnerRegistration({ onSubmitApplication }: OwnerRegistrationProps) {
  const [step, setStep] = useState(1);
  const [hotelName, setHotelName] = useState('');
  const [propertyType, setPropertyType] = useState('Resort');
  const [address, setAddress] = useState('');
  const [mapUrl, setMapUrl] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [basePrice, setBasePrice] = useState('7500');

  // New fields requested by user
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [hotelHotline, setHotelHotline] = useState('');
  const [hotelTin, setHotelTin] = useState('');
  const [hotelVat, setHotelVat] = useState('');
  const [checkInTime, setCheckInTime] = useState('14:00');
  const [checkOutTime, setCheckOutTime] = useState('12:00');

  // Step 2 Media & Legal States
  const [images, setImages] = useState<string[]>([]);
  const [legalDocs, setLegalDocs] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdAppId, setCreatedAppId] = useState('');

  // Drag and Drop simulation states
  const [dragActiveImages, setDragActiveImages] = useState(false);
  const [dragActiveDocs, setDragActiveDocs] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hotelName || !address || !mapUrl || !contactEmail || !ownerName || !ownerPhone || !hotelHotline || !hotelTin || !hotelVat) {
      alert('অনুগ্রহ করে সকল তারকাচিহ্নিত (*) তথ্য প্রদান করুন!');
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  // Simulated drop files
  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveImages(false);
    // Add realistic Unsplash travel URLs as simulated uploads
    const sampleImages = [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80'
    ];
    setImages(sampleImages);
  };

  const handleDocDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveDocs(false);
    setLegalDocs(['trade_license_2026_digital.pdf', 'vat_registration_cert.pdf']);
  };

  const selectPresetImages = () => {
    setImages([
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'
    ]);
  };

  const selectPresetDocs = () => {
    setLegalDocs(['trade_license_sreemangal_corp.pdf', 'fire_safety_noc_travila.pdf']);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0 || legalDocs.length === 0) {
      alert('Please upload at least 1 image and 1 legal document!');
      return;
    }

    const appId = 'APP-' + Math.floor(1000 + Math.random() * 9000);
    const newApplication: HotelApplication = {
      id: appId,
      hotelName,
      address,
      mapUrl: mapUrl.includes('embed') ? mapUrl : 'https://maps.google.com/maps?q=Sylhet,%20Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed',
      propertyType,
      contactEmail,
      images,
      legalDocs,
      submittedAt: new Date().toLocaleDateString('en-US'),
      status: 'pending',
      ownerName,
      ownerPhone,
      hotelHotline,
      hotelTin,
      hotelVat,
      checkInTime,
      checkOutTime,
    };

    onSubmitApplication(newApplication);
    setCreatedAppId(appId);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setStep(1);
    setHotelName('');
    setPropertyType('Resort');
    setAddress('');
    setMapUrl('');
    setContactEmail('');
    setImages([]);
    setLegalDocs([]);
    setIsSuccess(false);
    setOwnerName('');
    setOwnerPhone('');
    setHotelHotline('');
    setHotelTin('');
    setHotelVat('');
    setCheckInTime('14:00');
    setCheckOutTime('12:00');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Title Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
          Register Your Hotel or Resort
        </h1>
        <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          List your property with Travila and open your rooms for real-time bookings to thousands of travelers.
        </p>
      </div>

      {/* Progress Stepper indicators */}
      <div className="mb-8 flex items-center justify-center gap-4 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
            step === 1 || isSuccess ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
          }`}>
            1
          </span>
          <span className="text-xs font-bold text-slate-700">Basic Information</span>
        </div>
        <div className="h-0.5 w-12 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
            step === 2 && !isSuccess ? 'bg-emerald-600 text-white' : isSuccess ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
          }`}>
            2
          </span>
          <span className="text-xs font-bold text-slate-700">Media & Legal Files</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          /* Submission Success State Page */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-xl space-y-6"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-10 w-10 animate-pulse-slow" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">Application Submitted Successfully!</h2>
              <p className="mt-2 text-xs text-slate-400">Application Reference ID: <span className="font-mono font-bold text-slate-600">{createdAppId}</span></p>
            </div>

            <div className="max-w-md mx-auto bg-slate-50 rounded-2xl p-5 text-left border border-slate-100 text-sm space-y-3">
              <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2">Next Steps & What to Expect:</h4>
              <p className="text-slate-600 leading-relaxed text-xs">
                1. Our admin team will review your uploaded trade license, legal files, and room images.
              </p>
              <p className="text-slate-600 leading-relaxed text-xs">
                2. Once approved, you will gain access to your Partner Dashboard and your property will instantly go live on the main Travila homepage.
              </p>
              <div className="mt-4 rounded-xl bg-teal-50 p-3 border border-teal-100">
                <span className="block text-xs font-bold text-teal-800">💡 Demo Testing Tip:</span>
                <span className="block text-[11px] text-teal-700 mt-1 leading-relaxed">
                  Open the <span className="font-bold">"Simulation Controller (Demo)"</span> panel in the bottom-right of the screen to approve your application instantly and see your property go live in real-time!
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button
                id="btn-register-another"
                onClick={handleReset}
                className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 font-bold text-xs py-3 px-6 transition-all cursor-pointer"
              >
                Register Another Property
              </button>
            </div>
          </motion.div>
        ) : step === 1 ? (
          /* Step 1 Form Initial Details */
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="rounded-3xl border border-slate-100 bg-white p-6 md:p-10 shadow-lg"
          >
            <form onSubmit={handleNext} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Hotel Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Hotel or Resort Name *</label>
                  <div className="relative">
                    <Building2 className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-hotel-name"
                      type="text"
                      placeholder="e.g., Grand Palace Eco Resort"
                      value={hotelName}
                      onChange={(e) => setHotelName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Property Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Property Type *</label>
                  <select
                    id="owner-prop-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-3 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="Resort">Resort</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Eco-Lodge">Eco-Lodge</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                  </select>
                </div>

                {/* Contact Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Official Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-email"
                      type="email"
                      placeholder="business@resortname.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Address Input */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Full Address *</label>
                  <div className="relative">
                    <MapPin className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-address"
                      type="text"
                      placeholder="Holding number, street address, area, district"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Google Map Url embed link */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Google Maps Link (or Embed URL) *</label>
                  <div className="relative">
                    <Globe className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-map-url"
                      type="url"
                      placeholder="https://maps.google.com/maps?..."
                      value={mapUrl}
                      onChange={(e) => setMapUrl(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  <span className="block mt-1.5 text-[10px] text-slate-400">
                    * Provide your property's Google Map location so clients can easily locate you.
                  </span>
                </div>

                {/* Base price per night */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Starting Price per Night (BDT) *</label>
                  <div className="relative">
                    <DollarSign className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-base-price"
                      type="number"
                      placeholder="e.g. 7500"
                      value={basePrice}
                      onChange={(e) => setBasePrice(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Section: Owner & Legal Identity */}
                <div className="sm:col-span-2 pt-4 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-1">
                    <User className="h-4 w-4 text-emerald-600" />
                    <span>Owner & Legal Identity / মালিকানার বিবরণ</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Please provide the registered owner's official details and tax certificates.</p>
                </div>

                {/* Hotel Owner Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Hotel Owner Name *</label>
                  <div className="relative">
                    <User className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-name"
                      type="text"
                      placeholder="e.g., Alhaj M.A. Rahman"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Owner Phone Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Owner Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="owner-phone"
                      type="tel"
                      placeholder="e.g., +880 1712-345678"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Hotel TIN */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Hotel TIN Number *</label>
                  <div className="relative">
                    <Fingerprint className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="hotel-tin"
                      type="text"
                      placeholder="12-digit Taxpayer ID, e.g., 349182048591"
                      value={hotelTin}
                      onChange={(e) => setHotelTin(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Hotel VAT */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Hotel VAT Registration *</label>
                  <div className="relative">
                    <Receipt className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="hotel-vat"
                      type="text"
                      placeholder="BIN / VAT ID, e.g., 001928475-0201"
                      value={hotelVat}
                      onChange={(e) => setHotelVat(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Section: Hotel Operations & Policies */}
                <div className="sm:col-span-2 pt-4 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-emerald-600" />
                    <span>Operations & Contact Policies / অপারেশনাল নীতিমালা</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Specify front-desk helpline and standard check-in/out schedules.</p>
                </div>

                {/* Hotel Hotline */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Hotel Hotline Number *</label>
                  <div className="relative">
                    <PhoneCall className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="hotel-hotline"
                      type="tel"
                      placeholder="e.g., +880 9612-112233"
                      value={hotelHotline}
                      onChange={(e) => setHotelHotline(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Empty block for spacing balance */}
                <div className="hidden sm:block"></div>

                {/* Standard Check-in Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Standard Check-in Time *</label>
                  <div className="relative">
                    <Clock className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <select
                      id="hotel-checkin"
                      value={checkInTime}
                      onChange={(e) => setCheckInTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM (Noon)</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM (Standard)</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Standard Check-out Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Standard Check-out Time *</label>
                  <div className="relative">
                    <Clock className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <select
                      id="hotel-checkout"
                      value={checkOutTime}
                      onChange={(e) => setCheckOutTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM (Noon - Standard)</option>
                      <option value="13:00">01:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  id="owner-next-step-btn"
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold py-3 px-6 transition-all text-xs cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          /* Step 2 Form Media & Legal Attachments */
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-3xl border border-slate-100 bg-white p-6 md:p-10 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Image Drag and Drop */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-3">Property Images (At least 1) *</label>
                <div
                  id="dropzone-images"
                  onDragOver={(e) => { e.preventDefault(); setDragActiveImages(true); }}
                  onDragLeave={() => setDragActiveImages(false)}
                  onDrop={handleImageDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                    dragActiveImages ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                  onClick={selectPresetImages}
                >
                  <Upload className="h-10 w-10 text-slate-400 mb-3" />
                  <p className="text-sm font-semibold text-slate-700">Drag & drop images here or click to select files</p>
                  <p className="text-xs text-slate-400 mt-1">Supports JPG, PNG format (Max 10MB)</p>

                  {images.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      {images.map((img, idx) => (
                        <div key={idx} className="relative h-14 w-20 rounded-lg overflow-hidden border border-slate-100">
                          <img src={img} alt={`Preview ${idx}`} className="h-full w-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Legal documents Drag and Drop */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-3">Required Legal Documents (Trade License, etc.) *</label>
                <div
                  id="dropzone-docs"
                  onDragOver={(e) => { e.preventDefault(); setDragActiveDocs(true); }}
                  onDragLeave={() => setDragActiveDocs(false)}
                  onDrop={handleDocDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                    dragActiveDocs ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                  onClick={selectPresetDocs}
                >
                  <FileText className="h-10 w-10 text-slate-400 mb-3" />
                  <p className="text-sm font-semibold text-slate-700">Drag & drop Trade License or official files here</p>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX format (Max 15MB)</p>

                  {legalDocs.length > 0 && (
                    <div className="mt-4 flex flex-col gap-1.5 items-center w-full max-w-sm">
                      {legalDocs.map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-2 rounded-xl bg-slate-100 py-1.5 px-3 w-full text-xs text-slate-700 font-semibold border border-slate-200">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span className="truncate">{doc}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation Back and Submit */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  id="owner-prev-step-btn"
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-6 transition-all text-xs cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous Step</span>
                </button>

                <button
                  id="owner-submit-app-btn"
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 transition-all text-xs shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Submit Application</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
