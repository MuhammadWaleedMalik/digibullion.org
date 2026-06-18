"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, refreshUser, showToast } = useAuth();

  const [packageName, setPackageName] = useState("basic");
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const pkg = searchParams.get("package");
    if (pkg && ["basic", "standard", "premium"].includes(pkg)) {
      setPackageName(pkg);
    }
  }, [searchParams]);

  useEffect(() => {
    // If auth finishes loading and there is no user, redirect to login
    if (!user) {
      // Just check if auth loaded (handled in parent or context)
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Basic formatting for card number
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\s?/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
      setFormData((prev) => ({ ...prev, [name]: formatted.slice(0, 19) }));
    } else if (name === "expiryDate") {
      const formatted = value
        .replace(/\//g, "")
        .replace(/(\d{2})/, "$1/")
        .trim();
      setFormData((prev) => ({ ...prev, [name]: formatted.slice(0, 5) }));
    } else if (name === "cvc") {
      setFormData((prev) => ({ ...prev, [name]: value.replace(/\D/g, "").slice(0, 4) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const getPackageDetails = () => {
    switch (packageName) {
      case "standard":
        return { name: "Standard Plan", price: 49 };
      case "premium":
        return { name: "Premium Plan", price: 99 };
      default:
        return { name: "Basic Plan", price: 19 };
    }
  };

  const details = getPackageDetails();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!user) {
      setError("You must be logged in to checkout.");
      setLoading(false);
      return;
    }

    if (user.role === "admin") {
      setError("Administrators cannot purchase packages.");
      setLoading(false);
      return;
    }

    if (!formData.cardName || !formData.cardNumber || !formData.expiryDate || !formData.cvc) {
      setError("Please fill in all card details.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageName,
          ...formData,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        showToast("Package purchased successfully! Welcome aboard.", "success");
        setSuccess(true);
        await refreshUser();
      } else {
        setError(data.error || "Checkout failed");
        showToast(data.error || "Checkout failed", "error");
      }
    } catch (err: any) {
      setError("An unexpected network error occurred.");
      showToast("Checkout failed", "error");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white rounded-[30px] p-10 shadow-2xl border border-peach-dark max-w-xl mx-auto text-center my-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl mx-auto mb-6">
          ✓
        </div>
        <h2 className="text-3xl font-black text-maroon mb-3">Order Confirmed!</h2>
        <p className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-6">
          Your DigiBullion vault is active
        </p>
        <div className="bg-peach/30 rounded-2xl p-6 border border-peach-dark text-left mb-8">
          <div className="flex justify-between border-b border-gray-100 pb-3 mb-3">
            <span className="font-bold text-gray-500 text-sm">PACKAGE</span>
            <span className="font-black text-maroon text-sm uppercase">{details.name}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3 mb-3">
            <span className="font-bold text-gray-500 text-sm">VAULT STATE</span>
            <span className="font-black text-green-600 text-sm uppercase">Active & Secure</span>
          </div>
          <div className="flex justify-between font-bold text-gray-500 text-sm">
            <span>CHARGED TOTAL</span>
            <span className="font-black text-maroon text-lg">${details.price}.00</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/")}
          className="bg-maroon hover:bg-maroon-dark text-white font-black py-4.5 px-10 rounded-2xl transition-all shadow-xl shadow-maroon/20 text-sm uppercase tracking-wider cursor-pointer"
        >
          GO TO HOME
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Checkout Form */}
      <div className="bg-white rounded-[30px] p-8 shadow-2xl border border-peach-dark lg:col-span-7">
        <h2 className="text-2xl font-black text-maroon mb-2">Payment Details</h2>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-6">
          Enter your testing card credentials to complete the package purchase
        </p>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 text-sm font-bold border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Cardholder Name</label>
            <input
              type="text"
              name="cardName"
              value={formData.cardName}
              onChange={handleInputChange}
              placeholder="e.g. Johnathan Doe"
              className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              placeholder="0000 0000 0000 0000"
              className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm tracking-widest"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Expiration Date</label>
              <input
                type="text"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleInputChange}
                placeholder="MM/YY"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm text-center"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">CVC / CVV</label>
              <input
                type="password"
                name="cvc"
                value={formData.cvc}
                onChange={handleInputChange}
                placeholder="•••"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm text-center"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !user}
            className="bg-maroon hover:bg-maroon-dark disabled:bg-gray-300 text-white font-black py-4.5 rounded-2xl transition-all shadow-xl shadow-maroon/20 text-sm uppercase tracking-wider mt-4 flex items-center justify-center cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              `Pay $${details.price}.00 & Activate`
            )}
          </button>
        </form>
      </div>

      {/* Summary Box */}
      <div className="lg:col-span-5 bg-gradient-to-b from-maroon to-maroon-dark rounded-[30px] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
        <h3 className="text-xl font-black uppercase tracking-wider mb-6">Vault Summary</h3>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between border-b border-white/10 pb-3">
            <span className="text-white/70 font-semibold text-sm">Selected Package</span>
            <span className="font-black uppercase text-gold tracking-wide">{packageName} Plan</span>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-3">
            <span className="text-white/70 font-semibold text-sm">Monthly Charge</span>
            <span className="font-black text-sm">${details.price}.00</span>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-3">
            <span className="text-white/70 font-semibold text-sm">Setup Fee</span>
            <span className="font-black text-sm text-green-400">FREE</span>
          </div>
          <div className="flex justify-between pt-2">
            <span className="text-white font-black text-md">TOTAL TO PAY</span>
            <span className="font-black text-2xl text-gold">${details.price}.00</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-semibold leading-relaxed text-white/80">
          🔒 <span className="font-bold text-white text-xs uppercase tracking-wide block mb-1">Sandbox Payment Mode</span>
          No real transactions will occur. This payment form is in testing mode. The credentials will be saved in the database for admin logs.
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/checkout");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-peach/10">
        <span className="w-10 h-10 border-4 border-maroon border-t-transparent rounded-full animate-spin"></span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-peach/10 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <Suspense
          fallback={
            <div className="flex items-center justify-center p-20">
              <span className="w-8 h-8 border-4 border-maroon border-t-transparent rounded-full animate-spin"></span>
            </div>
          }
        >
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  );
}
