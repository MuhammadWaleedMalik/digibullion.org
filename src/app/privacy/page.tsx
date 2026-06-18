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

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy">
      <p>At DigiBullion, we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information.</p>
      
      <h3>1. Information We Collect</h3>
      <p>We collect information that you provide directly to us when you create an account, make a purchase, or communicate with our support team. This includes:</p>
      <ul>
        <li><strong>Personal Identifiers:</strong> Name, Email Address, Phone Number.</li>
        <li><strong>Regulatory Documents:</strong> PAN Card details and Aadhaar (for high-value transactions).</li>
        <li><strong>Financial Info:</strong> Bank account details for withdrawals and transaction history.</li>
      </ul>
      
      <h3>2. How We Use Your Information</h3>
      <p>We use the collected information to process your transactions, verify your identity for regulatory compliance, and provide you with updates about your investments and our services.</p>
      
      <h3>3. Security of Your Data</h3>
      <p>We implement robust technical and organizational measures to ensure the security of your data. All sensitive information is encrypted using industry-standard SSL technology and stored in secure environments audited for cyber-security.</p>
      
      <h3>4. Third-Party Sharing</h3>
      <p>We do not sell your personal data. We only share information with trusted partners (like vault keepers, payment gateways, and auditors) necessary to complete your transactions and provide our services.</p>
      
      <div className="mt-12 p-8 bg-[#FFF8E7] rounded-[40px] border border-[#D4AF37]/20">
         <h4 className="text-xl font-bold text-[#8B0000] mb-2">Your Privacy Matters</h4>
         <p className="text-gray-600 mb-4">You have the right to request a copy of your data or ask for its deletion at any time.</p>
         <Link href="/contact" className="inline-block px-6 py-2 bg-[#8B0000] text-white rounded-lg font-bold">Privacy Request</Link>
      </div>
    </PolicyLayout>
  );
}
