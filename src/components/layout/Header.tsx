"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Buy Gold", href: "/buy-gold" },
    { name: "Buy Silver", href: "/buy-silver" },
    { name: "Sell", href: "/sell" },
    { name: "SIP", href: "/sip" },
    { name: "Coins & Bars", href: "/coins-bars" },
    { name: "Gift", href: "/gift" },
    { name: "Partner with us", href: "/partner" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-2" : "bg-white py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-10 h-10">
              <div className="absolute inset-0 border-4 border-gold rounded-full opacity-30 animate-pulse"></div>
              <div className="text-gold text-2xl font-bold italic">DB</div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-maroon text-2xl font-black tracking-tighter">
                DIGIBULLION<span className="text-xs align-top">™</span>
              </span>
              <span className="text-[8px] text-gray-500 tracking-[0.2em] font-bold uppercase mt-0.5">
                RESERVING TODAY & TOMORROW
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-maroon font-semibold hover:text-gold transition-colors text-sm"
              >
                {link.name}
              </Link>
            ))}

            {user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                className="text-gold font-bold hover:text-gold-dark transition-colors text-sm border-b-2 border-gold"
              >
                Admin Dashboard
              </Link>
            )}

            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <span className="text-maroon font-bold text-sm bg-peach px-3 py-1.5 rounded-lg border border-peach-dark">
                      Hi, {user.name} {user.isSeized && <span className="text-xs text-red-500 font-normal">(Seized)</span>}
                    </span>
                    <button
                      onClick={logout}
                      className="bg-maroon hover:bg-maroon-dark text-white px-5 py-2 rounded-xl font-bold transition-all transform hover:scale-105 text-sm"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link
                      href="/login"
                      className="text-maroon font-bold hover:text-gold transition-colors text-sm px-4 py-2"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="bg-maroon hover:bg-maroon-light text-white px-6 py-2 rounded-xl font-bold transition-all transform hover:scale-105 text-sm shadow-md"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-maroon p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-inner flex flex-col gap-3 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-maroon font-semibold hover:text-gold py-2 border-b border-gray-50 transition-colors text-sm block"
              >
                {link.name}
              </Link>
            ))}

            {user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gold font-bold hover:text-gold-dark py-2 border-b border-gray-50 transition-colors text-sm block"
              >
                Admin Dashboard
              </Link>
            )}

            {!loading && (
              <div className="pt-2">
                {user ? (
                  <div className="flex flex-col gap-3">
                    <span className="text-maroon font-bold text-sm bg-peach p-3 rounded-xl border border-peach-dark block text-center">
                      Hi, {user.name} {user.isSeized && <span className="text-xs text-red-500 font-normal block">(Seized)</span>}
                    </span>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        logout();
                      }}
                      className="bg-maroon hover:bg-maroon-dark text-white w-full py-3 rounded-xl font-bold text-center text-sm"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-maroon font-bold text-center py-3 border border-maroon rounded-xl text-sm"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="bg-maroon hover:bg-maroon-light text-white text-center py-3 rounded-xl font-bold text-sm shadow-md"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
