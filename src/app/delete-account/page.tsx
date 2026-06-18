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
        <div className="prose prose-lg prose-slate max-w-none text-center lg:text-left">
          {children}
        </div>
      </div>
    </section>
  </div>
);

export default function Page() {
  return (
    <PolicyLayout title="Delete Account">
      <h3>Delete Account</h3>
      <p>We're sorry to see you go. To delete your account, ensure your wallet balance is zero and contact our support team for verification.</p>
      <div className="mt-12 p-8 bg-gray-50 rounded-[40px] border border-dashed border-gray-200 text-center">
         <p className="text-xl font-bold text-gray-400">Content Updating Soon</p>
         <p className="text-gray-400 mt-2">We are finalizing the detailed legal and informational content for this section.</p>
      </div>
    </PolicyLayout>
  );
}