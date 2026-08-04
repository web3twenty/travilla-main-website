import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X, User, LogOut, Shield, Building2, ExternalLink } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  activePage: string;
}

export default function Navbar({ currentUser, onOpenAuth, onLogout, onNavigate, activePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-200">
              <span className="text-xl font-black">T</span>
            </div>
            <div>
              <span className="block text-xl font-bold tracking-tight text-slate-800">Travila</span>
              <span className="block text-[9px] uppercase tracking-widest text-emerald-600 font-semibold">Premium Tourism</span>
            </div>
          </div>

          {/* Desktop Navigation (No Icons, Sleek Text + Layout Animation Dot/Bar) */}
          <div className="hidden md:flex items-center gap-7">
            <button
              id="nav-landing"
              onClick={() => onNavigate('landing')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'landing' 
                  ? 'text-emerald-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Home</span>
              {activePage === 'landing' && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              id="nav-explore"
              onClick={() => onNavigate('explore')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'explore' 
                  ? 'text-emerald-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Find Hotels</span>
              {activePage === 'explore' && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              id="nav-tours"
              onClick={() => onNavigate('tours')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'tours' 
                  ? 'text-emerald-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Find Tours</span>
              {activePage === 'tours' && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              id="nav-deals"
              onClick={() => onNavigate('deals')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'deals' 
                  ? 'text-amber-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="flex items-center gap-1">
                <span>Special Offers</span>
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              </span>
              {activePage === 'deals' && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              id="nav-blog"
              onClick={() => onNavigate('blog')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'blog' || activePage.startsWith('blog-post-') 
                  ? 'text-emerald-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Blog</span>
              {(activePage === 'blog' || activePage.startsWith('blog-post-')) && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              id="nav-promotions"
              onClick={() => onNavigate('promotions')}
              className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePage === 'promotions' || activePage.startsWith('promotion-') 
                  ? 'text-emerald-600 font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Promotions</span>
              {(activePage === 'promotions' || activePage.startsWith('promotion-')) && (
                <motion.span 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {currentUser && currentUser.role === 'traveler' && (
              <button
                id="nav-my-bookings"
                onClick={() => onNavigate('bookings')}
                className={`relative py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activePage === 'bookings'
                    ? 'text-emerald-600 font-extrabold' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>My Account</span>
                {activePage === 'bookings' && (
                  <motion.span 
                    layoutId="activeNavLine" 
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 rounded-full" 
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            )}
          </div>

          {/* User Section (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              id="nav-hotel-login-btn"
              href="https://hotel.travilla.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-emerald-700 transition-all hover:bg-emerald-100 hover:border-emerald-300 cursor-pointer"
              title="Hotel Owner Portal Login"
            >
              <Building2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Hotel Login</span>
              <ExternalLink className="h-3 w-3 opacity-60 ml-0.5" />
            </a>

            {currentUser ? (
              <div className="flex items-center gap-3 rounded-full bg-slate-50 py-1.5 pr-2 pl-4 border border-slate-100">
                <button 
                  id="nav-profile-details"
                  onClick={() => onNavigate('bookings')}
                  className="flex items-center gap-3 hover:opacity-85 text-right transition-all cursor-pointer"
                  title="View Bookings"
                >
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      {currentUser.role === 'admin' && <Shield className="h-3 w-3 text-red-500" />}
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-slate-400 capitalize">{currentUser.role}</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                    {currentUser.name.charAt(0)}
                  </div>
                </button>
                <button
                  id="nav-logout-btn"
                  onClick={onLogout}
                  className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={onOpenAuth}
                className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-emerald-600 shadow-md shadow-slate-100 cursor-pointer"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div id="mobile-nav-drawer" className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-inner">
          <button
            id="mobile-nav-landing"
            onClick={() => { onNavigate('landing'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'landing' ? 'bg-emerald-50 text-emerald-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          <button
            id="mobile-nav-explore"
            onClick={() => { onNavigate('explore'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'explore' ? 'bg-emerald-50 text-emerald-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Find Hotels
          </button>
          <button
            id="mobile-nav-tours"
            onClick={() => { onNavigate('tours'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'tours' ? 'bg-emerald-50 text-emerald-700 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Find Tours
          </button>
          <button
            id="mobile-nav-deals"
            onClick={() => { onNavigate('deals'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'deals' ? 'bg-amber-50 text-amber-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Special Offers
          </button>
          <button
            id="mobile-nav-blog"
            onClick={() => { onNavigate('blog'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'blog' || activePage.startsWith('blog-post-') ? 'bg-emerald-50 text-emerald-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Blog
          </button>
          <button
            id="mobile-nav-promotions"
            onClick={() => { onNavigate('promotions'); setIsOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
              activePage === 'promotions' || activePage.startsWith('promotion-') ? 'bg-emerald-50 text-emerald-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Promotions
          </button>
          {currentUser && currentUser.role === 'traveler' && (
            <button
              id="mobile-nav-bookings"
              onClick={() => { onNavigate('bookings'); setIsOpen(false); }}
              className={`block w-full text-left px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
                activePage === 'bookings' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              My Account
            </button>
          )}

          <div className="border-t border-slate-100 pt-3 space-y-2">
            <a
              id="mobile-hotel-login-btn"
              href="https://hotel.travilla.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 transition-all hover:bg-emerald-100 cursor-pointer"
            >
              <Building2 className="h-4 w-4 text-emerald-600" />
              <span>Hotel Owner Login</span>
              <ExternalLink className="h-3.5 w-3.5 text-emerald-600 opacity-70" />
            </a>

            {currentUser ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-slate-800">{currentUser.name}</span>
                    <span className="block text-xs text-slate-400">{currentUser.email}</span>
                  </div>
                </div>
                <button
                  id="mobile-logout-btn"
                  onClick={() => { onLogout(); setIsOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-xl text-xs font-black uppercase tracking-wider"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                id="mobile-login-btn"
                onClick={() => { onOpenAuth(); setIsOpen(false); }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-emerald-600"
              >
                <User className="h-5 w-5" />
                <span>Login / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
