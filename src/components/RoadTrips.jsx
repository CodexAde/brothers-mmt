"use client";

import { useState } from "react";
import Image from "next/image";
import { Car, Compass, Calendar, MapPin, Check, Star, Shield, HelpCircle } from "lucide-react";

export default function RoadTrips({ onSelectBooking }) {
  const [pickUp, setPickUp] = useState("Delhi NCR");
  const [dropOff, setDropOff] = useState("Jaipur");
  const [startDate, setStartDate] = useState("2026-07-20");
  const [endDate, setEndDate] = useState("2026-07-23");
  const [carClass, setCarClass] = useState("Convertible");
  const [searchDone, setSearchDone] = useState(false);

  const fleet = [
    {
      id: "c1",
      name: "Mercedes Benz C-Class Cabriolet",
      type: "Convertible",
      seats: 4,
      luggage: "2 Bags",
      transmission: "Automatic",
      price: 15000,
      rating: "4.9",
      reviews: "112 Reviews",
      features: ["Sunroof", "Gold Audio", "Leather Seats"]
    },
    {
      id: "c2",
      name: "Audi A5 Cabriolet",
      type: "Convertible",
      seats: 4,
      luggage: "2 Bags",
      transmission: "Automatic",
      price: 18000,
      rating: "5.0",
      reviews: "95 Reviews",
      features: ["Cabriolet Sky Mode", "Heated Seats", "Sports Grip"]
    },
    {
      id: "c3",
      name: "Ford Mustang GT",
      type: "Sports Convertible",
      seats: 4,
      luggage: "1 Bag",
      transmission: "Automatic",
      price: 25000,
      rating: "4.8",
      reviews: "156 Reviews",
      features: ["V8 Engine", "Exhaust Mode", "Premium Sound"]
    },
    {
      id: "c4",
      name: "Range Rover Sport Luxury",
      type: "Luxury SUV",
      seats: 5,
      luggage: "5 Bags",
      transmission: "Automatic",
      price: 22000,
      rating: "4.9",
      reviews: "210 Reviews",
      features: ["All Wheel Drive", "Panoramic Roof", "Massage Seats"]
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchDone(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-300">
      <div className="relative rounded-2xl overflow-hidden border border-[var(--border-gold)] shadow-2xl h-[400px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
        <Image
          src="https://thumbs.dreamstime.com/b/rear-view-friends-road-trip-driving-convertible-car-67525217.jpg"
          alt="Luxury Road Trip"
          fill
          unoptimized
          className="object-cover"
        />

        <div className="relative z-20 max-w-xl pl-8 sm:pl-16 space-y-4 text-white">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[var(--gold-primary)]/40 bg-black/60 text-[10px] text-[var(--gold-primary)] font-semibold tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Luxury Cab And Convertible Rentals</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-luxury tracking-wider font-extrabold leading-tight">
            Drive Your Dreams
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Experience bespoke road travel with friends in premium convertible models. Handpicked, pristine cars tailored for elite journeys.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[var(--border-gold)] shadow-lg">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block font-semibold">Pick-up City</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-primary)]" />
              <input
                type="text"
                value={pickUp}
                onChange={(e) => setPickUp(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[var(--background)] border border-[var(--border-gold)] rounded-lg text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--gold-primary)]"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block font-semibold">Drop-off City</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-primary)]" />
              <input
                type="text"
                value={dropOff}
                onChange={(e) => setDropOff(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[var(--background)] border border-[var(--border-gold)] rounded-lg text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--gold-primary)]"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block font-semibold">Start Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-primary)]" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[var(--background)] border border-[var(--border-gold)] rounded-lg text-xs text-[var(--foreground)] focus:outline-none focus:border-[var(--gold-primary)]"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block font-semibold">End Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-primary)]" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[var(--background)] border border-[var(--border-gold)] rounded-lg text-xs text-[var(--foreground)] focus:outline-none focus:border-[var(--gold-primary)]"
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-5">
            <button
              type="submit"
              className="w-full py-2.5 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover text-xs tracking-wider transition-all shadow-md cursor-pointer text-center"
            >
              Search Fleet
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-luxury text-[var(--gold-secondary)] tracking-wider border-b border-[var(--border-gold)] pb-3">
          {searchDone ? "Available Premium Fleet" : "Our Featured Fleet"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fleet.map((car) => (
            <div
              key={car.id}
              className="glass-card border border-[var(--border-gold)] hover:border-[var(--gold-primary)]/40 rounded-2xl overflow-hidden p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg relative"
            >
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-[var(--gold-muted)] border border-[var(--gold-primary)]/10 px-2 py-0.5 rounded text-[10px] text-[var(--gold-primary)] font-bold">
                <Star className="w-3.5 h-3.5 fill-[var(--gold-primary)]" />
                <span>{car.rating}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] font-semibold">
                    {car.type}
                  </span>
                  <h4 className="text-lg font-luxury text-[var(--foreground)] font-bold tracking-wide mt-0.5">
                    {car.name}
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-[var(--text-muted)]">
                  <div className="flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-[var(--gold-primary)]" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-[var(--gold-primary)]" />
                    <span>Full Insurance</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium text-[var(--foreground)] col-span-2">
                    <span>Includes:</span>
                    <span className="text-[10px] text-[var(--text-muted)]">{car.features.join(" • ")}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-gold)] pt-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[var(--text-muted)] block">Rental Rate</span>
                  <span className="text-lg font-extrabold text-[var(--gold-primary)]">₹{car.price.toLocaleString("en-IN")}</span>
                  <span className="text-[9px] text-[var(--text-muted)]">/Day</span>
                </div>

                <button
                  onClick={() => onSelectBooking({
                    type: "cab",
                    details: { name: car.name, price: car.price, airline: car.name },
                    query: { type: "roadtrip", city: { name: `${pickUp} to ${dropOff}` }, checkInDate: startDate }
                  })}
                  className="px-6 py-2 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover text-xs tracking-wider transition-all cursor-pointer"
                >
                  Book Rental
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
