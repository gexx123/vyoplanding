"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  source: string;
  stars: number;
  date?: string;
  initial: string;
  color: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Vyop has made managing my kirana store much easier. Earlier, keeping track of inventory and product categories took a lot of manual effort, but now everything stays neatly organized in one place. Setting up my online catalog was also super quick, and the fact that it supports both barcode scanning and loose (unbarcoded) items with AI vision is a big plus. The digital ledger and voice billing features work smoothly and save time at the counter. Definitely recommend it to other shopkeepers.",
    name: "Shaikhu",
    role: "Kirana Store Owner",
    source: "Play Store",
    stars: 5,
    date: "Dec 2026",
    initial: "S",
    color: "#D4952A",
  },
  {
    quote:
      "Excellent application! Very easy to add and manage business products. All features and controls are user-friendly and make running my business much easier. Really happy with Vyop POS. Highly recommended.",
    name: "Shiva",
    role: "Business Owner",
    source: "Play Store",
    stars: 5,
    date: "Dec 2026",
    initial: "S",
    color: "#0D9488",
  },
  {
    quote:
      "With Vyop I can now add items and scan bills in seconds. I like the barcode and no barcode feature — when a product doesn't have a barcode, it can still scan it. Vyop is making my shop run smoothly.",
    name: "Faisal Qureshi",
    role: "Retail Store Owner",
    source: "Play Store",
    stars: 5,
    date: "Oct 2026",
    initial: "F",
    color: "#0D9488",
  },
  {
    quote:
      "Really good, I love how it handles my hotel as well as restaurant.",
    name: "Aayush Sharma",
    role: "Hotel & Restaurant Owner",
    source: "Play Store",
    stars: 5,
    date: "Nov 2026",
    initial: "A",
    color: "#7C3AED",
  },
  {
    quote:
      "This app has many features which is making my shop work very smooth and fast. I would highly recommend this app.",
    name: "Mukesh Kumawat",
    role: "Shop Owner",
    source: "Play Store",
    stars: 5,
    date: "Nov 2026",
    initial: "M",
    color: "#2563EB",
  },
  {
    quote:
      "Very good app for all kinds of shops. Here you can manage inventory, bills, expenses, credits and more. Nice user interface and experience. Working very well and fast, and the AI makes it easy for people who don't know much English to do any task by their voice.",
    name: "Sahil Kumar",
    role: "Retail Store Owner",
    source: "Play Store",
    stars: 5,
    date: "Jun 2026",
    initial: "S",
    color: "#1E2340",
  },
  {
    quote:
      "Best App For Shopkeepers And Bill Generation. Makes billing and invoice generation so much easier for daily shopkeeping.",
    name: "Satyanarayan Yadav",
    role: "Merchant & Shopkeeper",
    source: "Play Store",
    stars: 5,
    date: "Nov 2026",
    initial: "S",
    color: "#D4952A",
  },
  {
    quote:
      "Bahut simple hai, humara bada bhai bhi easily use kar leta hai. Koi training nahi chahiye.",
    name: "Baba Lal",
    role: "Retail Store Owner",
    source: "Play Store",
    stars: 5,
    date: "Sep 2026",
    initial: "B",
    color: "#D4952A",
  },
  {
    quote:
      "App bahut acha laga. Bas selling or staff payment mein UPI select karun to optional UTR/RRN no. aur dynamic UPI QR ka option bhi add kar do.",
    name: "Sukhamoy",
    role: "Retail Merchant",
    source: "Play Store",
    stars: 4,
    date: "Nov 2026",
    initial: "S",
    color: "#059669",
  },
  {
    quote:
      "Voice billing in Hindi saves a lot of time during morning counter rush. Quick and easy to use.",
    name: "Anshul",
    role: "General Store Merchant",
    source: "Play Store",
    stars: 5,
    initial: "A",
    color: "#1E2340",
  },
  {
    quote:
      "Good app for quick mobile billing and receipt generation. Simple, reliable, and runs smoothly on Android.",
    name: "Gaurav Dhole",
    role: "Retail Business Owner",
    source: "Play Store",
    stars: 5,
    date: "Nov 2026",
    initial: "G",
    color: "#4F46E5",
  },
  {
    quote:
      "Good billing software for retail shop counter. Great user experience and reliable daily invoicing.",
    name: "Surat Ali Khan",
    role: "Store Owner",
    source: "Play Store",
    stars: 5,
    date: "Nov 2026",
    initial: "S",
    color: "#2563EB",
  },
  {
    quote:
      "Nice app for quick barcode scanning and daily billing. Works smoothly for our shop.",
    name: "Sandeep Barwasiya",
    role: "Shop Owner",
    source: "Play Store",
    stars: 5,
    date: "Oct 2026",
    initial: "S",
    color: "#D97706",
  },
  {
    quote:
      "Good experience with smartphone barcode scanning. Simple invoice generation on phone.",
    name: "Vivek Kumawat",
    role: "Kirana Merchant",
    source: "Play Store",
    stars: 5,
    date: "Jul 2026",
    initial: "V",
    color: "#059669",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < count ? "#F59E0B" : "#E5E7EB"}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function SourcePill({ source, date }: { source: string; date?: string }) {
  return (
    <a
      href="https://play.google.com/store/apps/details?id=com.vyop.app"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-full font-medium transition-colors hover:bg-slate-100 shrink-0"
      style={{
        background: "var(--bg-surface)",
        color: "var(--text-secondary)",
        fontFamily: "var(--font-body)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
        <path
          d="M3.609 1.814L13.792 12 3.61 22.186a1.597 1.597 0 01-.61-.926V2.74c0-.363.15-.71.61-.926z"
          fill="#00C1A6"
        />
        <path
          d="M17.18 8.613l-3.388 3.387 3.388 3.387 3.827-2.187c1.09-.623 1.09-1.642 0-2.265l-3.827-2.322z"
          fill="#FFBA00"
        />
        <path
          d="M3.609 1.814L15.352 8.52 13.792 12 3.609 1.814z"
          fill="#00E676"
        />
        <path
          d="M3.609 22.186L13.792 12l1.56 3.48-11.743 6.706z"
          fill="#FF3D00"
        />
      </svg>
      <span>{date ? `${source} · ${date}` : source}</span>
    </a>
  );
}

export default function Testimonials() {
  const [expandedName, setExpandedName] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const offset = direction === "left" ? -360 : 360;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="py-24 overflow-hidden" style={{ background: "var(--bg-surface)" }}>
      <motion.div
        className="relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
        }}
      >
        <div className="text-center mb-12 px-6">
          <motion.a
            variants={fadeUpVariants}
            href="https://play.google.com/store/apps/details?id=com.vyop.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 border transition-colors hover:bg-amber-50"
            style={{
              background: "rgba(212, 149, 42, 0.08)",
              borderColor: "rgba(212, 149, 42, 0.25)",
              color: "#B47818",
            }}
          >
            <span className="text-amber-500 text-xs font-bold">4.8 ★</span>
            <span className="text-xs font-semibold tracking-wide">
              19 Verified Reviews on Google Play
            </span>
          </motion.a>

          <motion.h2
            variants={fadeUpVariants}
            className="font-bold tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              color: "var(--text-primary)",
            }}
          >
            Dukandaaron Ki Zubaani
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm md:text-base mt-2.5 max-w-lg mx-auto"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-body)",
            }}
          >
            Real feedback shared by Indian retail shopkeepers, kirana owners, and restaurants using Vyop POS.
          </motion.p>
        </div>

        {/* Navigation Controls + Single Non-Duplicated Scroll Carousel */}
        <motion.div variants={fadeUpVariants} className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-end gap-2 mb-4 px-2">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              aria-label="Scroll reviews left"
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-700 hover:border-amber-400 hover:text-amber-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              aria-label="Scroll reviews right"
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-700 hover:border-amber-400 hover:text-amber-700 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t) => {
              const isLong = t.quote.length > 130;
              const isExpanded = expandedName === t.name;
              const displayQuote =
                isLong && !isExpanded
                  ? t.quote.slice(0, 125).trim() + "..."
                  : t.quote;

              return (
                <div
                  key={t.name}
                  className="p-6 flex-shrink-0 snap-start bg-white rounded-[20px] border border-[rgba(0,0,0,0.06)] shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="w-72 md:w-80 flex flex-col justify-between h-full">
                    <div>
                      <Stars count={t.stars} />

                      <p
                        className="mb-5 italic leading-relaxed text-left"
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "15px",
                          color: "var(--text-secondary)",
                          minHeight: isExpanded ? "auto" : "76px",
                        }}
                      >
                        &ldquo;{displayQuote}&rdquo;
                        {isLong && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedName(isExpanded ? null : t.name);
                            }}
                            className="text-amber-600 hover:text-amber-700 font-semibold text-xs ml-1.5 cursor-pointer underline underline-offset-2 not-italic inline-block"
                          >
                            {isExpanded ? "Read less" : "Read more"}
                          </button>
                        )}
                      </p>
                    </div>

                    <div>
                      <div
                        className="h-px mb-4"
                        style={{ background: "var(--border-subtle)" }}
                      />

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{
                              background: `${t.color}15`,
                              color: t.color,
                              fontFamily: "var(--font-display)",
                            }}
                          >
                            {t.initial}
                          </div>
                          <div className="min-w-0">
                            <div
                              className="text-sm font-bold truncate"
                              style={{
                                color: "var(--text-primary)",
                                fontFamily: "var(--font-body)",
                              }}
                            >
                              {t.name}
                            </div>
                            <div
                              className="text-xs font-medium truncate"
                              style={{
                                color: "var(--text-muted)",
                                fontFamily: "var(--font-body)",
                              }}
                            >
                              {t.role}
                            </div>
                          </div>
                        </div>
                        <SourcePill source={t.source} date={t.date} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
