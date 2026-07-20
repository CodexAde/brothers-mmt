"use client";

import { Plane, Calendar, User, Compass, HelpCircle, FileText, Trash2, ShieldCheck, Ticket } from "lucide-react";

export default function TripsDashboard({ bookings, onCancelBooking, onNavigateToSearch }) {
  const handleReceipt = (booking) => {
    const receiptText = `
Brothers Tour And Travels - Receipt
Reference: ${booking.id}
Passenger: ${booking.details.fullName} (${booking.details.age} Yrs)
Item: ${booking.details.bookingItem.details.airline || booking.details.bookingItem.details.name}
Details: ${booking.details.bookingItem.type === "flight" ? "Flight Suite Booking" : "Luxury Accommodation"}
Date: ${booking.details.bookingItem.type === "flight" ? booking.details.bookingItem.query.departureDate : booking.details.bookingItem.query.checkInDate}
Total Paid: ₹${booking.details.totalPrice.toLocaleString("en-IN")}
Thank you for traveling in luxury with trust.
    `.trim();

    navigator.clipboard.writeText(receiptText);
    alert("Receipt details copied to clipboard!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-in fade-in duration-300">
      <div>
        <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-[0.25em] font-luxury block">
          Client Area
        </span>
        <h2 className="text-xl sm:text-2xl font-luxury text-[var(--gold-primary)] tracking-wider mt-1">
          My Bookings Dashboard
        </h2>
      </div>

      {bookings && bookings.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="glass-card border border-[var(--border-gold)] hover:border-[var(--gold-primary)]/40 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-gold)] pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-[var(--gold-primary)]" />
                    <span className="font-bold text-[var(--foreground)] font-mono tracking-wider">{booking.id}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[var(--gold-muted)] border border-[var(--gold-primary)]/20 text-[10px] text-[var(--gold-primary)] font-bold">
                    Confirmed & Secured
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Service Details</span>
                    <div className="text-sm font-bold text-[var(--foreground)]">
                      {booking.details.bookingItem.details.airline || booking.details.bookingItem.details.name}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] leading-relaxed">
                      {booking.details.bookingItem.type === "flight" ? (
                        <span>Luxury Flight Suite • {booking.details.bookingItem.details.cabin || "First Class"}</span>
                      ) : (
                        <span>Premium Stay Suite • Exclusive Access</span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Traveller Details</span>
                    <div className="font-semibold text-[var(--foreground)] flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
                      <span>{booking.details.fullName} ({booking.details.age} Yrs)</span>
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] truncate">{booking.details.email}</div>
                  </div>

                  <div className="space-y-1 pt-2">
                    <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Departure / Check-in</span>
                    <div className="font-semibold text-[var(--foreground)] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
                      <span>
                        {booking.details.bookingItem.type === "flight"
                          ? booking.details.bookingItem.query.departureDate
                          : booking.details.bookingItem.query.checkInDate}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 pt-2">
                    <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Amount Paid</span>
                    <div className="text-sm font-bold text-[var(--gold-primary)]">
                      ₹{booking.details.totalPrice.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-gold)] pt-4 flex justify-between gap-4">
                  <button
                    onClick={() => handleReceipt(booking)}
                    className="px-4 py-2 rounded-full border border-[var(--border-gold)] hover:border-[var(--gold-primary)] bg-[var(--background)] hover:bg-[var(--gold-muted)] text-[var(--text-muted)] hover:text-[var(--gold-primary)] text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Download Receipt</span>
                  </button>

                  <button
                    onClick={() => onCancelBooking(booking.id)}
                    className="px-4 py-2 rounded-full border border-red-200 hover:border-red-500 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Booking</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card border border-[var(--border-gold)] rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-luxury text-[var(--gold-primary)] tracking-wider border-b border-[var(--border-gold)] pb-2 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[var(--gold-primary)]" />
                <span>Travel Concierge Status</span>
              </h4>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                As a Brothers Tour And Travels member, all your flight and suite arrangements are fully insured. Enjoy 24/7 priority support during travel.
              </p>

              <div className="pt-2">
                <div className="text-[10px] text-[var(--text-muted)] bg-[var(--background)] p-3 rounded border border-[var(--border-gold)] flex items-start gap-2 leading-relaxed">
                  <HelpCircle className="w-4 h-4 text-[var(--gold-primary)] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[var(--foreground)] block">Need Custom Changes?</span>
                    Connect with our luxury travel desk directly through the concierge chatbot at the bottom-right corner.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 glass-card border border-[var(--border-gold)] rounded-2xl max-w-xl mx-auto space-y-6">
          <Compass className="w-16 h-16 text-[var(--gold-primary)]/20 mx-auto animate-spin" style={{ animationDuration: "12s" }} />
          <div className="space-y-2">
            <h4 className="text-lg font-luxury text-[var(--gold-primary)]">No Active Bookings</h4>
            <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
              Explore our premium flight cabins, luxury overwater stays, and classic road trip packages to plan your next retreat.
            </p>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigateToSearch("flights")}
              className="px-6 py-2.5 rounded-full font-bold text-white gold-gradient-bg gold-gradient-hover text-xs tracking-wider transition-all cursor-pointer shadow-sm"
            >
              Explore Flights
            </button>
            <button
              onClick={() => onNavigateToSearch("hotels")}
              className="px-6 py-2.5 rounded-full font-bold text-[var(--gold-primary)] border border-[var(--gold-primary)]/40 hover:border-[var(--gold-primary)] bg-[var(--surface-card)] text-xs tracking-wider transition-all cursor-pointer shadow-sm"
            >
              Explore Hotels
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
