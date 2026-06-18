"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaGift, FaHeart, FaStar, FaPlay, FaPause, FaChevronLeft, FaChevronRight,
  FaShieldAlt, FaGem, FaLock, FaHeadset, FaArrowRight, FaWhatsapp, FaEnvelope, FaChartLine, FaRupeeSign
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#8B0000";
const BG_LIGHT = "#FFF8E7";
const TEXT_DARK = "#1E293B";

// ============================================================================
// CENTRALIZED MEDIA ARRAY
// ============================================================================
const mediaArray = {
  giftHero: "https://www.digigold.com/media/original/public/content/3eHBnFtcxXNWxLL9CU2gbCn64UKUvjoU1SmVuL8c.png",
  weddingGift: "https://www.digigold.com/media/original/public/content/KM5sk777qRpt82g6ZHkgkNzABtCfpZuLiSVHqjGI.png",
  birthdayGift: "https://www.digigold.com/media/original/public/content/XOP6gz4QExwsq8gN9ys8iPujDzLcIdo1hATscm0v.png",
  anniversaryGift: "https://www.digigold.com/media/original/public/content/O1nqiy3Y8nO0uAjBUeHOtBnZk8wR2cG4tmBBXdA3.png",
  festiveGift: "https://www.digigold.com/media/original/public/content/uBA1xcu4CoDw0jcn2RnaTzU2Sw1hWXChZCKiL3zp.png",
};

// ============================================================================
// ANIMATION COMPONENT
// ============================================================================
function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function GiftPage() {
  const [giftAmount, setGiftAmount] = useState("");
  const [occasion, setOccasion] = useState("Birthday");

  const occasions = [
    { name: "Birthday", icon: "🎂" },
    { name: "Wedding", icon: "💍" },
    { name: "Anniversary", icon: "💑" },
    { name: "Festive", icon: "🪔" },
    { name: "Congratulations", icon: "🎉" },
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-[#8B0000] py-24 overflow-hidden text-white">
        {/* Background Sparkles/Effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-10 left-10 text-4xl animate-pulse">✨</div>
           <div className="absolute bottom-20 right-20 text-4xl animate-bounce">✨</div>
           <div className="absolute top-1/2 left-1/4 text-2xl animate-pulse">✨</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 text-center lg:text-left">
              <FadeInUp>
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/20">
                  <FaGift className="text-[#D4AF37]" />
                  <span className="text-sm font-bold uppercase tracking-widest">Share the Purity</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                  The Perfect Gift <br />
                  <span className="text-[#D4AF37]">for Every Occasion</span>
                </h1>
                <p className="text-xl opacity-80 mb-10 max-w-xl">
                  Don't just give a gift, give an asset. Send Digital Gold & Silver to your loved ones instantly, starting from just ₹1.
                </p>
                <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                   <button className="bg-[#D4AF37] hover:bg-[#B8860B] text-[#8B0000] px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-black/20">
                     GIFT NOW
                   </button>
                   <button className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-2xl font-black text-lg border border-white/20 transition-all">
                     LEARN MORE
                   </button>
                </div>
              </FadeInUp>
            </div>

            <div className="lg:w-1/2">
              <FadeInUp delay={0.2}>
                <div className="relative">
                  <div className="absolute -inset-10 bg-white/10 rounded-full blur-3xl"></div>
                  <img src={mediaArray.giftHero} alt="Gift DigiGold" className="relative z-10 w-full max-w-lg mx-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OCCASIONS SECTION ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <FadeInUp>
              <h2 className="text-4xl font-bold text-[#8B0000] mb-4">Gifts for All Your Loved Ones</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Choose from our curated collection of digital gifting options for any special day.</p>
            </FadeInUp>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {occasions.map((occ, idx) => (
              <FadeInUp key={occ.name} delay={idx * 0.1}>
                <button 
                  onClick={() => setOccasion(occ.name)}
                  className={`w-full p-8 rounded-[40px] transition-all transform hover:scale-105 flex flex-col items-center gap-4 border-2 ${
                    occasion === occ.name ? "border-[#D4AF37] bg-gold/5 shadow-xl" : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <span className="text-5xl">{occ.icon}</span>
                  <span className="font-bold text-gray-800">{occ.name}</span>
                </button>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY GIFT DIGITAL GOLD SECTION ===== */}
      <section className="py-24 bg-[#FFF8E7]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <FadeInUp>
                <h2 className="text-4xl font-bold text-[#8B0000] mb-12">Why Gift Digital Gold & Silver?</h2>
                <div className="space-y-10">
                  {[
                    { 
                      title: "Universal Appeal", 
                      desc: "Precious metals are cherished by everyone, across all ages and cultures, making them the ultimate gift.",
                      icon: <FaHeart className="text-red-500" />
                    },
                    { 
                      title: "Grows with Time", 
                      desc: "Unlike other gifts that depreciate, gold and silver are assets that appreciate in value over time.",
                      icon: <FaChartLine className="text-green-600" />
                    },
                    { 
                      title: "Instant Delivery", 
                      desc: "Forgot a birthday? No problem. Gift digital assets instantly via WhatsApp, Email, or SMS.",
                      icon: <FaWhatsapp className="text-green-500" />
                    },
                    { 
                      title: "Flexible Amounts", 
                      desc: "You don't need a fortune to gift. Start with as little as ₹1 and make every moment special.",
                      icon: <FaRupeeSign className="text-gold" />
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-xl">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <FadeInUp>
                <div className="grid grid-cols-2 gap-4">
                  <img src={mediaArray.weddingGift} alt="Wedding" className="rounded-3xl shadow-xl hover:rotate-2 transition-all" />
                  <img src={mediaArray.birthdayGift} alt="Birthday" className="rounded-3xl shadow-xl hover:-rotate-2 transition-all translate-y-8" />
                  <img src={mediaArray.anniversaryGift} alt="Anniversary" className="rounded-3xl shadow-xl hover:-rotate-2 transition-all -translate-y-4" />
                  <img src={mediaArray.festiveGift} alt="Festive" className="rounded-3xl shadow-xl hover:rotate-2 transition-all translate-y-4" />
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STEPS SECTION ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <FadeInUp>
              <h2 className="text-4xl font-bold text-[#8B0000] mb-4">How to Gift?</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">It only takes a minute to make someone's day.</p>
            </FadeInUp>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 lg:gap-16">
            {[
              { num: "01", title: "Enter Details", desc: "Enter the recipient's mobile number or email address." },
              { num: "02", title: "Choose Amount", desc: "Select the amount of Gold or Silver you wish to gift." },
              { num: "03", title: "Personal Message", desc: "Add a warm personalized message to your gift." },
              { num: "04", title: "Send Instantly", desc: "Pay securely and the gift is sent instantly!" }
            ].map((step, idx) => (
              <FadeInUp key={step.num} delay={idx * 0.1}>
                <div className="text-center max-w-xs mx-auto">
                  <div className="w-20 h-20 bg-maroon rounded-full flex items-center justify-center text-white text-3xl font-black mb-6 mx-auto shadow-xl">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-500">{step.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-[50px] p-12 text-center text-[#8B0000] relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Make Memories that Last Forever</h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Gift digital gold and silver today and give your loved ones the security of a lifetime.</p>
              <Link href="/login" className="bg-[#8B0000] text-white px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all inline-block shadow-xl">
                START GIFTING
              </Link>
            </div>
            {/* Background Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-black text-black/5 italic select-none">
              DB
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
