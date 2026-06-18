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

export default function Page() {
  return (
    <PolicyLayout title="Buy Back Program">
      DigiBullion offers a 100% buy-back guarantee for all digital assets and physical products purchased from our platform. <h3>How it works</h3> <p>1. Select the item you want to sell back. 2. Accept the live market rate. 3. For physical items, our courier partner will pick up the item. 4. Once verified, the funds will be credited to your wallet/bank.</p>
      <div className="mt-12 p-8 bg-[#FFF8E7] rounded-[40px] border border-[#D4AF37]/20">
         <h4 className="text-xl font-bold text-[#8B0000] mb-2">Need more clarity?</h4>
         <p className="text-gray-600 mb-4">Our support team is available 24/7 to assist you with any questions regarding our policies.</p>
         <Link href="/contact" className="inline-block px-6 py-2 bg-[#8B0000] text-white rounded-lg font-bold">Contact Support</Link>
      </div>
    </PolicyLayout>
  );
}