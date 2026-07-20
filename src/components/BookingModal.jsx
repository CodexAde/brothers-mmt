"use client";

import { useState } from "react";
import { X, Calendar, User, Mail, CreditCard, CheckCircle2, ShieldAlert, Award } from "lucide-react";

export default function BookingModal({ bookingItem, user, onBookingComplete, onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(user || "");
  const [age, setAge] = useState("");
  const [step, setStep] = useState("details");
  const [error, setError] = useState("");
  const [refNum, setRefNum] = useState("");

  if (!bookingItem) return null;

  const validateEmail = (val) => {
    const authorized = [
      "adarshrpandey10@gmail.com",
      "aakashsudan190@gmail.com",
      "business.stallers@gmail.com"
    ];
    if (authorized.includes(val)) return true;
    if (val.endsWith("@codevern.com")) return true;
    return false;
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName || !email || !age) {
      setError("Please fill all details");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please use an authorized test email address");
      return;
    }

    setStep("payment");
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setRefNum(`BTT-${Math.floor(100000 + Math.random() * 900000)}`);
    setStep("confirmed");
  };

  const calculateTotal = () => {
    const base = bookingItem.details.price;
    const tax = Math.round(base * 0.18);
    const insurance = 299;
    return {
      base,
      tax,
      insurance,
      total: base + tax + insurance
    };
  };

  const pricing = calculateTotal();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-8 px-4">
      <div className="relative w-full max-w-2xl bg-[var(--surface-card)] border border-[var(--border-gold-focus)] rounded-2xl overflow-hidden shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-colors z-10 cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="gold-gradient-bg px-6 py-4 text-white font-luxury flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg tracking-wider">Confirm Booking</h3>
            <span className="text-[10px] tracking-widest uppercase">Brothers Tour And Travels</span>
          </div>
          <Award className="w-6 h-6 text-white" />
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-6">
            {step === "details" && (
              <form onSubmit={handleNextStep} className="space-y-4">
                <h4 className="text-sm font-luxury text-[var(--gold-primary)] tracking-wider border-b border-[var(--border-gold)] pb-2">
                  Traveller Details
                </h4>

                <div className="space-y-1">
                  <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-secondary)]" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter traveller full name"
                      className="w-full pl-9 pr-4 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Age</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="120"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Age"
                      className="w-full px-3 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Gender</label>
                    <select className="w-full px-3 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--text-muted)] text-sm">
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Contact Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-secondary)]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter test email address"
                      className="w-full pl-9 pr-4 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-500 text-xs bg-red-50 py-2 px-3 rounded border border-red-200">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[var(--gold-primary)] hover:bg-[var(--gold-secondary)] text-white font-bold rounded-lg text-xs font-luxury tracking-widest transition-all mt-4 cursor-pointer"
                >
                  Continue To Payment
                </button>
              </form>
            )}

            {step === "payment" && (
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <h4 className="text-sm font-luxury text-[var(--gold-primary)] tracking-wider border-b border-[var(--border-gold)] pb-2">
                  Secure Checkout
                </h4>

                <div className="p-3 bg-[var(--background)] rounded border border-[var(--border-gold)] text-xs text-[var(--text-muted)] space-y-1">
                  <div>Traveller: <span className="text-[var(--foreground)] font-bold">{fullName}</span> ({age} Yrs)</div>
                  <div>Email: <span className="text-[var(--foreground)] font-bold">{email}</span></div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3 w-4 h-4 text-[var(--gold-secondary)]" />
                    <input
                      type="text"
                      required
                      pattern="\d{16}"
                      maxLength="16"
                      placeholder="XXXX XXXX XXXX XXXX"
                      className="w-full pl-9 pr-4 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">Expiry</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength="5"
                      className="w-full px-3 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm text-center"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-wider block">CVV</label>
                    <input
                      type="password"
                      required
                      pattern="\d{3}"
                      maxLength="3"
                      placeholder="XXX"
                      className="w-full px-3 py-2.5 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] text-[var(--foreground)] text-sm text-center"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 gold-gradient-bg gold-gradient-hover text-white font-bold rounded-lg text-xs font-luxury tracking-widest transition-all mt-4 cursor-pointer"
                >
                  Pay ₹{pricing.total.toLocaleString("en-IN")}
                </button>
              </form>
            )}

            {step === "confirmed" && (
              <div className="text-center py-6 space-y-4 animate-in fade-in zoom-in duration-300">
                <CheckCircle2 className="w-16 h-16 text-[var(--gold-primary)] mx-auto animate-bounce" />
                <div>
                  <h4 className="text-xl font-luxury text-[var(--gold-primary)] tracking-wider">Booking Confirmed</h4>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Thank you for choosing Brothers Tour And Travels</p>
                </div>

                <div className="p-4 rounded-xl border border-dashed border-[var(--border-gold-focus)] bg-[var(--background)] text-left text-xs space-y-2 relative">
                  <div className="flex justify-between font-bold text-[var(--foreground)] border-b border-[var(--border-gold)] pb-2">
                    <span>Reference: {refNum}</span>
                    <span className="text-[var(--gold-primary)]">First Class Suite</span>
                  </div>
                  <div className="text-[var(--text-muted)] space-y-1 pt-1">
                    <div>Guest: <span className="text-[var(--foreground)] font-semibold">{fullName}</span></div>
                    <div>Item: <span className="text-[var(--foreground)] font-semibold">{bookingItem.details.airline || bookingItem.details.name}</span></div>
                    <div>Route/Area: <span className="text-[var(--foreground)] font-semibold">
                      {bookingItem.type === "flight"
                        ? `${bookingItem.query.from.code} ➔ ${bookingItem.query.to.code}`
                        : `${bookingItem.query.city.name}`}
                    </span></div>
                    <div>Date: <span className="text-[var(--foreground)] font-semibold">
                      {bookingItem.type === "flight"
                        ? bookingItem.query.departureDate
                        : bookingItem.query.checkInDate}
                    </span></div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onBookingComplete({
                      id: refNum,
                      details: {
                        fullName,
                        age,
                        email,
                        totalPrice: pricing.total,
                        bookingItem
                      }
                    });
                    onClose();
                  }}
                  className="px-8 py-2.5 bg-[var(--gold-primary)] hover:bg-[var(--gold-secondary)] text-white font-bold rounded-full text-xs font-luxury tracking-widest transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-5 bg-[var(--background)] border border-[var(--border-gold)] rounded-xl p-5 h-fit space-y-4">
            <h4 className="text-xs font-luxury text-[var(--gold-primary)] tracking-wider border-b border-[var(--border-gold)] pb-2">
              Fare Summary
            </h4>

            <div className="text-xs space-y-2 border-b border-[var(--border-gold)] pb-3">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Base Fare</span>
                <span className="text-[var(--foreground)]">₹{pricing.base.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Luxury GST (18%)</span>
                <span className="text-[var(--foreground)]">₹{pricing.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Trip Protection</span>
                <span className="text-[var(--foreground)]">₹{pricing.insurance.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex justify-between text-sm font-bold pt-1">
              <span className="text-[var(--gold-secondary)]">Total Amount</span>
              <span className="text-[var(--gold-primary)] font-extrabold text-base">₹{pricing.total.toLocaleString("en-IN")}</span>
            </div>

            <div className="pt-2">
              <div className="text-[10px] text-[var(--text-muted)] bg-[var(--surface-card)] p-3 rounded border border-[var(--border-gold)] flex items-start gap-2 leading-relaxed">
                <Calendar className="w-3.5 h-3.5 text-[var(--gold-primary)] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[var(--foreground)] block">Cancellation Policy</span>
                  Free cancellation up to 24 hours prior to travel date.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
