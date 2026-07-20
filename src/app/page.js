"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import SearchWidget from "@/components/SearchWidget";
import SearchResults from "@/components/SearchResults";
import OffersSection from "@/components/OffersSection";
import BookingModal from "@/components/BookingModal";
import LoginModal from "@/components/LoginModal";
import QuickHelp from "@/components/QuickHelp";
import RoadTrips from "@/components/RoadTrips";
import TripsDashboard from "@/components/TripsDashboard";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("flights");
  const [activeView, setActiveView] = useState("search");
  const [user, setUser] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookings, setBookings] = useState([]);

  const handleLoginSuccess = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleBookingComplete = (bookingData) => {
    if (bookingData) {
      setBookings((prev) => [bookingData, ...prev]);
    }
    setSearchQuery(null);
    setSelectedBooking(null);
    setActiveView("trips");
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const handleNavigateToSearch = (tab) => {
    setActiveTab(tab);
    setSearchQuery(null);
    setActiveView("search");
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)] pb-20">
      <Header
        user={user}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery(null);
        }}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <main className="flex-1 w-full">
        {activeView === "search" && (
          <>
            <div className="relative w-full pt-16 pb-24 overflow-hidden border-b border-[var(--border-gold)] bg-black">
              <div className="absolute inset-0 z-0">
                <Image
                  src="https://images.pexels.com/photos/37764853/pexels-photo-37764853/free-photo-of-group-of-friends-on-a-scenic-mountain-road-trip.jpeg?auto=compress&w=1260&h=750&dpr=2"
                  alt="Scenic Mountain Road Trip Background"
                  fill
                  unoptimized
                  priority
                  className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black pointer-events-none"></div>
              </div>
              
              <div className="relative z-10 w-full">
                <SearchWidget activeTab={activeTab} onSearch={handleSearch} />
              </div>
            </div>

            {searchQuery ? (
              <SearchResults query={searchQuery} onSelectBooking={setSelectedBooking} />
            ) : (
              <OffersSection />
            )}
          </>
        )}

        {activeView === "roadtrips" && (
          <RoadTrips onSelectBooking={setSelectedBooking} />
        )}

        {activeView === "trips" && (
          <TripsDashboard
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onNavigateToSearch={handleNavigateToSearch}
          />
        )}
      </main>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {selectedBooking && (
        <BookingModal
          bookingItem={selectedBooking}
          user={user}
          onBookingComplete={handleBookingComplete}
          onClose={() => setSelectedBooking(null)}
        />
      )}

      <QuickHelp />
    </div>
  );
}
