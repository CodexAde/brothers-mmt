"use client";

import { useState } from "react";
import { X, Mail, ShieldAlert } from "lucide-react";

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter email");
      return;
    }

    if (validateEmail(email)) {
      onLoginSuccess(email);
      onClose();
    } else {
      setError("This email is not authorized for testing");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md p-8 rounded-lg glass-card border border-[var(--border-gold)] text-center animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-2xl font-luxury text-[var(--gold-primary)] mb-2 tracking-wider">
          Verify Access
        </h3>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          Please sign in with an authorized test email address
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-[var(--gold-secondary)]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter test email address"
              className="w-full pl-10 pr-4 py-3 bg-[var(--background)] border border-[var(--border-gold)] rounded-md focus:outline-none focus:border-[var(--gold-primary)] focus:ring-1 focus:ring-[var(--gold-primary)] text-[var(--foreground)] transition-all placeholder-[var(--text-muted)]/50 text-sm"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-xs justify-center bg-red-50 py-2 rounded border border-red-200">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-md font-medium text-white gold-gradient-bg gold-gradient-hover shadow-lg hover:shadow-[var(--gold-primary)]/10 transition-all font-luxury tracking-widest cursor-pointer"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-6 border-t border-[var(--border-gold)] pt-4">
          <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">
            Authorized domains: @codevern.com or test list.
          </p>
        </div>
      </div>
    </div>
  );
}
