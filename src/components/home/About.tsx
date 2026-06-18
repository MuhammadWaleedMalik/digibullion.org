"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Globe, Coins, LineChart } from "lucide-react";

const WhyDigiBullion = () => {
  const features = [
    {
      icon: <Coins className="w-10 h-10" />,
      title: "Affordability",
      desc: "DIGIBULLION offers the best price for all products compared to live market rates."
    },
    {
      icon: <LineChart className="w-10 h-10" />,
      title: "Systematic growth",
      desc: "With our no lock-in period SIP in Gold, you can achieve systematic growth of your investment."
    },
    {
      icon: <CheckCircle2 className="w-10 h-10" />,
      title: "Guaranteed Purity",
      desc: "We assure to serve you the purest 24 karat products with 99.9% purity and BIS Hallmark."
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Security",
      desc: "We serve our customers with the best & trusted vault keeper that provides security for transactions and storage."
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Accessibility",
      desc: "DIGIBULLION provides all services for its customers 24x7 globally."
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "High Liquidity",
      desc: "With DIGIBULLION you can buy, sell, gift, and store anywhere, anytime - online."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* About Us Part */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24 items-center">
          <div className="lg:w-1/2">
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="flex flex-col gap-6"
             >
                <h2 className="text-4xl font-black text-maroon flex flex-col">
                  About Us
                  <span className="w-20 h-1.5 bg-gold mt-2"></span>
                </h2>
                <p className="text-maroon-dark text-lg leading-relaxed font-medium">
                  DigiBullion is India’s most trusted digital platform for gold and silver where you can buy, sell and store online at live market rates. The minimum amount of purchase starts from just Rs 1. We also offer No locking period SIP in Gold with just starting Rs. 500 through periodic installments.
                </p>
                <p className="text-maroon-dark text-lg leading-relaxed font-medium">
                  We assure you of the quality by serving 24 Karat Pure Gold of 99.9% purity with certifications.
                </p>
                <button className="bg-maroon text-white font-bold px-10 py-4 rounded-xl w-fit hover:bg-maroon-light transition-all">
                  Read More
                </button>
             </motion.div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="w-full aspect-square bg-peach rounded-[50px] overflow-hidden">
                {/* Visual placeholder for trust/gold */}
                <div className="w-full h-full flex items-center justify-center text-gold opacity-20">
                   <ShieldCheck size={200} />
                </div>
             </div>
             <div className="absolute -bottom-10 -right-10 bg-gold p-8 rounded-3xl shadow-2xl text-white">
                <span className="text-5xl font-black">24K</span>
                <p className="font-bold">99.9% Pure</p>
             </div>
          </div>
        </div>

        {/* Why DigiBullion Part */}
        <div className="text-center mb-16">
           <h2 className="text-4xl font-black text-maroon inline-flex flex-col items-center">
             Why DigiBullion
             <span className="w-24 h-1.5 bg-gold mt-2"></span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border-2 border-gray-50 rounded-[40px] bg-white hover:border-gold/30 hover:shadow-2xl transition-all group"
            >
               <div className="w-16 h-16 bg-peach rounded-2xl flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-white transition-all mb-6">
                 {f.icon}
               </div>
               <h3 className="text-2xl font-black text-maroon mb-4">{f.title}</h3>
               <p className="text-gray-600 font-medium leading-relaxed">
                 {f.desc}
               </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyDigiBullion;
