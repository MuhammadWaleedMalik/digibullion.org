"use client";

import { useState } from "react";

const faqData = [
  {
    category: "Gold & Silver",
    items: [
      { q: "What is the purity of Gold offered?", a: "DigiBullion offers 24 Karat Gold with 99.9% purity." },
      { q: "What is the purity of Silver offered?", a: "DigiBullion offers Silver with 99.9% purity (999.0 fine)." },
      { q: "Is there any storage fee?", a: "No, we offer free insured storage for your digital gold and silver in world-class vaults." },
      { q: "Can I get physical delivery?", a: "Yes, you can convert your digital balance into physical coins and bars at any time." },
    ]
  },
  {
    category: "Transactions",
    items: [
      { q: "What is the minimum investment?", a: "You can start investing in gold or silver with as little as ₹1." },
      { q: "How do I sell my digital holdings?", a: "You can sell your digital gold or silver instantly at live market prices through the Sell section." },
      { q: "When will the money reach my account?", a: "Upon selling, the funds are typically credited to your bank account within minutes." },
    ]
  },
  {
    category: "Account & Security",
    items: [
      { q: "Is my investment safe?", a: "Yes, all assets are stored in secure vaults and are 100% insured. Your digital balance is legally your property." },
      { q: "Do I need KYC?", a: "KYC is required if your single transaction or cumulative transactions exceed certain regulatory limits (typically ₹2,00,000)." },
    ]
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (idx: string) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#8B0000] py-24 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Frequently Asked Questions</h1>
          <p className="text-xl opacity-80">Everything you need to know about DigiBullion</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {faqData.map((cat, catIdx) => (
            <div key={catIdx} className="mb-16">
              <h2 className="text-2xl font-bold text-[#8B0000] mb-8 pb-2 border-b-2 border-gold/20 inline-block">{cat.category}</h2>
              <div className="space-y-4">
                {cat.items.map((item, itemIdx) => {
                  const idx = `${catIdx}-${itemIdx}`;
                  return (
                    <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                      <button 
                        onClick={() => toggle(idx)}
                        className="w-full text-left px-8 py-6 font-bold text-gray-800 hover:bg-gray-50 flex justify-between items-center transition-all"
                      >
                        {item.q}
                        <span className="text-gold text-2xl">{openIndex === idx ? "−" : "+"}</span>
                      </button>
                      {openIndex === idx && (
                        <div className="px-8 py-6 bg-gray-50 text-gray-600 border-t border-gray-100 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
