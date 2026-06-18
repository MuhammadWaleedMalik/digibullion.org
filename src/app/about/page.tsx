"use client";

import { FaHistory, FaBullseye, FaGem, FaUsers, FaLock } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#8B0000] py-32 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-8">Our Legacy of Purity</h1>
          <p className="text-xl opacity-80 max-w-3xl mx-auto">
            DigiBullion is a brand by Amrapali Gujarat, a trusted name in the precious metals industry for over 40 years.
          </p>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] font-black text-white/5 italic select-none">
          DB
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <img src="https://digigold.com/media/original/public/content/digigold-pack-sample-home.webp" alt="Legacy" className="rounded-[50px] shadow-2xl" />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-[#8B0000] mb-8">Over 4 Decades of Trust</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded with a vision to make gold and silver investment accessible to every Indian household, DigiBullion combines the timeless value of physical bullion with the convenience of modern technology.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                As a subsidiary of Amrapali Gujarat, we leverage a deep understanding of market dynamics and a commitment to 99.9% purity. We are among the top 5 bullion dealers in India, ensuring that your investments are handled by the best in the business.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-4xl font-black text-[#D4AF37]">40+</h3>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Years of Experience</p>
                </div>
                <div>
                  <h3 className="text-4xl font-black text-[#D4AF37]">Top 5</h3>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Bullion Dealers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#8B0000] text-center mb-16">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "Transparency", 
                desc: "Every transaction and price on DigiBullion is real-time and fully transparent, with no hidden costs.",
                icon: <FaGem />
              },
              { 
                title: "Security", 
                desc: "Your physical assets are stored in government-trusted BRINKS vaults and are 100% insured.",
                icon: <FaLock />
              },
              { 
                title: "Accessibility", 
                desc: "We believe gold investment shouldn't be limited to the wealthy. Start your journey with just ₹1.",
                icon: <FaUsers />
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 hover:scale-105 transition-all text-center">
                <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center text-[#D4AF37] text-3xl mx-auto mb-8">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
