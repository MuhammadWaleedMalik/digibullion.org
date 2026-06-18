"use client";

import Image from "next/image";
import Link from "next/link";
import { FaHandshake, FaChartLine, FaStore, FaUserTie } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#8B0000";

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#8B0000] py-24 text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Partner with DigiBullion</h1>
          <p className="text-xl opacity-80 max-w-2xl mx-auto mb-10">
            Join India's most trusted digital gold platform and grow your business with our lucrative partnership programs.
          </p>
          <button className="bg-[#D4AF37] text-[#8B0000] px-12 py-4 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl">
            BECOME A PARTNER
          </button>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] font-black text-white/5 italic select-none">
          DB
        </div>
      </section>

      {/* Partnership Models */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#8B0000] text-center mb-16">Choose Your Partnership Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Jeweller Partner",
                desc: "Enable your customers to buy and sell digital gold through your retail store. Boost footfall and digital sales.",
                icon: <FaStore />
              },
              {
                title: "Distributor",
                desc: "Build a network of agents and earn commissions on every transaction made through your network.",
                icon: <FaHandshake />
              },
              {
                title: "Financial Advisor",
                desc: "Offer digital gold and silver as a secure investment asset to your clients and earn recurring rewards.",
                icon: <FaUserTie />
              }
            ].map((model, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 text-center hover:translate-y-[-10px] transition-all">
                <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center text-[#D4AF37] text-3xl mx-auto mb-8">
                  {model.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{model.title}</h3>
                <p className="text-gray-500 leading-relaxed">{model.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner with Us */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-[#8B0000] mb-8">Why Partner with DigiBullion?</h2>
              <div className="space-y-6">
                {[
                  "Trusted Legacy of 40+ Years (Amrapali Gujarat)",
                  "Best-in-class commission structures",
                  "Seamless API integration for digital platforms",
                  "Dedicated support team for partners",
                  "Marketing support and branding assets provided",
                  "Real-time tracking and dashboard for earnings"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-medium text-gray-700">
                    <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center text-white text-xs">✓</div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gold/20 rounded-[50px] blur-2xl"></div>
                <img src="/p1.png" alt="Partner" className="relative z-10 rounded-[50px] shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-[#8B0000] rounded-[50px] p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Grow Your Business with Precious Metals</h2>
            <p className="text-lg opacity-80 mb-10 max-w-xl mx-auto">Contact our partnership team today and start your journey as a DigiBullion partner.</p>
            <form className="max-w-md mx-auto flex flex-col gap-4">
              <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-xl text-gray-800 outline-none" />
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-xl text-gray-800 outline-none" />
              <button className="bg-[#D4AF37] text-[#8B0000] py-4 rounded-xl font-bold text-lg hover:bg-white transition-all">
                SUBMIT INTEREST
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}