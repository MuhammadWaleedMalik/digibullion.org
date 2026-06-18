"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaRupeeSign, FaStar, FaPlay, FaPause, FaChevronLeft, FaChevronRight,
  FaShieldAlt, FaGem, FaLock, FaHeadset, FaChartLine, FaArrowRight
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
  sellBanner: "https://www.digigold.com/media/original/public/ImageMedia/OVCzAoQC5QbIOnpg438x7qSpybxQGQrRoEOLGH1v.png",
  sellIcon: "https://www.digigold.com/media/original/public/content/uBA1xcu4CoDw0jcn2RnaTzU2Sw1hWXChZCKiL3zp.png",
  securityIcon: "https://www.digigold.com/media/original/public/content/3eHBnFtcxXNWxLL9CU2gbCn64UKUvjoU1SmVuL8c.png",
  instantIcon: "https://www.digigold.com/media/original/public/content/XOP6gz4QExwsq8gN9ys8iPujDzLcIdo1hATscm0v.png",
  transparencyIcon: "https://www.digigold.com/media/original/public/content/KM5sk777qRpt82g6ZHkgkNzABtCfpZuLiSVHqjGI.png",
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
export default function SellPage() {
  const [sellAmount, setSellAmount] = useState("");
  const [sellGrams, setSellGrams] = useState("");
  const sellPricePerGram = 14850.50; // Mock live sell price

  const handleSellAmountChange = (value: string) => {
    setSellAmount(value);
    const amount = parseFloat(value);
    if (!isNaN(amount)) {
      setSellGrams((amount / sellPricePerGram).toFixed(4));
    } else {
      setSellGrams("");
    }
  };

  const handleSellGramsChange = (value: string) => {
    setSellGrams(value);
    const grams = parseFloat(value);
    if (!isNaN(grams)) {
      setSellAmount((grams * sellPricePerGram).toFixed(2));
    } else {
      setSellAmount("");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-[#FFF9EB] py-20 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Left side content */}
            <div className="lg:w-1/2">
              <FadeInUp>
                <h1 className="text-4xl md:text-6xl font-bold text-[#8B0000] mb-6 leading-tight">
                  Sell Your Digital <br />
                  <span className="text-[#D4AF37]">Gold & Silver Instantly</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-lg">
                  Convert your digital holdings into cash at real-time market rates. The funds will be credited directly to your bank account within minutes.
                </p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                    <FaShieldAlt className="text-[#D4AF37]" />
                    <span className="text-sm font-semibold">100% Secure</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                    <FaRupeeSign className="text-[#D4AF37]" />
                    <span className="text-sm font-semibold">Instant Credit</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                    <FaChartLine className="text-[#D4AF37]" />
                    <span className="text-sm font-semibold">Real-time Rates</span>
                  </div>
                </div>
              </FadeInUp>
            </div>

            {/* Right side - Sell Form */}
            <div className="lg:w-1/2 w-full max-w-lg mx-auto lg:mx-0">
              <FadeInUp delay={0.2}>
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                  <div className="bg-[#8B0000] p-6 text-center text-white">
                    <p className="text-sm uppercase tracking-widest opacity-80 mb-1">Live Selling Price</p>
                    <h2 className="text-3xl font-bold">₹{sellPricePerGram.toLocaleString()} <span className="text-sm font-normal">/gm</span></h2>
                  </div>
                  
                  <div className="p-8">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Sell Value (INR)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                          <input 
                            type="number" 
                            className="w-full pl-10 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-[#D4AF37] rounded-xl outline-none transition-all text-xl font-bold"
                            placeholder="0.00"
                            value={sellAmount}
                            onChange={(e) => handleSellAmountChange(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-center">
                        <div className="h-[1px] bg-gray-200 flex-1"></div>
                        <span className="px-4 text-gray-400 text-xs font-bold uppercase">OR</span>
                        <div className="h-[1px] bg-gray-200 flex-1"></div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Sell Weight (Grams)</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            className="w-full px-4 py-4 bg-gray-50 border-2 border-transparent focus:border-[#D4AF37] rounded-xl outline-none transition-all text-xl font-bold"
                            placeholder="0.0000"
                            value={sellGrams}
                            onChange={(e) => handleSellGramsChange(e.target.value)}
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">gm</span>
                        </div>
                      </div>

                      <button className="w-full bg-[#8B0000] hover:bg-[#A52A2A] text-white py-5 rounded-xl font-black text-xl shadow-xl shadow-red-900/20 transition-all transform active:scale-[0.98]">
                        SELL NOW
                      </button>

                      <p className="text-center text-xs text-gray-400">
                        Funds will be credited to your linked bank account ending in **4567
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none"></div>
      </section>

      {/* ===== HOW IT WORKS SECTION ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <FadeInUp>
              <h2 className="text-4xl font-bold text-[#8B0000] mb-4">Three Simple Steps to Sell</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Getting cash for your digital gold and silver is easier than ever.</p>
            </FadeInUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                step: "01", 
                title: "Login & Choose", 
                desc: "Sign in to your DigiBullion account and select the Gold or Silver balance you wish to sell.",
                icon: <FaLock className="text-3xl text-[#D4AF37]" />
              },
              { 
                step: "02", 
                title: "Enter Amount", 
                desc: "Enter either the amount in Rupees or the weight in grams you'd like to liquidate at live rates.",
                icon: <FaRupeeSign className="text-3xl text-[#D4AF37]" />
              },
              { 
                step: "03", 
                title: "Instant Credit", 
                desc: "Confirm the transaction to have the money transferred directly to your bank account.",
                icon: <FaArrowRight className="text-3xl text-[#D4AF37]" />
              }
            ].map((item, idx) => (
              <FadeInUp key={idx} delay={idx * 0.1}>
                <div className="relative p-10 bg-white rounded-[40px] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                  <div className="absolute top-0 right-0 p-8 text-6xl font-black text-gray-50 group-hover:text-gold/10 transition-colors">{item.step}</div>
                  <div className="mb-6 w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-[#8B0000] mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY SELL WITH US SECTION ===== */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <FadeInUp>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gold rounded-full blur-3xl opacity-20"></div>
                  <img src={mediaArray.sellBanner} alt="Why Sell" className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl" />
                </div>
              </FadeInUp>
            </div>
            <div className="lg:w-1/2">
              <FadeInUp>
                <h2 className="text-4xl font-bold text-[#8B0000] mb-12">Why Sell on DigiBullion?</h2>
                
                <div className="space-y-8">
                  {[
                    { 
                      title: "Best Market Price", 
                      desc: "We offer competitive selling rates that are tied directly to real-time international market prices.",
                      icon: mediaArray.transparencyIcon
                    },
                    { 
                      title: "Instant Liquidity", 
                      desc: "Unlike physical gold, you can sell your digital assets 24/7 and get instant access to your funds.",
                      icon: mediaArray.instantIcon
                    },
                    { 
                      title: "Zero Hidden Charges", 
                      desc: "What you see is what you get. We maintain complete transparency with no hidden brokerage or processing fees.",
                      icon: mediaArray.securityIcon
                    }
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center p-3">
                        <img src={benefit.icon} alt={benefit.title} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#8B0000] to-[#A52A2A] rounded-[50px] p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to encash your savings?</h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Login now and liquidate your gold and silver balance at today's best price.</p>
              <Link href="/login" className="bg-white text-[#8B0000] px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all inline-block shadow-xl">
                LOGIN TO SELL
              </Link>
            </div>
            {/* Background Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-black text-white/5 italic select-none">
              DB
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
