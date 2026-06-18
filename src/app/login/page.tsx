"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    const res = await login(email, password);
    setLoading(false);
    if (!res.success) {
      setError(res.error || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-peach/30 py-20 px-4">
      <div className="bg-white w-full max-w-md rounded-[40px] p-10 shadow-2xl relative overflow-hidden border border-peach-dark">
        <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r from-gold via-maroon to-gold"></div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-maroon mb-2">Welcome Back</h2>
          <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">
            Log in to your DigiBullion account
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-maroon font-bold text-xs ml-2 uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-semibold text-gray-700 text-sm"
              required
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
              "LOG IN"
            )}
          </button>

          <p className="text-center text-gray-500 font-bold text-xs uppercase tracking-wide mt-4">
            Don't have an account?{" "}
            <Link href="/signup" className="text-gold hover:underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
