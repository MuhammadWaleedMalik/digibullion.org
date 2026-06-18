"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const products = [
  {
    name: "DB 2 Gram Gold Coin 24k (99.9%)",
    category: "Gold Coin",
    metal: "Gold",
    purity: "24K (99.9%)",
  },
  {
    name: "DB 1 Gram Gold Mint Bar 24k (99.9%)",
    category: "Gold Bar",
    metal: "Gold",
    purity: "24K (99.9%)",
  },
  {
    name: "DB 10 Gram Silver Coin 24k (99.9%)",
    category: "Silver Coin",
    metal: "Silver",
    purity: "24K (99.9%)",
  },
  {
    name: "DB 20 Gram Silver Mint Bar 24k (99.9%)",
    category: "Silver Bar",
    metal: "Silver",
    purity: "24K (99.9%)",
  },
];

const Trending = () => {
  return (
    <section className="py-24 bg-peach/30">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
           <h2 className="text-4xl font-black text-maroon flex flex-col">
             Trending Products
             <span className="w-20 h-1.5 bg-gold mt-2"></span>
           </h2>
           <Link href="/coins-bars" className="text-maroon font-bold flex items-center gap-2 group hover:text-gold transition-colors">
              View All <ChevronRight className="group-hover:translate-x-1 transition-transform" />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {products.map((p, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               className="bg-white rounded-[40px] p-8 flex flex-col gap-6 shadow-xl hover:shadow-2xl transition-all group"
             >
                <div className="aspect-square bg-gray-50 rounded-3xl flex items-center justify-center overflow-hidden relative">
                   {/* Metal Indicator */}
                   <div className={`absolute top-4 left-4 px-4 py-1 rounded-full text-[10px] font-bold uppercase text-white ${p.metal === 'Gold' ? 'bg-gold' : 'bg-gray-400'}`}>
                      {p.metal}
                   </div>
                   
                   {/* Visual Placeholder for Product */}
                   <div className={`w-32 h-32 rounded-full shadow-inner flex items-center justify-center text-white/50 text-4xl font-black ${p.metal === 'Gold' ? 'bg-gradient-to-br from-gold-light to-gold-dark' : 'bg-gradient-to-br from-gray-200 to-gray-400'}`}>
                      DB
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                   <span className="text-gray-400 text-xs font-bold uppercase">{p.category}</span>
                   <h3 className="text-maroon font-bold text-lg leading-snug group-hover:text-gold transition-colors">
                     {p.name}
                   </h3>
                </div>

                <Link 
                  href="#"
                  className="mt-auto border-2 border-maroon text-maroon font-bold py-3 rounded-xl text-center hover:bg-maroon hover:text-white transition-all"
                >
                  View Details
                </Link>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;
