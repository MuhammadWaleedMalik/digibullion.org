"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const insights = [
  {
    title: "How digital gold offers instant liquidity compared to physical gold?",
    date: "May 10, 2026",
    category: "Liquidity",
  },
  {
    title: "Benefits of Investing in Digital Gold for First-Time Investors",
    date: "May 08, 2026",
    category: "Investment",
  },
  {
    title: "Digital Gold SIP: Invest in 24K Pure Gold Online with Just ₹100 Every Month",
    date: "May 05, 2026",
    category: "SIP",
  },
  {
    title: "How does investing in Digital Gold bridge the gap between Traditional gold & Modern Investment?",
    date: "May 01, 2026",
    category: "Insights",
  },
];

const Insights = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-maroon inline-flex flex-col items-center">
              Our Insights
              <span className="w-24 h-1.5 bg-gold mt-2"></span>
            </h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {insights.map((insight, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="group cursor-pointer bg-peach/10 p-8 rounded-[40px] border border-transparent hover:border-gold/20 hover:bg-white hover:shadow-2xl transition-all"
              >
                 <div className="flex justify-between items-start mb-6">
                    <span className="bg-maroon/10 text-maroon text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                       {insight.category}
                    </span>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-white transition-all shadow-md">
                       <ArrowUpRight className="w-6 h-6" />
                    </div>
                 </div>
                 <h3 className="text-2xl font-black text-maroon mb-4 leading-tight group-hover:text-gold transition-colors">
                   {insight.title}
                 </h3>
                 <div className="flex items-center gap-4 text-gray-400 font-bold text-sm">
                    <span>{insight.date}</span>
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                    <span>5 min read</span>
                 </div>
              </motion.div>
            ))}
         </div>

         <div className="mt-16 text-center">
            <button className="border-2 border-maroon text-maroon font-bold px-12 py-4 rounded-xl hover:bg-maroon hover:text-white transition-all">
              View All Blog Posts
            </button>
         </div>
      </div>
    </section>
  );
};

export default Insights;
