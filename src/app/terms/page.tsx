"use client";

import Link from "next/link";

const PolicyLayout = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="min-h-screen bg-white">
    <section className="bg-[#8B0000] py-20 text-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-black text-center">{title}</h1>
        <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
      </div>
    </section>
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="prose prose-lg prose-slate max-w-none">
          {children}
        </div>
      </div>
    </section>
  </div>
);

export default function TermsOfUse() {
  return (
    <PolicyLayout title="Terms Of Use">
      <p>Welcome to DigiBullion. By accessing or using our platform, you agree to comply with and be bound by the following terms and conditions.</p>
      
      <h3>1. Eligibility</h3>
      <p>You must be at least 18 years old and a resident of India to use our services and invest in digital gold and silver.</p>
      
      <h3>2. Account Responsibility</h3>
      <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
      
      <h3>3. Pricing and Transactions</h3>
      <p>Digital asset prices are based on real-time market data. DigiBullion reserves the right to cancel any transaction in the event of an obvious technical error or market manipulation.</p>
      
      <h3>4. Storage and Insurance</h3>
      <p>All gold and silver purchased are stored in world-class secure vaults and are 100% insured. You have the right to request physical delivery of your assets at any time.</p>
      
      <h3>5. Termination</h3>
      <p>We reserve the right to suspend or terminate your access to the platform for any violation of these terms or for fraudulent activity.</p>
    </PolicyLayout>
  );
}

