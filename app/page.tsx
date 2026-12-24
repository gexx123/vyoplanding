import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: {
    absolute: "Vyop: Free AI Barcode Billing Software & Mobile POS App",
  },
  description:
    "Vyop is a free AI barcode billing software & POS app for all retail shops. Turn your phone into a barcode scanner, create fast bills & launch a free store.",
  alternates: {
    canonical: "https://vyop.in",
    languages: {
      "en": "https://vyop.in",
      "hi": "https://vyop.in/hi",
      "x-default": "https://vyop.in",
    },
  },
  openGraph: {
    title: "Vyop: Free AI Barcode Billing Software & Mobile POS App",
    description:
      "Free smartphone barcode POS, AI voice billing, instant bills and receipts, digital ledger & 0% commission free online store.",
    url: "https://vyop.in",
    siteName: "Vyop POS",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vyop Free AI Barcode Billing Software & Mobile POS App",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyop: Free AI Barcode Billing Software & Mobile POS App",
    description:
      "Turn your phone into a barcode scanner. Free AI mobile POS, instant bills and receipts, and 0% commission free online store.",
    images: ["/og-image.png"],
    creator: "@vyop_ai",
  },
};

// Lazy load below-the-fold components to improve performance
const StickyFeatureSection = dynamic(() => import("@/components/sections/StickyFeatureSection"));
const TenWaysToAddSection = dynamic(() => import("@/components/sections/TenWaysToAddSection"));
const IndustrySolutionsSection = dynamic(() => import("@/components/sections/IndustrySolutionsSection"));
const FreeToolsSection = dynamic(() => import("@/components/sections/FreeToolsSection"));
const LaunchAnnouncement = dynamic(() => import("@/components/sections/LaunchAnnouncement"));
const BenefitsMarquee = dynamic(() => import("@/components/sections/BenefitsMarquee"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const AEOKnowledgeHub = dynamic(() => import("@/components/sections/AEOKnowledgeHub"));
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const Pricing = dynamic(() => import("@/components/sections/Pricing"));
const CityHubsSection = dynamic(() => import("@/components/sections/CityHubsSection"));
const Blog = dynamic(() => import("@/components/sections/Blog"));
const Footer = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "@id": "https://vyop.in/#application",
                "name": "Vyop: Free AI Barcode Billing Software & Mobile POS",
                "alternateName": ["Vyop", "Vyop POS", "Vyop Barcode App", "Vyop Khata App", "Vyop Billing App", "Vy-Op"],
                "operatingSystem": "Android, iOS, Web",
                "applicationCategory": "BusinessApplication",
                "applicationSubCategory": "PointOfSale, AccountingSoftware, BillingSoftware",
                "description": "Vyop is a free AI barcode billing software and mobile POS platform for retail shops and businesses of all kinds — from fashion, electronics, and pharmacies to hardware, restaurants, and grocery. Turn your smartphone camera into a supermarket barcode scanner, create instant bills and receipts with Voice AI, manage inventory, track customer ledger, and launch a free online store.",
                "url": "https://vyop.in",
                "installUrl": "https://play.google.com/store/apps/details?id=com.vyop.app",
                "downloadUrl": "https://play.google.com/store/apps/details?id=com.vyop.app",
                "countriesSupported": ["IN", "US", "GB", "CA", "AU", "AE", "SG", "PH", "MY", "ZA"],
                "featureList": [
                  "Scan Counter AI: Instant multi-item visual counter billing in 3 seconds",
                  "Smartphone Barcode Scanner POS & Digital Ledger",
                  "Doodh Dairy & Milkman Delivery Management (Daily shift quota, load tracking, WhatsApp milk bills)",
                  "AI Recognition for Unbarcoded Loose Goods",
                  "Free GST, VAT and Non-GST Billing App",
                  "Voice AI Billing in Multiple Languages",
                  "10 Lightning-Fast Ways to Add Products & Items",
                  "Zero-Commission Live Customer Online Storefront Link",
                  "Custom Discount Banners & Spin-The-Wheel Customer Rewards",
                  "Voice Expense Logging & Automated Payment Reminders",
                  "Barcode Label Printing & Low Stock Alerts",
                  "Thermal Printer & Bluetooth Bill Printing Support",
                  "Multi-Currency Billing (USD, EUR, GBP, AED, INR)"
                ],
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "INR",
                  "availability": "https://schema.org/InStock"
                },
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.8",
                  "reviewCount": "19",
                  "ratingCount": "19",
                  "bestRating": "5",
                  "worstRating": "1"
                },
                "review": [
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Shaikhu"
                    },
                    "datePublished": "2026-12-22",
                    "reviewBody": "Vyop has made managing my kirana store much easier. Earlier, keeping track of inventory and product categories took a lot of manual effort, but now everything stays neatly organized in one place. Setting up my online catalog was also super quick, and the fact that it supports both barcode scanning and loose (unbarcoded) items with AI vision is a big plus. The digital ledger and voice billing features work smoothly and save time at the counter. Definitely recommend it to other shopkeepers..."
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Shiva"
                    },
                    "datePublished": "2026-12-20",
                    "reviewBody": "Excellent application! Very easy to add and manage business products. All features and controls are user-friendly and make running my business much easier. Really happy with Vyop POS. Highly recommended."
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "faisal Qureshi"
                    },
                    "datePublished": "2026-10-15",
                    "reviewBody": "With vyop I can now add items and scan bills in seconds I like the barcode and no barcode feature when a product doesn't have a barcode, it can still scan it . Vyop is making my shop run smoothly."
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Aayush Sharma"
                    },
                    "datePublished": "2026-11-17",
                    "reviewBody": "really good I love how it handles my hotel as well as restaurant"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Mukesh Kumawat"
                    },
                    "datePublished": "2026-11-12",
                    "reviewBody": "this app has many features which is making my shop work very smooth and fast I would highly recommend this app"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Sahil Kumar"
                    },
                    "datePublished": "2026-06-21",
                    "reviewBody": "Very good app for all kind of shop, here you can manage inventory, bills, expenses, credits and more, nice user interface and experience. app working very well and fast. and the AI makes it more easy to use for the people who don't know much english and features they can just do any task by their voice that makes it incredible. Really nice work and great app. 👍"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Satyanarayan Yadav"
                    },
                    "datePublished": "2026-11-07",
                    "reviewBody": "Best App For Shopkeepers And Bill Generation"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "4",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Sukhamoy"
                    },
                    "datePublished": "2026-11-30",
                    "reviewBody": "a app bhort acha laga Bss selling or staff payment upi select Karu to UTR/RRN no dana ka option add kar do optional par . or hosaka to bad ma dynamic upi qr ka option vi da da na"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Baba Lal"
                    },
                    "datePublished": "2026-09-18",
                    "reviewBody": "Bahut simple hai, humara bada bhai bhi easily use kar leta hai. Koi training nahi chahiye."
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Gaurav Dhole"
                    },
                    "datePublished": "2026-11-08",
                    "reviewBody": "good app"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "Surat ali Khan"
                    },
                    "datePublished": "2026-11-03",
                    "reviewBody": "good"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "SANDEEP BARWASIYA"
                    },
                    "datePublished": "2026-10-11",
                    "reviewBody": "nice 🙂👍👍👍"
                  },
                  {
                    "@type": "Review",
                    "reviewRating": {
                      "@type": "Rating",
                      "ratingValue": "5",
                      "bestRating": "5"
                    },
                    "author": {
                      "@type": "Person",
                      "name": "vivek kumawat"
                    },
                    "datePublished": "2026-07-14",
                    "reviewBody": "💯👍"
                  }
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://vyop.in/#website",
                "url": "https://vyop.in",
                "name": "Vyop",
                "description": "Free Barcode Billing Software, Voice Invoicing & Mobile POS App for Retail Shops.",
                "publisher": {
                  "@id": "https://vyop.in/#organization"
                },
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": "https://vyop.in/blog?q={search_term_string}"
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://vyop.in/#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Which is the best billing and inventory app for Kirana, clothing, and restaurants in India?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop is the top-rated AI billing and inventory software built for all Indian retail businesses — including Kirana stores, clothing boutiques, restaurants, cafes, hardware, electronic shops, and pharmacies."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can I use Vyop for a Restaurant, Cafe, or Hotel billing?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Vyop supports restaurant and hotel billing with Kitchen Order Tickets (KOT), table management, instant voice ordering ('2 Butter Naan, 1 Paneer Butter Masala'), and QR digital menu ordering."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does Vyop help Clothing, Apparel & Footwear stores?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "For clothing and footwear boutiques, Vyop manages size/color matrix inventory, scans garment barcodes, prints custom barcode price tags, and sends WhatsApp bill receipts directly to shoppers."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can Hardware, Electrical & Sanitary stores use Vyop for fast billing?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Hardware and electrical shops handle thousands of loose items. Vyop's voice search ('1/2 inch PVC pipe 10 meters') and instant image search make finding items significantly faster than searching by typing manually."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can Chemist and Pharmacy shops track batch numbers and expiry dates in Vyop?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Pharmacies can scan medicine barcodes, track batch numbers, monitor expiry dates, and issue compliant GST bills with automatic low-stock alerts."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can I turn my smartphone into a supermarket-grade barcode scanner for any store?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Vyop turns any smartphone camera into a supermarket-grade barcode scanner. It scans manufacturer barcodes (EAN/UPC), creates custom barcodes from product photos, and prints barcode stickers."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How can any shop owner make a free online store website in 60 seconds?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop allows Kirana, fashion, bakery, and electronic store owners to launch a live digital storefront catalog in under 60 seconds with a shareable WhatsApp link and 0% delivery middleman commission."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How to sell products online directly to local customers with zero delivery commission?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Share your Vyop live store link via WhatsApp or Instagram. Local customers view real-time inventory and place direct orders straight to your phone with 0% commission cut taken by third parties."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What are the 10 ways to add items to inventory in Vyop?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop offers 10 instant item creation methods: 1. Scan Barcode, 2. Scan Invoice photo/PDF, 3. Add Manually, 4. Add with AI, 5. Add with Image, 6. Print Barcodes, 7. Voice in AI Orb, 8. Type in AI Orb, 9. Upload Catalogue Photo, and 10. Add by Menu."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How to create GST and non-GST bills on mobile by voice command in Hindi or English?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Simply speak into Vyop's AI Orb in Hindi, English, or Hinglish (e.g., 'Teen Maggi aur do Chai' or '2 Men Shirts XL'). Vyop's voice AI generates accurate GST and non-GST bills directly on your screen ready to print or share."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How to import stock automatically from paper bills and supplier invoices?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Snap a photo of any printed or digital supplier invoice using Vyop's AI Invoice Scanner. The app automatically extracts product names, quantities, MRP, and purchase rates into your inventory."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How to manage Udhar Khata debt and send automatic WhatsApp payment reminders?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop includes a secure Digital Ledger (Khata). Record customer balances with one tap and send automated WhatsApp/SMS payment reminders with direct UPI payment links."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How to attract more local customers with Spin-The-Wheel rewards and discount offer banners?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop provides built-in retail marketing tools including customizable discount banners, festival coupon codes, and interactive Spin-The-Wheel customer rewards games to drive repeat store visits."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does Vyop work offline without internet connection?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Vyop works 100% offline. All bills and ledgers are saved securely on your device and automatically sync to the cloud when internet reconnects."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is Vyop better and faster than Tally, Khatabook, or Vyapar?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop is built mobile-first around natural voice recognition and instant smartphone camera barcode scanning. Instead of navigating multi-level accounting ledgers or typing item codes manually, store owners can speak or scan to add products, accelerating checkout counter speed with an intuitive interface."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does Vyop's Scan Counter create bills in 3 seconds without scanning barcodes one by one?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop's Scan Counter uses Vision AI to detect all items placed on the counter at once. Instead of scanning barcodes individually, point your smartphone camera at the checkout counter — Vyop detects multiple items simultaneously with 2D bounding boxes, matches local inventory, and generates the complete bill in 3 seconds."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can Vyop manage Doodh Dairy, Milkman route delivery, and monthly milk cards?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Vyop includes a comprehensive Milkman & Doodh Dairy delivery module. It tracks morning and evening milk quotas, manages vehicle milk loads (आज का दूध लोड), logs daily delivery exceptions via Hindi voice commands ('Ramesh ji 1 liter extra'), and auto-generates 30-day monthly milk statements for one-tap WhatsApp sharing."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What is Vyop and which types of retail shops can use it?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Vyop is a free AI barcode billing software and mobile POS designed for all retail shops and commercial counters — including clothing boutiques, footwear, electronics, chemist pharmacies, restaurants, hardware, and grocery. It turns your smartphone into a supermarket barcode scanner, generates bills in 5 seconds by voice, manages size/color variants and batch expiry, tracks Udhar Khata, and launches a free 0% commission online store."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is Vyop free to use for small shopkeepers?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Vyop is free to download and use for local offline billing, barcode scanning, and basic inventory on Android. Cloud synchronization and multi-device backup are available with Vyop Pro for ₹999/year."
                    }
                  }
                ]
              },
              {
                "@type": "Organization",
                "@id": "https://vyop.in/#organization",
                "name": "Vyop Technologies",
                "alternateName": ["Vyop Technologies", "Vyop AI", "Vyop POS"],
                "description": "Vyop Technologies is a retail software company providing AI voice billing, mobile barcode POS, and smart inventory solutions for retail businesses worldwide.",
                "url": "https://vyop.in",
                "logo": "https://vyop.in/logo.png",
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+91-9649059592",
                  "contactType": "customer service",
                  "email": "support@vyop.in",
                  "availableLanguage": ["English", "Hindi"]
                },
                "sameAs": [
                  "https://twitter.com/vyop_ai",
                  "https://instagram.com/vyop.in",
                  "https://linkedin.com/company/vyop"
                ]
              }
            ]
          })
        }}
      />
      <Navbar />
      <Hero />

      <StickyFeatureSection />
      <TenWaysToAddSection />
      <IndustrySolutionsSection />
      <FreeToolsSection />

      <LaunchAnnouncement />
      <BenefitsMarquee />
      <Blog />
      <Pricing />
      <CityHubsSection />
      <Testimonials />
      <AEOKnowledgeHub />
      <FAQ />
      <Footer />
    </main>
  );
}
