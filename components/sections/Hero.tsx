"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { useIsIOS } from "@/lib/useIsIOS";

import { Store } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const BUILT_FOR_CHIPS = [
  { name: "Kirana", icon: "🛒", href: "/solutions/kirana-grocery" },
  { name: "Vegetable", icon: "🥬", href: "/solutions/kirana-grocery" },
  { name: "Restaurant KOT", icon: "🍽️", href: "/solutions/restaurant-cafe" },
  { name: "Clothing", icon: "👗", href: "/solutions/clothing-apparel" },
  { name: "Pharmacy", icon: "💊", href: "/solutions/pharmacy-chemist" },
  { name: "Hardware", icon: "🔧", href: "/solutions/hardware-sanitary" },
  { name: "Electronics", icon: "📺", href: "/solutions/electronics-mobile" },
  { name: "Stationery", icon: "📚", href: "/solutions/stationery-bookshop" },
  { name: "Footwear", icon: "👟", href: "/solutions/footwear-shoes" },
  { name: "Electrical", icon: "💡", href: "/solutions/hardware-sanitary" },
  { name: "Cosmetics", icon: "💄", href: "/solutions/salon-beauty" },
  { name: "Salon", icon: "✂️", href: "/solutions/salon-beauty" },
  { name: "Auto Parts", icon: "⚙️", href: "/solutions/auto-parts" },
  { name: "Bike Dealership", icon: "🏍️", href: "/solutions/auto-parts" },
  { name: "Car Dealership", icon: "🚗", href: "/solutions/auto-parts" },
  { name: "Hotel", icon: "🏨", href: "/solutions/hotel-lodge" },
  { name: "Jewellery", icon: "💍", href: "/solutions/jewellery-watch" },
  { name: "Dairy", icon: "🥛", href: "/solutions/dairy-milk" },
  { name: "Bakery", icon: "🥐", href: "/solutions/bakery-sweet-shop" },
  { name: "Mobile Shop", icon: "📱", href: "/solutions/electronics-mobile" },
  { name: "Supermarket", icon: "🏪", href: "/solutions/supermarket-departmental" },
  { name: "Optical", icon: "👓", href: "/solutions/optical-eyewear" },
  { name: "Pet Shop", icon: "🐾", href: "/solutions/pet-shop" },
  { name: "Paan Shop", icon: "🍃", href: "/solutions/paan-tobacco" },
  { name: "Gift Shop", icon: "🎁", href: "/solutions/gift-handicraft" },
  { name: "Tiles & Marble", icon: "🏗️", href: "/solutions/tiles-marble" },
  { name: "Toy Shop", icon: "🧸", href: "/solutions/toy-shop" },
  { name: "Other", icon: "🏢", href: "/solutions/general-variety" },
];

