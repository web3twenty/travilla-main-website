import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, MapPin, Mail, Phone, Upload, FileText, CheckCircle2, ArrowRight, ArrowLeft, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { TourOperatorApplication } from '../types';

interface TourOperatorRegistrationProps {
  onSubmitApplication: (app: TourOperatorApplication) => void;
}

export default function TourOperatorRegistration({ onSubmitApplication }: TourOperatorRegistrationProps) {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [tagline, setTagline] = useState('');
  const [address, setAddress] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [description, setDescription] = useState('');

  // Step 2 Media & Legal States
  const [logo, setLogo] = useState('');
  const [legalDocs, setLegalDocs] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdAppId, setCreatedAppId] = useState('');

  // Drag and Drop simulation states
  const [dragActiveLogo, setDragActiveLogo] = useState(false);
  const [dragActiveDocs, setDragActiveDocs] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !tagline || !address || !contactEmail || !contactPhone || !description) {
      alert('Please provide all required information!');
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  // Simulated drop files
  const handleLogoDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveLogo(false);
    setLogo('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=150&h=150&q=80');
  };

  const handleDocDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActiveDocs(false);
    setLegalDocs(['trade_license_tour_operator_2026.pdf', 'bangladesh_tourism_board_certificate.pdf']);
  };

  const selectPresetLogo = () => {
    setLogo('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=150&h=150&q=80');
  };

  const selectPresetDocs = () => {
    setLegalDocs(['trade_license_sylhet_adventures.pdf', 'parjatan_registration_cert.pdf']);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logo || legalDocs.length === 0) {
      alert('Please upload a company logo and at least 1 legal document!');
      return;
    }

    const appId = 'TOUR-APP-' + Math.floor(1000 + Math.random() * 9000);
    const newApplication: TourOperatorApplication = {
      id: appId,
      companyName,
      address,
      contactEmail,
      contactPhone,
      tagline,
      description,
      logo,
      submittedAt: new Date().toLocaleDateString('en-US'),
      status: 'pending'
    };

    onSubmitApplication(newApplication);
    setCreatedAppId(appId);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setStep(1);
    setCompanyName('');
    setTagline('');
    setAddress('');
    setContactEmail('');
    setContactPhone('');
    setDescription('');
    setLogo('');
    setLegalDocs([]);
    setIsSuccess(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Title Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
          Register Your Tour Agency
        </h1>
        <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Partner with Travila as an approved Tour Operator and sell custom vacation packages directly to hundreds of daily travelers.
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
          /* Submission Success State */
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
              <h2 className="text-2xl font-bold text-slate-900">Agency Application Submitted!</h2>
              <p className="mt-2 text-xs text-slate-400">Application Reference ID: <span className="font-mono font-bold text-slate-600">{createdAppId}</span></p>
            </div>

            <div className="max-w-md mx-auto bg-slate-50 rounded-2xl p-5 text-left border border-slate-100 text-sm space-y-3">
              <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2">What happens next:</h4>
              <p className="text-slate-600 leading-relaxed text-xs">
                1. Our safety department verifies your Tour Agency Trade License and Tour Operation Permit.
              </p>
              <p className="text-slate-600 leading-relaxed text-xs">
                2. Once approved, you can log in to list custom tour itineraries and receive instant customer bookings.
              </p>
              <div className="mt-4 rounded-xl bg-teal-50 p-3 border border-teal-100">
                <span className="block text-xs font-bold text-teal-800">💡 Instant Verification for Demo:</span>
                <span className="block text-[11px] text-teal-700 mt-1 leading-relaxed">
                  Toggle the <span className="font-bold">"Simulation Controller (Demo)"</span> in the bottom-right corner to approve your tour operator license instantly!
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button
                id="btn-register-another-agency"
                onClick={handleReset}
                className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 font-bold text-xs py-3 px-6 transition-all cursor-pointer"
              >
                Submit Another Application
              </button>
            </div>
          </motion.div>
        ) : step === 1 ? (
          /* Step 1: Basic Tour Agency Information Form */
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="rounded-3xl border border-slate-100 bg-white p-6 md:p-10 shadow-lg"
          >
            <form onSubmit={handleNext} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Company Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Tour Company / Agency Name *</label>
                  <div className="relative">
                    <Building2 className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tour-company-name"
                      type="text"
                      placeholder="e.g., Bengal Outdoors Tour Operator Ltd"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Tagline */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Company Tagline / Slogan *</label>
                  <input
                    id="tour-tagline"
                    type="text"
                    placeholder="e.g., Your Local Guide to Pristine Wilderness"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-3 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    required
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Agency Support Email *</label>
                  <div className="relative">
                    <Mail className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tour-email"
                      type="email"
                      placeholder="support@bengaloutdoors.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Phone number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Contact Hotline Number *</label>
                  <div className="relative">
                    <Phone className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tour-phone"
                      type="text"
                      placeholder="+88017XXXXXXXX"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Headquarters Address *</label>
                  <div className="relative">
                    <MapPin className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tour-address"
                      type="text"
                      placeholder="e.g., Level 4, Aqua Tower, Mirpur Road, Dhaka"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">About Your Agency & Tour Styles *</label>
                  <textarea
                    id="tour-desc"
                    rows={4}
                    placeholder="Describe your tour operators expertise, what type of packages you guide, safety precautions, and company history..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-3 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  id="tour-next-step-btn"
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
          /* Step 2: Upload Files & Verification Documents */
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-3xl border border-slate-100 bg-white p-6 md:p-10 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Agency Logo */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-3">Agency Brand Logo *</label>
                <div
                  id="dropzone-logo"
                  onDragOver={(e) => { e.preventDefault(); setDragActiveLogo(true); }}
                  onDragLeave={() => setDragActiveLogo(false)}
                  onDrop={handleLogoDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                    dragActiveLogo ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                  onClick={selectPresetLogo}
                >
                  <Upload className="h-8 w-8 text-slate-400 mb-2" />
                  <p className="text-xs font-bold text-slate-700">Drag & drop logo here or click to simulate upload</p>

                  {logo && (
                    <div className="mt-3 relative h-16 w-16 rounded-full overflow-hidden border border-slate-200 shadow-md">
                      <img src={logo} alt="Brand Logo Preview" className="h-full w-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* Legal Documents */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-3">Required Tour Operator Permits (Trade License / BTB Cert) *</label>
                <div
                  id="dropzone-tour-docs"
                  onDragOver={(e) => { e.preventDefault(); setDragActiveDocs(true); }}
                  onDragLeave={() => setDragActiveDocs(false)}
                  onDrop={handleDocDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                    dragActiveDocs ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                  onClick={selectPresetDocs}
                >
                  <FileText className="h-10 w-10 text-slate-400 mb-3" />
                  <p className="text-sm font-semibold text-slate-700">Drag & drop your official registration files here</p>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF format (Max 20MB)</p>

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
                  id="tour-prev-step-btn"
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-6 transition-all text-xs cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous Step</span>
                </button>

                <button
                  id="tour-submit-app-btn"
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 transition-all text-xs shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Submit Agency Application</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
