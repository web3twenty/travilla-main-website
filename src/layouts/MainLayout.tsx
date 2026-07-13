import React from 'react';
import Navbar from '../components/Navbar';
import LiveChatWidget from '../components/LiveChatWidget';
import AuthModal from '../components/AuthModal';
import { useApp } from '../context/AppContext';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    currentUser,
    handleLogout,
    handleNavigate,
    activePage,
    isAuthModalOpen,
    setIsAuthModalOpen,
    handleLoginSuccess,
    pendingApps,
    hotels,
    handleApproveApplication,
    handleRejectApplication,
    pendingTourApps,
    tourOperators,
    handleApproveTourApplication,
    handleRejectTourApplication
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans">
      {/* Navigation Header */}
      <Navbar
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        activePage={activePage}
      />

      {/* Main Pages Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Trust Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white font-bold">
                T
              </div>
              <div>
                <span className="block text-lg font-bold tracking-tight">Travila</span>
                <span className="block text-[8px] uppercase tracking-widest text-emerald-400 font-semibold">Travila</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              A modern and user-friendly premium hotel & resort booking platform. Direct connection between travelers and hotel authorities.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => handleNavigate('landing')} className="hover:text-emerald-400 cursor-pointer">Home Page</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('explore')} className="hover:text-emerald-400 cursor-pointer">Find Hotels</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('blog')} className="hover:text-emerald-400 cursor-pointer">Travila Blog</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('deals')} className="hover:text-emerald-400 cursor-pointer">Special Offers</button>
              </li>
              <li>
                <button onClick={() => handleNavigate('register')} className="hover:text-emerald-400 cursor-pointer">Apply for Listing</button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Popular Destinations</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Sreemangal Tea Garden</li>
              <li>Cox's Bazar Beach</li>
              <li>Sajek Valley Cloud Resort</li>
              <li>Niladri Lake Sunamganj</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Help & Support</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>📧 support@travila.com</li>
              <li>📞 Hotline: 16544 (Open 24/7)</li>
              <li className="mt-4 pt-4 border-t border-slate-800 text-[10px] text-slate-500 font-sans">
                © {new Date().getFullYear()} Travila. All Rights Reserved.
                <span className="block mt-2 text-[11px] font-bold text-teal-400 font-sans">
                  একটি এডুলাইফ আইটি প্রতিষ্ঠান
                </span>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Floating Customer Support Live Chat & Developer Sandbox Simulation */}
      <LiveChatWidget
        pendingApplications={pendingApps}
        approvedHotels={hotels}
        onApproveHotel={handleApproveApplication}
        onRejectHotel={handleRejectApplication}
        pendingTourApplications={pendingTourApps}
        approvedTourOperators={tourOperators}
        onApproveTour={handleApproveTourApplication}
        onRejectTour={handleRejectTourApplication}
      />

      {/* User Login/Signup Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};
