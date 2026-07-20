"use client";

import { useState } from "react";
import { MessageSquare, X, Award } from "lucide-react";

export default function QuickHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const [msgCount, setMsgCount] = useState(0);
  const [messages, setMessages] = useState([
    {
      id: "m1",
      sender: "bot",
      text: "Hello, welcome to Brothers Tour And Travels! How may I assist you with your luxury travel plans today?"
    }
  ]);

  const quickQuestions = [
    {
      q: "Upgrade to First Class?",
      a: "Yes, you can request an upgrade. Contact our booking suite at luxury@codevern.com with your booking reference."
    },
    {
      q: "How to cancel booking?",
      a: "Cancellations made up to 24 hours prior to travel are fully refunded. Open 'My Trips' or email business.stallers@gmail.com."
    },
    {
      q: "Authorized test emails?",
      a: "We authorize adarshrpandey10@gmail.com, aakashsudan190@gmail.com, business.stallers@gmail.com, and @codevern.com."
    }
  ];

  const handleQuestionClick = (q, a) => {
    const currentCount = msgCount;
    const userMsg = { id: `u-${currentCount}`, sender: "user", text: q };
    const botMsg = { id: `b-${currentCount + 1}`, sender: "bot", text: a };

    setMessages((prev) => [...prev, userMsg]);
    setMsgCount((prev) => prev + 2);
    setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full gold-gradient-bg gold-gradient-hover text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
          title="Quick Assistant"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      ) : (
        <div className="w-80 sm:w-96 h-[450px] bg-[var(--surface-card)] border border-[var(--border-gold-focus)] rounded-2xl shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-bottom-6 duration-300">
          <div className="gold-gradient-bg px-4 py-3.5 text-white font-luxury flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Award className="w-5 h-5" />
              <div>
                <span className="font-bold text-sm tracking-wide block">Concierge Assistant</span>
                <span className="text-[8px] uppercase tracking-wider">Brothers Luxury Care</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-black/10 rounded transition-all text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-2 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "gold-gradient-bg text-white font-semibold"
                      : "bg-[var(--background)] border border-[var(--border-gold)] text-[var(--foreground)]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-[var(--border-gold)] space-y-3 bg-[var(--background)]">
            <span className="text-[10px] text-[var(--gold-secondary)] block font-medium">Quick Queries</span>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleQuestionClick(item.q, item.a)}
                  className="px-3 py-1.5 rounded-full border border-[var(--border-gold)] bg-[var(--surface-card)] hover:border-[var(--gold-primary)] text-[10px] text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-all text-left cursor-pointer"
                >
                  {item.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
