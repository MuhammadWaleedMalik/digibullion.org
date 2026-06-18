"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
   FaArrowRight, FaPlay, FaPause, FaShieldAlt, FaStar,
   FaCheckCircle, FaRupeeSign, FaApple, FaGooglePlay,
   FaChartLine, FaUsers, FaTrophy, FaGem
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#1A1A2E";
const ACCENT_COLOR = "#FF6B35";
const BG_LIGHT = "#FFFFFF";
const BG_GOLD = "#FFF8E7";
const TEXT_DARK = "#1E293B";

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
   heroBg: "/images/hero-bg.jpg",
   aboutImage: "/1.png",
   partner1: "https://www.digigold.com/media/original/public/content/KM5sk777qRpt82g6ZHkgkNzABtCfpZuLiSVHqjGI.png",
   partner2: "https://digigold.com/media/original/public/content/XOP6gz4QExwsq8gN9ys8iPujDzLcIdo1hATscm0v.png",
   partner3: "https://digigold.com/media/original/public/content/O1nqiy3Y8nO0uAjBUeHOtBnZk8wR2cG4tmBBXdA3.png",
   partner4: "https://digigold.com/media/original/public/content/3eHBnFtcxXNWxLL9CU2gbCn64UKUvjoU1SmVuL8c.png",
   partner5: "https://digigold.com/media/original/public/content/uBA1xcu4CoDw0jcn2RnaTzU2Sw1hWXChZCKiL3zp.png",
   partner6: "https://www.digigold.com/media/original/public/content/AekIm0WcilSCImfKmhBuQZwyztUIgelbrmBwQUOG.png",
   banner1: "/1.png",
   banner2: "/2.png",
   banner3: "/3.png",
   productCoin2g: "https://digigold.com/media/original/public/product/V9dZUzCdqOaWstRcuqAsk7EsdDqHuRg6ITlFPU9v.png",
   productBar1g: "https://digigold.com/media/original/public/product/J6LBlJaQL5uSjX52nzmRez7geQ6oiwKPhyYx4L80.png",
   productSilverCoin10g: "https://digigold.com/media/original/public/product/jfHZhuRUZihIPkCHGV4lzPLj50se9y6XUSOYTvhr.png",
   productSilverBar20g: "https://digigold.com/media/original/public/product/GYcbindKohpWowBDqr9L8SruU5kISeIFfsLF5LgN.png",
   youtubeVideo: "https://www.youtube.com/embed/DDRf7KNsP5g",
   footerBanner: "/4.png",
};

// ============================================================================
// TRUSTED PARTNERS
// ============================================================================
const partnersData = {
   title: "Trusted by India's Leading Financial Institutions",
   logos: [
      imagesArray.partner1,
      imagesArray.partner2,
      imagesArray.partner3,
      imagesArray.partner4,
      imagesArray.partner5,
      imagesArray.partner6,
   ],
};

