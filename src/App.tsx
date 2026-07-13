import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { LandingPage } from './pages/LandingPage';
import { ExplorePage } from './pages/ExplorePage';
import HotelDetails from './components/HotelDetails';
import Deals from './components/Deals';
import BecomePartner from './components/BecomePartner';
import TourOperatorDetails from './components/TourOperatorDetails';
import TourExplorer from './components/TourExplorer';
import UserProfileDashboard from './components/UserProfileDashboard';
import { BlogPage } from './components/Blog';
import { PromotionsPage } from './components/PromotionsPage';

function AppContent() {
  const {
    activePage,
    hotels,
    selectedHotelId,
    setSelectedHotelId,
    preSelectedRoomId,
    setPreSelectedRoomId,
    currentUser,
    setIsAuthModalOpen,
    handleAddBooking,
    tourOperators,
    selectedTourOperatorId,
    setSelectedTourOperatorId,
    handleBookTourPackage,
    tourSearchTerm,
    tourBookings,
    bookings,
    handleUpdateProfile,
    handleCancelBooking,
    handleCancelTourBooking,
    handleSubmitApplication,
    handleSubmitTourApplication,
    handleNavigate
  } = useApp();

  const selectedHotel = hotels.find((h) => h.id === selectedHotelId);

  return (
    <MainLayout>
      {selectedHotel ? (
        <HotelDetails
          hotel={selectedHotel}
          currentUser={currentUser}
          onBack={() => {
            setSelectedHotelId(null);
            setPreSelectedRoomId(null);
          }}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onAddBooking={handleAddBooking}
          preSelectedRoomId={preSelectedRoomId}
        />
      ) : activePage === 'landing' ? (
        <LandingPage />
      ) : activePage === 'explore' ? (
        <ExplorePage />
      ) : activePage === 'deals' ? (
        <Deals
          hotels={hotels}
          onSelectDeal={(hotelId, roomId) => {
            setPreSelectedRoomId(roomId);
            setSelectedHotelId(hotelId);
          }}
          onNavigate={handleNavigate}
        />
      ) : activePage === 'register' ? (
        <BecomePartner
          onSubmitHotelApplication={handleSubmitApplication}
          onSubmitTourApplication={handleSubmitTourApplication}
        />
      ) : activePage === 'register-tour' ? (
        <BecomePartner
          onSubmitHotelApplication={handleSubmitApplication}
          onSubmitTourApplication={handleSubmitTourApplication}
          initialSelectedType="tour"
        />
      ) : activePage === 'tours' ? (
        selectedTourOperatorId ? (
          <TourOperatorDetails
            operator={tourOperators.find((op) => op.id === selectedTourOperatorId)!}
            currentUser={currentUser}
            onBack={() => setSelectedTourOperatorId(null)}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onAddTourBooking={handleBookTourPackage}
          />
        ) : (
          <TourExplorer
            operators={tourOperators}
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onAddTourBooking={handleBookTourPackage}
            onSelectOperator={(opId) => setSelectedTourOperatorId(opId)}
            initialSearchTerm={tourSearchTerm}
          />
        )
      ) : activePage === 'bookings' ? (
        <UserProfileDashboard
          currentUser={currentUser}
          onUpdateProfile={handleUpdateProfile}
          bookings={bookings}
          onCancelBooking={handleCancelBooking}
          tourBookings={tourBookings}
          onCancelTourBooking={handleCancelTourBooking}
          initialTab="bookings"
        />
      ) : activePage === 'blog' || activePage.startsWith('blog-post-') ? (
        <BlogPage
          onNavigate={handleNavigate}
          initialPostId={activePage.startsWith('blog-post-') ? activePage.replace('blog-post-', '') : null}
        />
      ) : activePage === 'promotions' || activePage.startsWith('promotion-') ? (
        <PromotionsPage
          onNavigate={handleNavigate}
          initialPromotionId={activePage.startsWith('promotion-') ? activePage.replace('promotion-', '') : null}
        />
      ) : null}
    </MainLayout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
