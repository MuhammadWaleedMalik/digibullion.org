"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function PricingPage() {
  const router = useRouter();
  const { user, showToast } = useAuth();

  const packages = [
    {
      id: "basic",
      name: "Basic Plan",
      price: "$19",
      period: "per month",
      description: "Ideal for starting out in digital gold assets.",
      features: [
        "Store up to 10g Gold/Silver",
        "Standard Broker Support",
        "Basic Live Pricing Charts",
        "Secure Custody Vaulting",
      ],
      color: "border-gray-200 bg-white text-maroon hover:border-gray-300",
      badge: null,
      btnStyle: "bg-maroon hover:bg-maroon-dark text-white",
    },
    {
      id: "standard",
      name: "Standard Plan",
      price: "$49",
      period: "per month",
      description: "Our most popular package for active digital asset traders.",
      features: [
        "Store up to 100g Gold/Silver",
        "Priority 24/7 Support",
        "Advanced Live Technical Analysis",
        "Insured Secure Custody Vaulting",
        "Zero Buy/Sell Transaction Fees",
      ],
      color: "border-gold bg-gradient-to-b from-white to-peach/20 text-maroon shadow-xl relative scale-105 hover:shadow-2xl",
      badge: "Most Popular",
      btnStyle: "bg-gold hover:bg-gold-dark text-white",
    },
    {
      id: "premium",
      name: "Premium Plan",
      price: "$99",
      period: "per month",
      description: "Full-scale coverage for high-net-worth gold investors.",
      features: [
        "Unlimited Gold/Silver Storage",
        "Dedicated Asset Manager",
        "Institutional-grade Dashboard & API",
        "Fully Insured Custody with Audit reports",
        "Zero Transaction Fees & Free Physical Delivery",
        "First Access to Coins & Bars Minting",
      ],
      color: "border-maroon bg-white text-maroon hover:border-maroon/80",
      badge: "Best Value",
      btnStyle: "bg-maroon hover:bg-maroon-dark text-white",
    },
  ];

  const handleSelectPackage = (packageId: string) => {
    if (!user) {
      showToast("Please log in to purchase a package", "info");
      router.push(`/login?redirect=/checkout?package=${packageId}`);
      return;
    }

    if (user.role === "admin") {
      showToast("System Administrators cannot purchase client packages.", "error");
      return;
    }

    router.push(`/checkout?package=${packageId}`);
  };

  return (
    <div className="min-h-screen bg-peach/10 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-maroon mb-4">
            Select Your <span className="text-gold">DigiBullion</span> Vault Package
          </h1>
          <p className="text-gray-500 font-bold max-w-2xl mx-auto uppercase text-xs tracking-widest">
            Choose a package that fits your reserve demands. Upgrade or change anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-[30px] p-8 border-2 transition-all duration-300 flex flex-col justify-between ${pkg.color}`}
            >
              <div>
                {pkg.badge && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gold text-white text-[10px] uppercase font-black px-4 py-1.5 rounded-full tracking-widest">
                    {pkg.badge}
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-black uppercase tracking-wider mb-2">{pkg.name}</h3>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{pkg.description}</p>
                </div>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black tracking-tight">{pkg.price}</span>
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">/ {pkg.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-gold font-bold">✓</span>
                      <span className="text-sm font-semibold text-gray-600 leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelectPackage(pkg.id)}
                className={`w-full py-4 rounded-2xl font-black tracking-wider text-sm transition-all transform hover:scale-[1.02] cursor-pointer ${pkg.btnStyle}`}
              >
                SELECT PACKAGE
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
