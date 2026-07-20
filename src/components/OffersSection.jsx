"use client";

import { useState } from "react";
import Image from "next/image";
import { Gift, Copy, Check } from "lucide-react";

export default function OffersSection() {
  const [copiedCode, setCopiedCode] = useState("");

  const offers = [
    {
      id: "o1",
      title: "Maldives Overwater Bungalow",
      description: "Enjoy private villas and complimentary butler service.",
      discount: "Save Up To ₹25,000",
      code: "ROYALGOLD",
      tag: "Limited Offer",
      image: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=compress&w=400&h=250&fit=crop"
    },
    {
      id: "o2",
      title: "Swiss Alps Chalet Package",
      description: "Skiing experience with gourmet dining in the mountains.",
      discount: "Save Up To ₹35,000",
      code: "ALPSVIP",
      tag: "Best Seller",
      image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=compress&w=400&h=250&fit=crop"
    },
    {
      id: "o3",
      title: "Scenic Mountain Road Trip",
      description: "Drive through majestic valley routes in a premium open top convertible.",
      discount: "Save Up To ₹15,000",
      code: "MOUNTAINVIP",
      tag: "Special Offer",
      image: "https://images.pexels.com/photos/37764853/pexels-photo-37764853/free-photo-of-group-of-friends-on-a-scenic-mountain-road-trip.jpeg?auto=compress&w=1260&h=750&dpr=2"
    },
    {
      id: "o4",
      title: "The Taj Mahal Suite Tour",
      description: "Relive classic royal heritage at historical luxury properties.",
      discount: "Get 20% Off Services",
      code: "TAJLUXURY",
      tag: "Royal Heritage",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=compress&w=400&h=250&fit=crop"
    }
  ];

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-[10px] text-[var(--gold-secondary)] uppercase tracking-[0.25em] font-luxury block">
            Bespoke Offers
          </span>
          <h2 className="text-xl sm:text-2xl font-luxury text-[var(--gold-primary)] tracking-wider mt-1">
            Exclusive Packages For You
          </h2>
        </div>
        <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all cursor-pointer">
          <Gift className="w-4 h-4 text-[var(--gold-primary)]" />
          <span>View All Deals</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="glass-card border border-[var(--border-gold)] hover:border-[var(--gold-primary)]/40 rounded-2xl overflow-hidden transition-all duration-300 relative group flex flex-col justify-between"
          >
            <div className="relative h-44 w-full">
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full border border-[var(--gold-primary)]/30 bg-black/60 text-[8px] text-[var(--gold-primary)] font-bold tracking-wider">
                {offer.tag}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-luxury text-[var(--foreground)] font-bold tracking-wide">
                  {offer.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {offer.description}
                </p>
              </div>

              <div className="border-t border-[var(--border-gold)] pt-4 space-y-3">
                <span className="text-xs font-extrabold text-[var(--gold-primary)] block">
                  {offer.discount}
                </span>
                <div className="flex items-center justify-between bg-[var(--background)] rounded border border-[var(--border-gold)] p-2 text-xs">
                  <code className="text-[var(--foreground)] font-mono tracking-wider font-bold">{offer.code}</code>
                  <button
                    onClick={() => handleCopyCode(offer.code)}
                    className="p-1 rounded hover:bg-[var(--gold-muted)] text-[var(--gold-secondary)] hover:text-[var(--gold-primary)] transition-all cursor-pointer"
                    title="Copy Promo Code"
                  >
                    {copiedCode === offer.code ? (
                      <Check className="w-4 h-4 text-[var(--gold-primary)]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
