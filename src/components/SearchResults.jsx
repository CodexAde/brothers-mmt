"use client";

import { useState } from "react";
import { Plane, Star, Shield, Wifi, Coffee, ChevronRight, Filter, Compass } from "lucide-react";

export default function SearchResults({ query, onSelectBooking }) {
  const [priceRange, setPriceRange] = useState(30000);
  const [selectedStops, setSelectedStops] = useState("all");

  if (!query) return null;

  const mockFlights = [
    {
      id: "f1",
      airline: "Brothers Royal Airways",
      logo: Plane,
      depTime: "06:00",
      arrTime: "08:45",
      duration: "2h 45m",
      stops: "Direct",
      stopsCount: 0,
      price: 7250,
      cabin: "Economy",
      meal: "Free Meal Included"
    },
    {
      id: "f2",
      airline: "Vistara Gold Line",
      logo: Plane,
      depTime: "08:30",
      arrTime: "11:15",
      duration: "2h 45m",
      stops: "Direct",
      stopsCount: 0,
      price: 9800,
      cabin: "Premium Economy",
      meal: "Free Meal Included"
    },
    {
      id: "f3",
      airline: "Emirates Club Suite",
      logo: Plane,
      depTime: "14:15",
      arrTime: "19:30",
      duration: "5h 15m",
      stops: "1 Stop (BOM)",
      stopsCount: 1,
      price: 18400,
      cabin: "Business Class",
      meal: "Premium Catering"
    },
    {
      id: "f4",
      airline: "Brothers Elite Charter",
      logo: Plane,
      depTime: "20:00",
      arrTime: "22:45",
      duration: "2h 45m",
      stops: "Direct",
      stopsCount: 0,
      price: 24500,
      cabin: "First Class",
      meal: "Royal Dinner"
    }
  ];

  const mockHotels = [
    {
      id: "h1",
      name: "The Taj Gold Mahal",
      rating: 5,
      location: "Prime Location",
      amenities: ["Free Wifi", "Private Pool", "Luxury Spa", "24/7 Butler"],
      price: 14500,
      ratingText: "Excellent",
      ratingScore: "4.9",
      image: "/luxury_resort.jpg"
    },
    {
      id: "h2",
      name: "Aman Bagh Palace",
      rating: 5,
      location: "Heritage Gardens",
      amenities: ["Heritage Tour", "Fine Dining", "Luxury Spa", "Pool"],
      price: 22000,
      ratingText: "Exceptional",
      ratingScore: "5.0",
      image: "/luxury_palace.jpg"
    },
    {
      id: "h3",
      name: "The Grand Golden Sands",
      rating: 4,
      location: "Beachfront Vista",
      amenities: ["Ocean View", "Beach Club Access", "Free Wifi", "Fitness Center"],
      price: 12900,
      ratingText: "Very Good",
      ratingScore: "4.7",
      image: "/luxury_beach.jpg"
    }
  ];

  const filteredFlights = mockFlights.filter((flight) => {
    if (flight.price > priceRange) return false;
    if (selectedStops === "direct" && flight.stopsCount > 0) return false;
    if (selectedStops === "one" && flight.stopsCount !== 1) return false;
    return true;
  });

  const filteredHotels = mockHotels.filter((hotel) => {
    return hotel.price <= priceRange;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-2 mb-8">
        <Compass className="w-6 h-6 text-[var(--gold-primary)]" />
        <h2 className="text-2xl font-luxury text-[var(--gold-secondary)] tracking-wider">
          {query.type === "flights" ? "Available Flights" : "Exclusive Stays"}
        </h2>
        <span className="text-xs text-[var(--text-muted)] ml-2 border-l border-[var(--border-gold)] pl-3">
          {query.type === "flights"
            ? `${query.from.name} (${query.from.code}) to ${query.to.name} (${query.to.code})`
            : `${query.city.name}`}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 glass-card border border-[var(--border-gold)] rounded-xl p-6 h-fit space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-[var(--border-gold)]">
            <Filter className="w-4 h-4 text-[var(--gold-primary)]" />
            <span className="font-luxury text-sm tracking-wider text-[var(--foreground)]">Filter Results</span>
          </div>

          <div>
            <label className="text-xs text-[var(--gold-secondary)] block mb-2 font-medium">Max Price (₹)</label>
            <input
              type="range"
              min="5000"
              max="30000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[var(--gold-primary)] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2">
              <span>₹5,000</span>
              <span className="text-[var(--gold-primary)] font-semibold">₹{priceRange.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {query.type === "flights" && (
            <div>
              <span className="text-xs text-[var(--gold-secondary)] block mb-3 font-medium">Stops</span>
              <div className="space-y-2 text-xs">
                {["all", "direct", "one"].map((stop) => (
                  <button
                    key={stop}
                    onClick={() => setSelectedStops(stop)}
                    className={`w-full text-left py-2 px-3 rounded transition-all capitalize cursor-pointer ${
                      selectedStops === stop
                        ? "bg-[var(--gold-muted)] text-[var(--gold-primary)] border border-[var(--gold-primary)]/20 font-semibold"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)]"
                    }`}
                  >
                    {stop === "all" ? "All Flights" : stop === "direct" ? "Direct Only" : "1 Stop Only"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs text-[var(--gold-secondary)] mb-3 font-medium">Travel Insurance</div>
            <div className="p-3 bg-[var(--background)] rounded border border-[var(--border-gold)] text-[10px] text-[var(--text-muted)] leading-relaxed flex items-start gap-2">
              <Shield className="w-4 h-4 text-[var(--gold-primary)] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[var(--foreground)] block">Trip Protection</span>
                Secure your booking against cancellations and delays starting from ₹299.
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          {query.type === "flights" ? (
            filteredFlights.length > 0 ? (
              filteredFlights.map((flight) => (
                <div
                  key={flight.id}
                  className="glass-card border border-[var(--border-gold)] hover:border-[var(--gold-primary)]/50 rounded-xl p-6 transition-all duration-300 relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--gold-primary)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--gold-muted)] flex items-center justify-center border border-[var(--border-gold)]">
                          <Plane className="w-4 h-4 text-[var(--gold-primary)]" />
                        </div>
                        <span className="font-bold text-[var(--foreground)] text-sm">{flight.airline}</span>
                      </div>
                      <span className="text-[10px] text-[var(--gold-secondary)] block mt-1">{flight.cabin}</span>
                    </div>

                    <div className="flex items-center justify-between col-span-2">
                      <div className="text-center md:text-left">
                        <span className="text-lg font-bold text-[var(--foreground)]">{flight.depTime}</span>
                        <span className="text-[10px] text-[var(--text-muted)] block">{query.from.code}</span>
                      </div>

                      <div className="flex flex-col items-center flex-1 px-4">
                        <span className="text-[10px] text-[var(--text-muted)]">{flight.duration}</span>
                        <div className="w-full h-[1px] bg-[var(--border-gold)] relative my-1">
                          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-[var(--gold-primary)] transform -translate-x-1/2 -translate-y-1/2"></div>
                        </div>
                        <span className="text-[9px] text-[var(--gold-secondary)] font-medium">{flight.stops}</span>
                      </div>

                      <div className="text-center md:text-right">
                        <span className="text-lg font-bold text-[var(--foreground)]">{flight.arrTime}</span>
                        <span className="text-[10px] text-[var(--text-muted)] block">{query.to.code}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-[var(--border-gold)] pt-4 md:pt-0 md:pl-6 gap-3">
                      <div>
                        <span className="text-xl font-extrabold text-[var(--gold-primary)] block">₹{flight.price.toLocaleString("en-IN")}</span>
                        <span className="text-[10px] text-[var(--text-muted)] block">{flight.meal}</span>
                      </div>
                      <button
                        onClick={() => onSelectBooking({ type: "flight", details: flight, query })}
                        className="w-full md:w-auto px-6 py-2 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover text-xs tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span>Book Now</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-[var(--surface-card)] rounded-xl border border-[var(--border-gold)] shadow-sm">
                <Plane className="w-12 h-12 text-[var(--gold-primary)]/20 mx-auto mb-3" />
                <span className="text-sm text-[var(--text-muted)] block">No flights found within this price range</span>
              </div>
            )
          ) : filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <div
                key={hotel.id}
                className="glass-card border border-[var(--border-gold)] hover:border-[var(--gold-primary)]/50 rounded-xl p-5 transition-all duration-300 relative group overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[var(--gold-primary)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 relative h-36 w-full rounded-lg overflow-hidden border border-[var(--border-gold)]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
                    <div className="absolute inset-0 bg-zinc-100 flex items-center justify-center">
                      <Compass className="w-8 h-8 text-[var(--gold-primary)]/20 animate-pulse" />
                    </div>
                    <div className="absolute bottom-3 left-3 z-20 flex gap-0.5">
                      {Array.from({ length: hotel.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[var(--gold-primary)] fill-[var(--gold-primary)]" />
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-3">
                    <div>
                      <h4 className="text-lg font-luxury text-[var(--foreground)] font-bold tracking-wide">{hotel.name}</h4>
                      <span className="text-[10px] text-[var(--gold-secondary)]">{hotel.location}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {hotel.amenities.map((amenity, i) => (
                        <span key={i} className="text-[9px] px-2 py-0.5 rounded bg-[var(--background)] text-[var(--text-muted)] border border-[var(--border-gold)] flex items-center gap-1">
                          {amenity.includes("Wifi") && <Wifi className="w-2.5 h-2.5 text-[var(--gold-primary)]" />}
                          {amenity.includes("Spa") && <Coffee className="w-2.5 h-2.5 text-[var(--gold-primary)]" />}
                          <span>{amenity}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 bg-[var(--gold-muted)] text-[var(--gold-primary)] text-[10px] font-bold rounded border border-[var(--gold-primary)]/10">
                        {hotel.ratingScore}
                      </span>
                      <span className="text-xs text-[var(--foreground)]">{hotel.ratingText}</span>
                    </div>
                  </div>

                  <div className="md:col-span-3 flex flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-[var(--border-gold)] pt-4 md:pt-0 md:pl-6 gap-3">
                    <div className="text-center md:text-right">
                      <span className="text-xs text-[var(--text-muted)] block">Price Per Night</span>
                      <span className="text-xl font-extrabold text-[var(--gold-primary)] block">₹{hotel.price.toLocaleString("en-IN")}</span>
                      <span className="text-[9px] text-[var(--text-muted)] block">+ GST Taxes Extra</span>
                    </div>
                    <button
                      onClick={() => onSelectBooking({ type: "hotel", details: hotel, query })}
                      className="w-full md:w-auto px-6 py-2 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover text-xs tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Book Stay</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-[var(--surface-card)] rounded-xl border border-[var(--border-gold)] shadow-sm">
              <Compass className="w-12 h-12 text-[var(--gold-primary)]/20 mx-auto mb-3" />
              <span className="text-sm text-[var(--text-muted)] block">No luxury hotels found within this price range</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
