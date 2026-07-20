"use client";

import { useState } from "react";
import { ArrowLeftRight, Calendar, Users, Briefcase, Check } from "lucide-react";

export default function SearchWidget({ activeTab, onSearch }) {
  const [tripType, setTripType] = useState("one-way");
  const [fromCity, setFromCity] = useState({ code: "DEL", name: "New Delhi", airport: "Indira Gandhi International Airport" });
  const [toCity, setToCity] = useState({ code: "BLR", name: "Bengaluru", airport: "Kempegowda International Airport" });
  const [fromDropdown, setFromDropdown] = useState(false);
  const [toDropdown, setToDropdown] = useState(false);
  const [departureDate, setDepartureDate] = useState("2026-07-20");
  const [returnDate, setReturnDate] = useState("");
  const [passengerDropdown, setPassengerDropdown] = useState(false);
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [cabinClass, setCabinClass] = useState("Economy");
  const [fareType, setFareType] = useState("Regular");

  const [hotelCity, setHotelCity] = useState({ code: "GOI", name: "Goa", description: "Sandy beaches and historic churches" });
  const [hotelDropdown, setHotelDropdown] = useState(false);
  const [checkInDate, setCheckInDate] = useState("2026-07-20");
  const [checkOutDate, setCheckOutDate] = useState("2026-07-25");
  const [hotelGuestsDropdown, setHotelGuestsDropdown] = useState(false);
  const [hotelGuests, setHotelGuests] = useState(2);
  const [hotelRooms, setHotelRooms] = useState(1);

  const popularCities = [
    { code: "DEL", name: "New Delhi", airport: "Indira Gandhi International Airport" },
    { code: "BLR", name: "Bengaluru", airport: "Kempegowda International Airport" },
    { code: "BOM", name: "Mumbai", airport: "Chhatrapati Shivaji Maharaj Airport" },
    { code: "GOI", name: "Goa", airport: "Dabolim International Airport" },
    { code: "MLE", name: "Maldives", airport: "Velana International Airport" },
    { code: "DXB", name: "Dubai", airport: "Dubai International Airport" },
    { code: "LHR", name: "London", airport: "Heathrow Airport" },
    { code: "SIN", name: "Singapore", airport: "Changi Airport" }
  ];

  const hotelCities = [
    { code: "GOI", name: "Goa", description: "Sandy beaches and historic churches" },
    { code: "DEL", name: "New Delhi", description: "Historical heritage and luxury hubs" },
    { code: "BOM", name: "Mumbai", description: "Coastal beauty and luxury retreats" },
    { code: "MLE", name: "Maldives", description: "Luxury overwater private villas" },
    { code: "DXB", name: "Dubai", description: "Ultramodern architecture and shopping" },
    { code: "LHR", name: "London", description: "Royal palaces and classic hospitality" }
  ];

  const handleSwap = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleSearchSubmit = () => {
    if (activeTab === "flights") {
      onSearch({
        type: "flights",
        from: fromCity,
        to: toCity,
        tripType,
        departureDate,
        returnDate,
        passengers: adults + childrenCount,
        cabinClass,
        fareType
      });
    } else if (activeTab === "hotels") {
      onSearch({
        type: "hotels",
        city: hotelCity,
        checkInDate,
        checkOutDate,
        guests: hotelGuests,
        rooms: hotelRooms
      });
    } else {
      onSearch({
        type: "generic",
        tab: activeTab
      });
    }
  };

  const renderFlightsSearch = () => {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all">
              <input
                type="radio"
                name="tripType"
                checked={tripType === "one-way"}
                onChange={() => setTripType("one-way")}
                className="accent-[var(--gold-primary)] w-4 h-4 cursor-pointer"
              />
              <span>One Way</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all">
              <input
                type="radio"
                name="tripType"
                checked={tripType === "round-trip"}
                onChange={() => {
                  setTripType("round-trip");
                  if (!returnDate) setReturnDate("2026-07-27");
                }}
                className="accent-[var(--gold-primary)] w-4 h-4 cursor-pointer"
              />
              <span>Round Trip</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all">
              <input
                type="radio"
                name="tripType"
                checked={tripType === "multi-city"}
                onChange={() => setTripType("multi-city")}
                className="accent-[var(--gold-primary)] w-4 h-4 cursor-pointer"
              />
              <span>Multi City</span>
            </label>
          </div>
          <span className="text-xs text-[var(--gold-secondary)] font-luxury tracking-widest hidden sm:inline">
            Book International And Domestic Flights
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 border border-zinc-800 rounded-xl overflow-hidden bg-[var(--surface-card)] divide-y md:divide-y-0 md:divide-x divide-zinc-800 shadow-lg">
          <div className="md:col-span-3 p-4 relative cursor-pointer hover:bg-[var(--surface-hover)] transition-all animate-smooth" onClick={() => setFromDropdown(!fromDropdown)}>
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)]">From</span>
            <div className="text-lg font-bold text-[var(--foreground)] mt-1">{fromCity.name}</div>
            <div className="text-xs text-[var(--text-muted)] truncate">{fromCity.code}, {fromCity.airport}</div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSwap();
              }}
              className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full border border-[var(--border-gold-focus)] bg-[var(--surface-card)] hover:border-[var(--gold-primary)] text-[var(--gold-secondary)] hover:text-[var(--gold-primary)] transition-all flex items-center justify-center shadow-md cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            {fromDropdown && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-[var(--surface-overlay)] border border-[var(--border-gold-focus)] rounded-lg shadow-2xl z-50 p-2 text-left max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                {popularCities.map((city) => (
                  <div
                    key={city.code}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFromCity(city);
                      setFromDropdown(false);
                    }}
                    className="p-2 hover:bg-[var(--gold-muted)] rounded flex items-center justify-between text-sm cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-[var(--foreground)]">{city.name} ({city.code})</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{city.airport}</div>
                    </div>
                    {fromCity.code === city.code && <Check className="w-4 h-4 text-[var(--gold-primary)]" />}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3 p-4 relative cursor-pointer hover:bg-[var(--surface-hover)] transition-all animate-smooth" onClick={() => setToDropdown(!toDropdown)}>
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)]">To</span>
            <div className="text-lg font-bold text-[var(--foreground)] mt-1">{toCity.name}</div>
            <div className="text-xs text-[var(--text-muted)] truncate">{toCity.code}, {toCity.airport}</div>

            {toDropdown && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-[var(--surface-overlay)] border border-[var(--border-gold-focus)] rounded-lg shadow-2xl z-50 p-2 text-left max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                {popularCities.map((city) => (
                  <div
                    key={city.code}
                    onClick={(e) => {
                      e.stopPropagation();
                      setToCity(city);
                      setToDropdown(false);
                    }}
                    className="p-2 hover:bg-[var(--gold-muted)] rounded flex items-center justify-between text-sm cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-[var(--foreground)]">{city.name} ({city.code})</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{city.airport}</div>
                    </div>
                    {toCity.code === city.code && <Check className="w-4 h-4 text-[var(--gold-primary)]" />}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-2 p-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-all">
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Departure</span>
            </span>
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="bg-transparent border-0 text-[var(--foreground)] font-bold mt-1 focus:outline-none focus:ring-0 w-full text-sm block cursor-pointer"
            />
          </div>

          <div className="md:col-span-2 p-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-all">
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Return</span>
            </span>
            {tripType === "one-way" ? (
              <button
                onClick={() => {
                  setTripType("round-trip");
                  setReturnDate("2026-07-27");
                }}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all mt-2 text-left block"
              >
                Tap to add a return date for bigger discounts
              </button>
            ) : (
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="bg-transparent border-0 text-[var(--foreground)] font-bold mt-1 focus:outline-none focus:ring-0 w-full text-sm block cursor-pointer"
              />
            )}
          </div>

          <div className="md:col-span-2 p-4 relative cursor-pointer hover:bg-[var(--surface-hover)] transition-all animate-smooth" onClick={() => setPassengerDropdown(!passengerDropdown)}>
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Users className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Travellers & Cabin</span>
            </span>
            <div className="text-lg font-bold text-[var(--foreground)] mt-1 flex items-center gap-1">
              <span>{adults + childrenCount}</span>
              <span className="text-xs text-[var(--text-muted)] font-normal">Traveller</span>
            </div>
            <div className="text-xs text-[var(--text-muted)] truncate">{cabinClass}</div>

            {passengerDropdown && (
              <div className="absolute right-0 top-full mt-1 bg-[var(--surface-overlay)] border border-[var(--border-gold-focus)] rounded-lg shadow-2xl z-50 p-4 text-left w-64 animate-in fade-in slide-in-from-top-2 duration-200" onClick={(e) => e.stopPropagation()}>
                <div className="mb-4">
                  <div className="text-xs font-semibold text-[var(--gold-secondary)] mb-2">Adults</div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => setAdults(num)}
                        className={`w-8 h-8 rounded text-sm transition-all ${
                          adults === num ? "gold-gradient-bg text-white font-bold" : "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border-gold)] hover:bg-[var(--gold-muted)]"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-[var(--gold-secondary)] mb-2">Children</div>
                  <div className="flex items-center gap-2">
                    {[0, 1, 2, 3].map((num) => (
                      <button
                        key={num}
                        onClick={() => setChildrenCount(num)}
                        className={`w-8 h-8 rounded text-sm transition-all ${
                          childrenCount === num ? "gold-gradient-bg text-white font-bold" : "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border-gold)] hover:bg-[var(--gold-muted)]"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-[var(--gold-secondary)] mb-2">Cabin Class</div>
                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    {["Economy", "Premium Economy", "Business", "First Class"].map((cls) => (
                      <button
                        key={cls}
                        onClick={() => setCabinClass(cls)}
                        className={`py-1.5 px-2 rounded text-left transition-all ${
                          cabinClass === cls ? "gold-gradient-bg text-white font-semibold" : "bg-[var(--background)] text-[var(--text-muted)] border border-[var(--border-gold)] hover:bg-[var(--gold-muted)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setPassengerDropdown(false)}
                  className="w-full py-2 bg-[var(--gold-primary)] hover:bg-[var(--gold-secondary)] text-white font-bold rounded text-xs text-center transition-all"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="text-xs text-[var(--gold-secondary)] font-semibold mb-3">Select A Special Fare</div>
          <div className="flex flex-wrap gap-3">
            {["Regular", "Student", "Armed Forces", "Senior Citizen", "Doctor and Nurses"].map((fare) => (
              <button
                key={fare}
                onClick={() => setFareType(fare)}
                className={`py-2.5 px-4 rounded-lg text-xs font-medium border transition-all ${
                  fareType === fare
                    ? "bg-[var(--gold-muted)] border-[var(--gold-primary)] text-[var(--gold-primary)] shadow-sm font-semibold"
                    : "bg-[var(--surface-card)] border-[var(--border-gold)] text-[var(--text-muted)] hover:border-[var(--gold-primary)] hover:text-[var(--foreground)]"
                }`}
              >
                {fare}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderHotelsSearch = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--gold-secondary)] font-luxury tracking-widest">
            Book International And Premium Properties
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 border border-zinc-800 rounded-xl overflow-hidden bg-[var(--surface-card)] divide-y md:divide-y-0 md:divide-x divide-zinc-800 shadow-lg">
          <div className="md:col-span-5 p-4 relative cursor-pointer hover:bg-[var(--surface-hover)] transition-all animate-smooth" onClick={() => setHotelDropdown(!hotelDropdown)}>
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)]">City Or Area</span>
            <div className="text-lg font-bold text-[var(--foreground)] mt-1">{hotelCity.name}</div>
            <div className="text-xs text-[var(--text-muted)] truncate">{hotelCity.description}</div>

            {hotelDropdown && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-[var(--surface-overlay)] border border-[var(--border-gold-focus)] rounded-lg shadow-2xl z-50 p-2 text-left max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                {hotelCities.map((city) => (
                  <div
                    key={city.code}
                    onClick={(e) => {
                      e.stopPropagation();
                      setHotelCity(city);
                      setHotelDropdown(false);
                    }}
                    className="p-2 hover:bg-[var(--gold-muted)] rounded flex items-center justify-between text-sm cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-[var(--foreground)]">{city.name}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{city.description}</div>
                    </div>
                    {hotelCity.code === city.code && <Check className="w-4 h-4 text-[var(--gold-primary)]" />}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-2 p-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-all">
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Check-in</span>
            </span>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              className="bg-transparent border-0 text-[var(--foreground)] font-bold mt-1 focus:outline-none focus:ring-0 w-full text-sm block cursor-pointer"
            />
          </div>

          <div className="md:col-span-2 p-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-all">
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Check-out</span>
            </span>
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              className="bg-transparent border-0 text-[var(--foreground)] font-bold mt-1 focus:outline-none focus:ring-0 w-full text-sm block cursor-pointer"
            />
          </div>

          <div className="md:col-span-3 p-4 relative cursor-pointer hover:bg-[var(--surface-hover)] transition-all animate-smooth" onClick={() => setHotelGuestsDropdown(!hotelGuestsDropdown)}>
            <span className="text-[10px] uppercase tracking-wider text-[var(--gold-secondary)] flex items-center gap-1">
              <Users className="w-3 h-3 text-[var(--gold-primary)]" />
              <span>Rooms & Guests</span>
            </span>
            <div className="text-lg font-bold text-[var(--foreground)] mt-1 flex items-center gap-1">
              <span>{hotelRooms} Room, {hotelGuests} Guests</span>
            </div>
            <div className="text-xs text-[var(--text-muted)] truncate">Premium Suite Option Enabled</div>

            {hotelGuestsDropdown && (
              <div className="absolute right-0 top-full mt-1 bg-[var(--surface-overlay)] border border-[var(--border-gold-focus)] rounded-lg shadow-2xl z-50 p-4 text-left w-64 animate-in fade-in slide-in-from-top-2 duration-200" onClick={(e) => e.stopPropagation()}>
                <div className="mb-4">
                  <div className="text-xs font-semibold text-[var(--gold-secondary)] mb-2">Rooms</div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        onClick={() => setHotelRooms(num)}
                        className={`w-8 h-8 rounded text-sm transition-all ${
                          hotelRooms === num ? "gold-gradient-bg text-white font-bold" : "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border-gold)] hover:bg-[var(--gold-muted)]"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-[var(--gold-secondary)] mb-2">Adult Guests</div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 4, 6].map((num) => (
                      <button
                        key={num}
                        onClick={() => setHotelGuests(num)}
                        className={`w-8 h-8 rounded text-sm transition-all ${
                          hotelGuests === num ? "gold-gradient-bg text-white font-bold" : "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border-gold)] hover:bg-[var(--gold-muted)]"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setHotelGuestsDropdown(false)}
                  className="w-full py-2 bg-[var(--gold-primary)] hover:bg-[var(--gold-secondary)] text-white font-bold rounded text-xs text-center transition-all"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderComingSoon = () => {
    return (
      <div className="py-12 text-center">
        <Briefcase className="w-12 h-12 text-[var(--gold-primary)]/40 mx-auto mb-4 animate-pulse" />
        <h4 className="text-lg font-luxury text-[var(--gold-primary)] mb-1">Coming Soon</h4>
        <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
          We are currently crafting bespoke experiences for this section. Please search for flights or hotels in the meantime.
        </p>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[var(--border-gold)] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--gold-primary)]/5 rounded-full filter blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--gold-secondary)]/5 rounded-full filter blur-3xl -z-10"></div>

        {activeTab === "flights" && renderFlightsSearch()}
        {activeTab === "hotels" && renderHotelsSearch()}
        {activeTab !== "flights" && activeTab !== "hotels" && renderComingSoon()}

        {(activeTab === "flights" || activeTab === "hotels") && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleSearchSubmit}
              className="px-14 py-4 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover hover:scale-105 shadow-xl hover:shadow-[var(--gold-primary)]/20 transition-all font-luxury text-base tracking-widest"
            >
              Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
