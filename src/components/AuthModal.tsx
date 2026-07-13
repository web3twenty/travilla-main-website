import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Shield, AlertCircle, ArrowRight, CheckCircle2, Sparkles, LogIn, Compass } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserType) => void;
}

type GoogleAuthStep = 'idle' | 'loading' | 'picker' | 'success';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Google OAuth Simulation states
  const [googleStep, setGoogleStep] = useState<GoogleAuthStep>('idle');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [showCustomEmailInput, setShowCustomEmailInput] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email || !password || (!isLogin && !name)) {
      setError('দয়া করে সব ঘরগুলো পূরণ করুন! (Please fill out all fields!)');
      return;
    }

    // Direct Login/SignUp simulation
    if (isLogin) {
      if (email === 'admin@travila.com' && password === 'admin123') {
        const adminUser: UserType = {
          id: 'admin-user',
          name: 'Admin Panel',
          email: 'admin@travila.com',
          role: 'admin'
        };
        onLoginSuccess(adminUser);
        setSuccessMsg('অ্যাডমিন প্যানেলে সফলভাবে লগইন হয়েছে! (Successfully logged in as Admin!)');
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        // Generic user login
        const loggedUser: UserType = {
          id: 'u-' + Math.random().toString(36).substr(2, 9),
          name: email.split('@')[0].toUpperCase(),
          email: email,
          role: 'traveler'
        };
        onLoginSuccess(loggedUser);
        setSuccessMsg('লগইন সফল হয়েছে! (Successfully logged in!)');
        setTimeout(() => {
          onClose();
        }, 1200);
      }
    } else {
      // Sign Up simulation
      const newUser: UserType = {
        id: 'u-' + Math.random().toString(36).substr(2, 9),
        name: name,
        email: email,
        role: 'traveler'
      };
      onLoginSuccess(newUser);
      setSuccessMsg('অ্যাকাউন্ট তৈরি এবং লগইন সফল হয়েছে! (Account created & logged in!)');
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  // Google Sign-In Flow Handler
  const handleGoogleSignInClick = () => {
    setError('');
    setSuccessMsg('');
    setGoogleStep('loading');
    
    // Simulate secure handshake with google.com accounts service
    setTimeout(() => {
      setGoogleStep('picker');
    }, 1000);
  };

  const selectGoogleAccount = (selectedEmail: string, displayName: string) => {
    setGoogleStep('loading');
    
    setTimeout(() => {
      setGoogleStep('success');
      const loggedUser: UserType = {
        id: 'google-' + Math.random().toString(36).substr(2, 9),
        name: displayName,
        email: selectedEmail,
        role: selectedEmail === 'admin@travila.com' ? 'admin' : 'traveler'
      };

      setTimeout(() => {
        onLoginSuccess(loggedUser);
        setSuccessMsg(`গুগল অ্যাকাউন্টের মাধ্যমে সফলভাবে লগইন হয়েছে! Welcome, ${displayName}!`);
        setGoogleStep('idle');
        onClose();
      }, 1000);
    }, 900);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleEmail.trim() || !customGoogleEmail.includes('@')) {
      setError('দয়া করে একটি সঠিক ইমেইল ঠিকানা দিন। (Please enter a valid email.)');
      return;
    }
    const derivedName = customGoogleEmail.split('@')[0].replace(/[._-]/g, ' ');
    selectGoogleAccount(customGoogleEmail, derivedName.charAt(0).toUpperCase() + derivedName.slice(1));
  };

  const handleQuickAdmin = () => {
    setEmail('admin@travila.com');
    setPassword('admin123');
    setIsLogin(true);
  };

  const handleQuickTraveler = () => {
    setEmail('traveler@example.com');
    setPassword('user123');
    setIsLogin(true);
    setName('Sohel Rana');
  };

  // Google Brand Colorful G-Logo
  const GoogleLogoSvg = () => (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
    </svg>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          id="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (googleStep === 'idle') onClose();
          }}
          className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
        />

        {/* Modal Panel */}
        <motion.div
          id="auth-panel"
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-700 to-slate-950 px-6 py-7 text-white relative">
            <button
              id="close-auth-modal"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/20 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                <Compass className="h-3 w-3 text-emerald-400 animate-spin-slow" /> DIRECT BOOKING
              </span>
            </div>
            <h3 className="text-xl font-black tracking-tight leading-none">
              {googleStep !== 'idle' 
                ? 'Sign in with Google' 
                : isLogin ? 'স্বাগতম ট্রাভিলা-য়! 👋' : 'নতুন অ্যাকাউন্ট তৈরি করুন'}
            </h3>
            <p className="mt-1 text-xs text-emerald-100 font-medium">
              {googleStep !== 'idle'
                ? 'Secure Authentication powered by Google Accounts API'
                : isLogin ? 'হোটেল, রিসোর্ট এবং ডে-লং ট্যুর সরাসরি বুকিং করুন' : 'Travila-র সাথে যুক্ত হয়ে কোনো ঝামেলা ছাড়াই সরাসরি যোগাযোগ করুন'}
            </p>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {/* GOOGLE SIGN IN SIMULATION VIEW */}
              {googleStep !== 'idle' ? (
                <motion.div
                  key="google-flow"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 py-4"
                >
                  {googleStep === 'loading' && (
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 text-center">
                      <div className="relative flex items-center justify-center">
                        <div className="h-14 w-14 rounded-full border-4 border-slate-100 border-t-emerald-600 animate-spin" />
                        <div className="absolute">
                          <GoogleLogoSvg />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800">Connecting Google Accounts...</h4>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">Establishing secure handshake channel</p>
                      </div>
                    </div>
                  )}

                  {googleStep === 'success' && (
                    <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center">
                      <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-emerald-600 animate-bounce" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-emerald-800">Authorization Approved!</h4>
                        <p className="text-xs text-slate-500">Retrieving secure session token and logging in...</p>
                      </div>
                    </div>
                  )}

                  {googleStep === 'picker' && (
                    <div className="space-y-4">
                      <div className="text-center space-y-1">
                        <div className="flex justify-center mb-1">
                          <GoogleLogoSvg />
                        </div>
                        <h4 className="text-sm font-black text-slate-800">Choose an Account</h4>
                        <p className="text-xs text-slate-500">to continue to <strong className="text-emerald-700">Travila</strong></p>
                      </div>

                      {/* Account picker list */}
                      <div className="space-y-2 pt-2">
                        {/* Option 1: Personal User from metadata (Highly dynamic & satisfying) */}
                        <button
                          onClick={() => selectGoogleAccount('helloedulife@gmail.com', 'Edulife Explorer')}
                          className="w-full rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50 p-3.5 transition-all text-left flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-xs group-hover:scale-105 transition-transform">
                            E
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block text-xs font-black text-slate-800 leading-tight">Edulife Explorer</span>
                            <span className="block text-[11px] text-slate-400 truncate">helloedulife@gmail.com</span>
                          </div>
                          <span className="bg-slate-100 group-hover:bg-emerald-50 text-[9px] text-slate-500 group-hover:text-emerald-700 font-bold px-2 py-0.5 rounded border border-slate-200/40">Active</span>
                        </button>

                        {/* Option 2: Admin Demo via Google */}
                        <button
                          onClick={() => selectGoogleAccount('admin@travila.com', 'Admin System')}
                          className="w-full rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50 p-3.5 transition-all text-left flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-xs group-hover:scale-105 transition-transform">
                            A
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block text-xs font-black text-slate-800 leading-tight">Admin Console</span>
                            <span className="block text-[11px] text-slate-400 truncate">admin@travila.com</span>
                          </div>
                        </button>

                        {/* Option 3: Use another custom email */}
                        {showCustomEmailInput ? (
                          <motion.form
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleCustomGoogleSubmit}
                            className="p-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-50/20 space-y-2.5"
                          >
                            <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Type Google Email</label>
                            <div className="flex gap-2">
                              <input
                                type="email"
                                placeholder="your.name@gmail.com"
                                value={customGoogleEmail}
                                onChange={(e) => setCustomGoogleEmail(e.target.value)}
                                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500"
                                required
                              />
                              <button
                                type="submit"
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-1.5 rounded-xl transition-all cursor-pointer"
                              >
                                Select
                              </button>
                            </div>
                          </motion.form>
                        ) : (
                          <button
                            onClick={() => setShowCustomEmailInput(true)}
                            className="w-full rounded-2xl border border-dashed border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 p-3 text-center text-xs font-bold text-slate-500 transition-colors cursor-pointer"
                          >
                            ➕ Use another Google Account (অন্য ইমেইল দিন)
                          </button>
                        )}
                      </div>

                      <div className="pt-4 flex justify-between items-center text-[10px] text-slate-400">
                        <span>Safe Google OAuth Mock v2</span>
                        <button
                          type="button"
                          onClick={() => setGoogleStep('idle')}
                          className="font-bold text-emerald-600 hover:underline cursor-pointer"
                        >
                          Back to Travila Form
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                /* REGULAR EMAIL/PASSWORD & SOCIAL SPLIT FORM */
                <motion.div
                  key="regular-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {/* Tabs */}
                  <div className="flex border-b border-slate-100">
                    <button
                      id="tab-login"
                      onClick={() => { setIsLogin(true); setError(''); }}
                      className={`flex-1 pb-3 text-center text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
                        isLogin
                          ? 'border-emerald-600 text-emerald-700 font-extrabold'
                          : 'border-transparent text-slate-400 hover:text-slate-600 font-bold'
                      }`}
                    >
                      Login / লগইন
                    </button>
                    <button
                      id="tab-signup"
                      onClick={() => { setIsLogin(false); setError(''); }}
                      className={`flex-1 pb-3 text-center text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
                        !isLogin
                          ? 'border-emerald-600 text-emerald-700 font-extrabold'
                          : 'border-transparent text-slate-400 hover:text-slate-600 font-bold'
                      }`}
                    >
                      Sign Up / রেজিস্ট্রেশন
                    </button>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 border border-rose-100"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      <span className="font-medium">{error}</span>
                    </motion.div>
                  )}

                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 border border-emerald-100"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 animate-pulse" />
                      <span className="font-bold">{successMsg}</span>
                    </motion.div>
                  )}

                  {/* Google Login Button Button at top for priority visual focus */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleGoogleSignInClick}
                      className="w-full flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-800 font-black text-xs py-3 px-4 shadow-2xs hover:shadow-xs transition-all cursor-pointer relative group"
                    >
                      <GoogleLogoSvg />
                      <span>গুগল দিয়ে প্রবেশ করুন (Continue with Google)</span>
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-amber-50 text-amber-700 text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border border-amber-200">
                        ⚡ Quick
                      </span>
                    </button>
                  </div>

                  {/* Beautiful Or Divider */}
                  <div className="flex items-center justify-center gap-3 py-1">
                    <span className="h-[1px] bg-slate-100 flex-1" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">অথবা ইমেইল দিয়ে</span>
                    <span className="h-[1px] bg-slate-100 flex-1" />
                  </div>

                  {/* Traditional Credentials Form */}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {!isLogin && (
                      <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Full Name / সম্পূর্ণ নাম</label>
                        <div className="relative">
                          <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="input-name"
                            type="text"
                            placeholder="যেমন: সোহেল রানা"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 pl-10 text-xs focus:border-emerald-500 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide mb-1">Email Address / ইমেইল ঠিকানা</label>
                      <div className="relative">
                        <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="input-email"
                          type="email"
                          placeholder="example@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 pl-10 text-xs focus:border-emerald-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wide">Password / পাসওয়ার্ড</label>
                        {isLogin && (
                          <a href="#" className="text-[10px] font-bold text-emerald-600 hover:underline">পাসওয়ার্ড ভুলে গেছেন?</a>
                        )}
                      </div>
                      <div className="relative">
                        <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="input-password"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 pl-10 text-xs focus:border-emerald-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      id="submit-auth-btn"
                      type="submit"
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-2.5 transition-all shadow-xs cursor-pointer"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>{isLogin ? 'প্রবেশ করুন (Login)' : 'অ্যাকাউন্ট তৈরি করুন'}</span>
                    </button>
                  </form>

                  {/* Simulated Credentials Helper */}
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <span className="block text-[10px] font-black text-slate-400 mb-2 text-center uppercase tracking-wider">Quick Demo Logins (এক ক্লিকে ডেমো প্রবেশ):</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="demo-admin-btn"
                        onClick={handleQuickAdmin}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-100 text-teal-800 text-[10px] py-1.5 px-2 font-bold transition-colors cursor-pointer"
                      >
                        <Shield className="h-3.5 w-3.5 text-teal-600" />
                        <span>অ্যাডমিন ডেমো</span>
                      </button>
                      <button
                        id="demo-user-btn"
                        onClick={handleQuickTraveler}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-700 text-[10px] py-1.5 px-2 font-bold transition-colors cursor-pointer"
                      >
                        <User className="h-3.5 w-3.5 text-slate-500" />
                        <span>ভ্রমণকারী ডেমো</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
