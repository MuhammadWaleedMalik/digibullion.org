"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [activeTab, setActiveTab] = useState<"gold" | "silver">("gold");

  const goldPrice = 15520.00;
  const silverPrice = 283.49;

  return (
    <section className="relative bg-white pt-12 pb-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-peach rounded-l-[100px] -z-10 transform translate-x-1/4"></div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
             <h1 className="text-maroon text-4xl lg:text-6xl font-black leading-tight">
               Get access to the safest way of procuring <span className="text-gold">Gold / Silver</span>
             </h1>
             <p className="text-maroon-dark text-lg font-medium max-w-xl">
               We at DigiBullion want to make your gold journey simple, transparent and trustworthy so that you can get the optimum output of your savings.
             </p>

             {/* Tab Switcher */}
             <div className="flex bg-gray-100 p-1 rounded-full w-fit mt-4">
                <button 
                  onClick={() => setActiveTab("gold")}
                  className={`px-8 py-2 rounded-full font-bold transition-all ${activeTab === "gold" ? "bg-maroon text-white" : "text-maroon hover:bg-gray-200"}`}
                >
                  GOLD
                </button>
                <button 
                  onClick={() => setActiveTab("silver")}
                  className={`px-8 py-2 rounded-full font-bold transition-all ${activeTab === "silver" ? "bg-maroon text-white" : "text-maroon hover:bg-gray-200"}`}
                >
                  SILVER
                </button>
             </div>

             {/* Price Card */}
             <motion.div 
               key={activeTab}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="bg-white border-2 border-gold/20 shadow-2xl rounded-3xl p-8 max-w-md flex flex-col gap-4"
             >
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                   <div className="flex flex-col">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Buying Price</span>
                      <span className="text-maroon font-black text-xl">24K • 999.0</span>
                   </div>
                   <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                      <div className="w-6 h-6 bg-gold rounded-full"></div>
                   </div>
                </div>
                <div className="flex flex-col py-2">
                   <span className="text-maroon text-4xl font-black">₹{activeTab === "gold" ? goldPrice : silverPrice}/gm</span>
                   <span className="text-green-500 text-sm font-bold flex items-center gap-1 mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                      </svg>
                      0.00% since yesterday
                   </span>
                </div>
                <Link 
                  href="#"
                  className="bg-maroon hover:bg-maroon-light text-white text-center py-4 rounded-xl font-black text-xl transition-all shadow-lg shadow-maroon/20 mt-4"
                >
                  Buy Now
                </Link>
             </motion.div>
          </motion.div>

          {/* Right Side: Imagery/Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
             <div className="relative w-80 h-80 md:w-[450px] md:h-[450px]">
                {/* Simulated Gold Coin/Bar */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-light via-gold to-gold-dark rounded-full shadow-2xl flex items-center justify-center transform rotate-12">
                   <div className="text-white/20 text-9xl font-black">DB</div>
                </div>
                <div className="absolute inset-4 border-2 border-white/30 rounded-full"></div>
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gold/20"
                >
                   <div className="w-10 h-10 bg-gold rounded-full"></div>
                   <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-bold uppercase">Safe Vault</span>
                      <span className="text-maroon font-bold text-sm">100% Insured</span>
                   </div>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ repeat: Infinity, duration: 5 }}
                  className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gold/20"
                >
                   <div className="w-10 h-10 bg-maroon rounded-full"></div>
                   <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-bold uppercase">SIP Growth</span>
                      <span className="text-maroon font-bold text-sm">₹100/Month</span>
                   </div>
                </motion.div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
