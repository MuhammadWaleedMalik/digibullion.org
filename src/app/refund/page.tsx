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

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy">
      <h3>1. General Policy</h3>
      <p>Due to the live market nature of gold and silver prices, all completed purchase and sell transactions on DigiBullion are final and non-refundable. Once a trade is executed, it cannot be reversed as the price is locked in real-time.</p>
      
      <h3>2. Transaction Failures</h3>
      <p>In the event of a technical failure where the amount is debited from your bank account but the digital asset is not credited to your wallet:</p>
      <ul>
        <li>A full refund will be initiated automatically to the original payment source.</li>
        <li>The process typically takes 5-7 working days depending on your bank's policy.</li>
        <li>You will receive a confirmation email once the refund is processed from our end.</li>
      </ul>
      
      <h3>3. Physical Delivery Returns</h3>
      <p>For physical delivery of coins and bars, refunds are only applicable if the product is received in a damaged condition or does not match the specifications ordered. In such cases:</p>
      <ul>
        <li>Please contact us within 24 hours of delivery.</li>
        <li>An unboxing video is required as proof of damage.</li>
        <li>We will provide a replacement or a full refund after verifying the claim.</li>
      </ul>

      <div className="mt-12 p-8 bg-[#FFF8E7] rounded-[40px] border border-[#D4AF37]/20">
         <h4 className="text-xl font-bold text-[#8B0000] mb-2">Refund Status?</h4>
         <p className="text-gray-600 mb-4">If you haven't received your refund within 7 working days, please reach out with your transaction ID.</p>
         <Link href="/contact" className="inline-block px-6 py-2 bg-[#8B0000] text-white rounded-lg font-bold">Track Refund</Link>
      </div>
    </PolicyLayout>
  );
}
