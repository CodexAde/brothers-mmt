"use client";

import Image from "next/image";
import { Plane, Building, Home, Umbrella, Train, Bus, Car, Heart, Briefcase, User, LogOut, Compass } from "lucide-react";

export default function Header({ user, onOpenLogin, onLogout, activeTab, setActiveTab, activeView, setActiveView }) {
  const mainNavItems = [
    { id: "flights", label: "Flights", icon: Plane },
    { id: "hotels", label: "Hotels", icon: Building },
    { id: "villas", label: "Villas & Homestays", icon: Home },
    { id: "packages", label: "Holiday Packages", icon: Umbrella },
    { id: "trains", label: "Trains", icon: Train },
    { id: "buses", label: "Buses", icon: Bus },
    { id: "roadtrips", label: "Road Trips", icon: Car }
  ];

  return (
    <header className="w-full bg-[var(--surface-card)]/90 backdrop-blur-md border-b border-[var(--border-gold)] sticky top-0 z-40 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer h-16" onClick={() => {
            setActiveView("search");
            setActiveTab("flights");
          }}>
            <Image
              src="/logo.png"
              alt="Brothers Tour And Travels"
              width={160}
              height={56}
              priority
              unoptimized
              className="h-14 w-auto object-contain select-none invert hue-rotate-180 brightness-110 contrast-125"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-gold)] bg-[var(--background)] text-xs text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all cursor-pointer">
              <Briefcase className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
              <span>Introducing My Biz</span>
            </div>
            <div
              onClick={() => setActiveView("trips")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-gold)] text-xs transition-all cursor-pointer ${
                activeView === "trips"
                  ? "bg-[var(--gold-muted)] text-[var(--gold-primary)] border-[var(--gold-primary)]"
                  : "bg-[var(--background)] text-[var(--text-muted)] hover:text-[var(--gold-primary)]"
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
              <span>My Trips</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-gold)] bg-[var(--background)] text-xs text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all cursor-pointer">
              <Heart className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
              <span>Wishlist</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveView("trips")}
              className="lg:hidden flex items-center gap-1 px-3 py-1.5 rounded-full border border-[var(--border-gold)] bg-[var(--background)] text-xs text-[var(--text-muted)]"
            >
              <Compass className="w-4 h-4 text-[var(--gold-primary)]" />
              <span>Trips</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs text-[var(--text-muted)]">Welcome</span>
                  <span className="text-sm font-semibold text-[var(--gold-primary)] max-w-[150px] truncate">
                    {user}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full border border-red-500/20 text-[var(--text-muted)] hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--gold-primary)]/40 bg-[var(--surface-card)] hover:bg-[var(--gold-primary)] text-[var(--gold-primary)] hover:text-white transition-all duration-300 shadow-sm text-xs sm:text-sm font-luxury tracking-wider cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>Login Or Create Account</span>
              </button>
            )}
          </div>
        </div>

        <nav className="flex items-center justify-center space-x-1 sm:space-x-4 overflow-x-auto py-3 no-scrollbar border-t border-[var(--border-gold)]">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === "roadtrips") {
                    setActiveView("roadtrips");
                  } else {
                    setActiveView("search");
                  }
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 text-xs sm:text-sm whitespace-nowrap cursor-pointer ${
                  isActive && (activeView === "search" || activeView === "roadtrips")
                    ? "gold-gradient-bg text-white shadow-lg shadow-[var(--gold-primary)]/10 font-medium"
                    : "text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[var(--background)]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive && (activeView === "search" || activeView === "roadtrips") ? "text-white" : "text-[var(--gold-secondary)]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