export default function Hero() {
  const isIOS = useIsIOS();
  const { scrollYProgress } = useScroll();

  // Fade out and scale down as user scrolls
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  return (
    <section
      className="relative min-h-[80vh] lg:min-h-screen flex items-center justify-center overflow-x-hidden"
      style={{ backgroundColor: "#ffffff" }}
    >

      {/* Content Wrapper */}
      <motion.div 
        style={{ opacity, scale, y }}
        className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-between"
      >
        {/* Left Column: Text */}
        <div
          className="text-center lg:text-left flex flex-col items-center lg:items-start pt-24 pb-12 lg:py-0 w-full lg:w-1/2 px-6 sm:px-12 lg:px-12 xl:px-16 z-20"
        >


          {/* Badge */}
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs sm:text-sm font-semibold mb-4 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Vyop — Free AI Barcode Billing &amp; Mobile POS</span>
          </motion.div>

          {/* H1 */}
          <h1
            className="font-extrabold mb-6 tracking-tight flex flex-col gap-2 md:gap-3 w-full"
            style={{
              fontFamily: "var(--font-display)",
            }}
          >
            <span
              className="gradient-text leading-[1.1] text-4xl md:text-5xl lg:text-6xl"
            >
              Turn Your Phone into a Barcode Scanner
            </span>{" "}
            <span className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 tracking-normal mt-1">
              AI Voice Invoicing, Barcode POS &amp; Free Online Store
            </span>
          </h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUpVariants}
            className="mb-10 text-base md:text-lg lg:text-xl px-2 lg:px-0"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              maxWidth: "600px",
              lineHeight: 1.7,
            }}
          >
            Vyop is the free AI barcode billing &amp; mobile POS app for retail shops and businesses of every kind — from fashion and electronics to grocery, hardware, and dining. Turn your smartphone camera into a supermarket barcode scanner, create bills in seconds by voice, track stock, manage customer ledger, and launch a 0% commission free online store.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto px-4 sm:px-0"
          >
            {/* Desktop: Get Started Button */}
            <a
              href="https://vyop.shop/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-7 py-4 rounded-[14px] text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "var(--gradient-brand)",
                fontFamily: "var(--font-display)",
                fontSize: "16px",
                boxShadow: "var(--shadow-gold)",
              }}
            >
              Get Started
            </a>

            {/* Mobile: iOS "Get Started — Open Your Shop" vs Android Google Play Badge */}
            {isIOS ? (
              <a
                href="https://vyop.shop/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex md:hidden items-center justify-center gap-2.5 px-7 py-3.5 rounded-[14px] text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto shadow-md"
                style={{
                  background: "var(--gradient-brand)",
                  fontFamily: "var(--font-display)",
                  fontSize: "16px",
                  boxShadow: "var(--shadow-gold)",
                }}
              >
                <Store className="w-5 h-5 flex-shrink-0" />
                <span>Get Started — Open Your Shop</span>
              </a>
            ) : (
              <a
                href="https://play.google.com/store/apps/details?id=com.vyop.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex md:hidden items-center justify-center px-7 py-3.5 rounded-[14px] bg-black text-white transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                style={{
                  boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                }}
              >
                <div className="text-center flex flex-col justify-center">
                  <div className="text-[10px] leading-[1.1] font-medium" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-body)", letterSpacing: "0.5px" }}>
                    GET IT ON
                  </div>
                  <div className="text-[17px] font-semibold leading-[1.1]" style={{ fontFamily: "var(--font-display)" }}>
                    Google Play
                  </div>
                </div>
              </a>
            )}

            {/* Create Online Website for Your Store Button */}
            <Link
              href="/features/online-storefront"
              id="hero-create-store-btn"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 shadow-md hover:shadow-lg group"
              style={{
                background: "linear-gradient(135deg, #2563EB 0%, #4F46E5 50%, #7C3AED 100%)",
                fontFamily: "var(--font-display)",
                fontSize: "15px",
                boxShadow: "0 4px 16px rgba(79, 70, 229, 0.35)",
              }}
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-white group-hover:scale-110 transition-transform">
                <Store className="w-3.5 h-3.5" />
              </span>
              <span>Create Online Website for Your Store</span>
            </Link>

            {/* Watch Demo */}
            <a
              href="https://youtu.be/CW2HLJxGcnQ?si=dNypuQcIaXofEijb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-4 rounded-[14px] font-medium transition-all duration-200 hover:border-[var(--border-medium)]"
              style={{
                background: "var(--bg-base)",
                border: "1px solid var(--border-medium)",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              Watch Demo →
            </a>
          </motion.div>

          {/* Quick industry links */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-gray-500 max-w-2xl"
          >
            <span className="font-semibold text-gray-700 mr-1">Built for:</span>
            {BUILT_FOR_CHIPS.map((chip) => (
              <Link
                key={chip.name}
                href={chip.href}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50/80 border border-amber-200/80 text-amber-900 hover:bg-amber-100 hover:border-amber-300 transition-all font-medium whitespace-nowrap shadow-2xs"
              >
                <span>{chip.icon}</span>
                <span>{chip.name}</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Right Column: Image Bleeding to Right Edge (HIDDEN ON MOBILE) */}
      <motion.div 
        style={{ opacity, scale }}
        className="hidden lg:block absolute inset-y-0 right-0 w-[50vw] h-full z-0"
      >
        <div className="relative w-full h-full">
          {/* Image */}
          <Image 
            src="/hero-image.webp" 
            alt="Vyop POS: Barcode Scan & Bill App Dashboard showing phone barcode scanning, billing and khata" 
            fill
            priority
            sizes="(max-width: 1024px) 1vw, 50vw"
            quality={90}
            className="relative z-20 object-cover object-center"
          />
        </div>
      </motion.div>
    </section>
  );
}

