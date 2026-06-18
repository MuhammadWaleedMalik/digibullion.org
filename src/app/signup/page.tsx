"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.name || !formData.email || !formData.password || !formData.fullName || !formData.age) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    const res = await signup({
      ...formData,
      age: Number(formData.age),
    });

    setLoading(false);
    if (!res.success) {
      setError(res.error || "Failed to sign up");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-peach/30 py-20 px-4">
      <div className="bg-white w-full max-w-lg rounded-[40px] p-10 shadow-2xl relative overflow-hidden border border-peach-dark">
        <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r from-gold via-maroon to-gold"></div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-maroon mb-2">Create Account</h2>
          <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">
            Join DigiBullion and secure your assets
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 animate-pulse text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Row 1: Username & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Username *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. john_doe"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john@example.com"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                required
              />
            </div>
          </div>

          {/* Row 2: Full Name & Age */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Age *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 28"
                min="1"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                required
              />
            </div>
          </div>

          {/* Row 3: Password & Experience */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Experience</label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="e.g. 3 Years, Intermediate"
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Short Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us a bit about yourself..."
              rows={3}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-maroon hover:bg-maroon-dark disabled:bg-gray-300 text-white font-black py-4.5 rounded-2xl transition-all shadow-xl shadow-maroon/20 text-md mt-2 flex items-center justify-center cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              "REGISTER NOW"
            )}
          </button>

          <p className="text-center text-gray-500 font-bold text-xs uppercase tracking-wide mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-gold hover:underline">
              Log In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