// ============================================================================
// TRENDING PRODUCTS
// ============================================================================
const trendingProductsData = {
   title: "Trending Products",
   products: [
      {
         name: "DG 2 Gram Gold Coin 24k (99.9%)",
         description: "Pure 24K Gold Coin with Certification",
         weight: "2g",
         price: "₹15,520",
         imageKey: "productCoin2g",
      },
      {
         name: "DG 1 Gram Gold Mint Bar 24k (99.9%)",
         description: "Minted Gold Bar with Assay Certificate",
         weight: "1g",
         price: "₹7,760",
         imageKey: "productBar1g",
      },
      {
         name: "DG 10 Gram Silver Coin 24k (99.9%)",
         description: "Pure Silver Coin with Hallmark",
         weight: "10g",
         price: "₹2,835",
         imageKey: "productSilverCoin10g",
      },
      {
         name: "DG 20 Gram Silver Mint Bar 24k (99.9%)",
         description: "Minted Silver Bar with Purity Certification",
         weight: "20g",
         price: "₹5,670",
         imageKey: "productSilverBar20g",
      },
   ],
};

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================
function FadeInUp({ children, delay = 0, className = "", style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
   const controls = useAnimation();
   const ref = useRef(null);
   const inView = useInView(ref, { once: true, amount: 0.2 });

   useEffect(() => {
      if (inView) controls.start("visible");
   }, [controls, inView]);

   return (
      <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
         {children}
      </motion.div>
   );
}

function Marquee({ children }: { children: React.ReactNode }) {
   const marqueeRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const marquee = marqueeRef.current;
      if (!marquee) return;
      let scrollAmount = 0;
      const scrollWidth = marquee.scrollWidth / 2;
      const animate = () => {
         scrollAmount += 0.5;
         if (scrollAmount >= scrollWidth) scrollAmount = 0;
         if (marquee) marquee.scrollLeft = scrollAmount;
         requestAnimationFrame(animate);
      };
      const animation = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animation);
   }, []);

   return (
      <div ref={marqueeRef} className="overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
         <div className="flex gap-12 w-max py-4">
            {children}
            {children}
         </div>
      </div>
   );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function DigiGoldHomePage() {
   const [activeTab, setActiveTab] = useState<"gold" | "silver">("gold");
   const [goldGrams, setGoldGrams] = useState<string>("");
   const [goldAmount, setGoldAmount] = useState<string>("");
   const [silverGrams, setSilverGrams] = useState<string>("");
   const [silverAmount, setSilverAmount] = useState<string>("");

   const goldPricePerGram = 15520;
   const silverPricePerGram = 283.49;

   const handleGoldGramsChange = (value: string) => {
      setGoldGrams(value);
      const grams = parseFloat(value);
      if (!isNaN(grams)) {
         setGoldAmount((grams * goldPricePerGram).toFixed(2));
      } else {
         setGoldAmount("");
      }
   };

   const handleGoldAmountChange = (value: string) => {
      setGoldAmount(value);
      const amount = parseFloat(value);
      if (!isNaN(amount)) {
         setGoldGrams((amount / goldPricePerGram).toFixed(2));
      } else {
         setGoldGrams("");
      }
   };

   const handleSilverGramsChange = (value: string) => {
      setSilverGrams(value);
      const grams = parseFloat(value);
      if (!isNaN(grams)) {
         setSilverAmount((grams * silverPricePerGram).toFixed(2));
      } else {
         setSilverAmount("");
      }
   };

   const handleSilverAmountChange = (value: string) => {
      setSilverAmount(value);
      const amount = parseFloat(value);
      if (!isNaN(amount)) {
         setSilverGrams((amount / silverPricePerGram).toFixed(2));
      } else {
         setSilverGrams("");
      }
   };

   return (
      <div className="min-h-screen bg-white">

         {/* ===== PAGE 1: HERO SECTION (Text Left, Buy/Sell Card Right) ===== */}
         <section className="py-16 min-h-screen flex items-center" style={{ backgroundColor: "#B7565F" }}>
            <div className="container mx-auto px-6">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left Side - Text */}
                  <div>
                     <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6 leading-tight" style={{ color: "white" }}>
                        India's Most Trusted Digital Platform for Gold & Silver
                     </h1>
                     <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                        We at DIGIGOLD want to make your Gold & Silver journey Simple, Transparent, and Digital.
                     </p>
                     <div className="flex gap-4">
                        <Link href="#" className="flex items-center gap-3 px-6 py-3 bg-transparent border border-white text-white rounded-xl hover:bg-gray-800 transition">
                           <FaApple size={32} />
                           <div><p className="text-xs">Download on the</p><p className="font-semibold">App Store</p></div>
                        </Link>
                        <Link href="#" className="flex items-center gap-3 px-6 py-3 bg-transparent border border-white text-white rounded-xl hover:bg-gray-800 transition">
                           <FaGooglePlay size={32} />
                           <div><p className="text-xs">Get it on</p><p className="font-semibold">Google Play</p></div>
                        </Link>
                     </div>
                  </div>

                  {/* Right Side - Buy/Sell Card */}
                  <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                     {/* Tabs */}
                     <div className="flex border-b">
                        <button
                           onClick={() => setActiveTab("gold")}
                           className={`flex-1 py-4 text-center font-semibold text-lg transition ${activeTab === "gold" ? "border-b-2 text-[#D4AF37]" : "text-gray-500"}`}
                           style={{ borderBottomColor: activeTab === "gold" ? PRIMARY_COLOR : "transparent", color: activeTab === "gold" ? PRIMARY_COLOR : "#666" }}
                        >
                           Gold
                        </button>
                        <button
                           onClick={() => setActiveTab("silver")}
                           className={`flex-1 py-4 text-center font-semibold text-lg transition ${activeTab === "silver" ? "border-b-2 text-[#D4AF37]" : "text-gray-500"}`}
                           style={{ borderBottomColor: activeTab === "silver" ? PRIMARY_COLOR : "transparent", color: activeTab === "silver" ? PRIMARY_COLOR : "#666" }}
                        >
                           Silver
                        </button>
                     </div>

                     {/* Gold Tab Content */}
                     {activeTab === "gold" && (
                        <div className="p-6">
                           <div className="bg-gray-50 rounded-xl p-4 mb-6">
                              <div className="flex justify-between items-center">
                                 <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                                       <FaGem size={24} className="text-yellow-600" />
                                    </div>
                                    <div>
                                       <h4 className="font-bold text-gray-800">BUYING PRICE</h4>
                                       <p className="text-xs text-gray-500">24K • 999.0</p>
                                    </div>
                                 </div>
                                 <div className="text-right">
                                    <h3 className="text-2xl font-bold" style={{ color: PRIMARY_COLOR }}>₹{goldPricePerGram.toLocaleString()}/gm</h3>
                                    <p className="text-xs text-green-600">📈 0.00% since yesterday</p>
                                 </div>
                              </div>
                           </div>

                           <div className="space-y-4">
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Grams</label>
                                 <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                                    placeholder="10"
                                    value={goldGrams}
                                    onChange={(e) => handleGoldGramsChange(e.target.value)}
                                 />
                              </div>
                              <div className="flex justify-center">
                                 <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                    <FaArrowRight className="text-gray-400" />
                                 </div>
                              </div>
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                                 <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                    <input
                                       type="text"
                                       className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                                       placeholder="155200"
                                       value={goldAmount}
                                       onChange={(e) => handleGoldAmountChange(e.target.value)}
                                    />
                                 </div>
                              </div>
                              <button className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 mt-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                                 Buy Now
                              </button>
                           </div>
                        </div>
                     )}

                     {/* Silver Tab Content */}
                     {activeTab === "silver" && (
                        <div className="p-6">
                           <div className="bg-gray-50 rounded-xl p-4 mb-6">
                              <div className="flex justify-between items-center">
                                 <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                                       <FaGem size={24} className="text-gray-600" />
                                    </div>
                                    <div>
                                       <h4 className="font-bold text-gray-800">BUYING PRICE</h4>
                                       <p className="text-xs text-gray-500">999.0 Purity</p>
                                    </div>
                                 </div>
                                 <div className="text-right">
                                    <h3 className="text-2xl font-bold text-gray-800">₹{silverPricePerGram.toFixed(2)}/gm</h3>
                                    <p className="text-xs text-green-600">📈 0.00% since yesterday</p>
                                 </div>
                              </div>
                           </div>

                           <div className="space-y-4">
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Grams</label>
                                 <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400"
                                    placeholder="10"
                                    value={silverGrams}
                                    onChange={(e) => handleSilverGramsChange(e.target.value)}
                                 />
                              </div>
                              <div className="flex justify-center">
                                 <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                    <FaArrowRight className="text-gray-400" />
                                 </div>
                              </div>
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                                 <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                    <input
                                       type="text"
                                       className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400"
                                       placeholder="2834.9"
                                       value={silverAmount}
                                       onChange={(e) => handleSilverAmountChange(e.target.value)}
                                    />
                                 </div>
                              </div>
                              <button className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 mt-4" style={{ backgroundColor: SECONDARY_COLOR }}>
                                 Buy Now
                              </button>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </section>

         {/* ===== PAGE 2: FULL WIDTH IMAGE 1 ===== */}
         <FadeInUp>
            <div className="w-full">
               <Image src={imagesArray.banner1} alt="Gold Investment Banner" width={1920} height={400} className="w-full h-auto" />
            </div>
         </FadeInUp>

         {/* ===== PAGE 3: TRUSTED PARTNERS MARQUEE ===== */}
         <FadeInUp className="py-16" style={{ backgroundColor: BG_LIGHT }}>
            <div className="container mx-auto px-6">
               <h2 className="text-2xl font-bold text-center mb-10" style={{ color: SECONDARY_COLOR }}>{partnersData.title}</h2>
               <Marquee>
                  {partnersData.logos.map((logo, idx) => (
                     <img key={idx} src={logo} alt={`Partner ${idx + 1}`} className="h-12 w-auto grayscale hover:grayscale-0 transition" />
                  ))}
               </Marquee>
            </div>
         </FadeInUp>

         {/* ===== PAGE 4: FULL WIDTH IMAGE 2 ===== */}
         <FadeInUp>
            <div className="w-full">
               <Image src={imagesArray.banner2} alt="Digital Gold Banner" width={1920} height={400} className="w-full h-auto" />
            </div>
         </FadeInUp>

         {/* ===== PAGE 5: ABOUT US SECTION (Image Left, Text Right) ===== */}
         <FadeInUp className="py-20" style={{ backgroundColor: BG_GOLD }}>
            <div className="container mx-auto px-6">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl">
                     <Image src={imagesArray.aboutImage} alt="About DigiGold" width={600} height={450} className="w-full h-auto" />
                  </div>
                  <div>
                     <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: SECONDARY_COLOR }}>About Us</h2>
                     <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        DigiGold is India's most trusted digital platform for gold and silver where you can buy, sell and store online at live market rates. The minimum amount of purchase starts from just Rs 1. We also offer No locking period SIP in Gold with just starting Rs. 500 through periodic installments.
                     </p>
                     <p className="text-gray-600 text-lg leading-relaxed">
                        We assure you of the quality by serving 24 Karat Pure Gold of 99.9% purity with certifications.
                     </p>
                  </div>
               </div>
            </div>
         </FadeInUp>

         {/* ===== PAGE 6: FULL WIDTH IMAGE 3 ===== */}
         <FadeInUp>
            <div className="w-full">
               <Image src={imagesArray.banner3} alt="Gold Savings Banner" width={1920} height={400} className="w-full h-auto" />
            </div>
         </FadeInUp>

         {/* ===== PAGE 7: TRENDING PRODUCTS (4 divs in one row) ===== */}
         <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
            <div className="container mx-auto px-6">
               <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: SECONDARY_COLOR }}>{trendingProductsData.title}</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {trendingProductsData.products.map((product, idx) => (
                     <motion.div key={idx} whileHover={{ y: -8 }} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                        <div className="h-64 overflow-hidden bg-gray-100">
                           <Image src={imagesArray[product.imageKey as keyof typeof imagesArray]} alt={product.name} width={300} height={250} className="w-full h-full object-contain hover:scale-105 transition duration-500" />
                        </div>
                        <div className="p-5 text-center">
                           <h3 className="font-bold text-lg text-gray-800 mb-1">{product.name}</h3>
                           <p className="text-sm text-gray-500 mb-2">{product.description}</p>
                           <p className="text-xs text-gray-400 mb-3">Weight: {product.weight}</p>
                           <p className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>{product.price}</p>

                        </div>
                     </motion.div>
                  ))}
               </div>
            </div>
         </FadeInUp>

         {/* ===== PAGE 8: YOUTUBE VIDEO ===== */}
         <FadeInUp className="py-20" style={{ backgroundColor: BG_GOLD }}>
            <div className="container mx-auto px-6">
               <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold" style={{ color: SECONDARY_COLOR }}>Watch Our Video</h2>
                  <p className="text-gray-600 mt-2">Learn how DigiGold makes gold investment simple</p>
               </div>
               <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
                  <iframe
                     src={imagesArray.youtubeVideo}
                     title="DigiGold YouTube Video"
                     className="absolute top-0 left-0 w-full h-full"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                     allowFullScreen
                  ></iframe>
               </div>
            </div>
         </FadeInUp>

         {/* ===== PAGE 9: FOOTER BANNER IMAGE ===== */}
         <FadeInUp>
            <div className="w-full">
               <Image src={imagesArray.footerBanner} alt="Start Investing Today" width={1920} height={300} className="w-full h-auto" />
            </div>
         </FadeInUp>

         <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      </div>
   );
}