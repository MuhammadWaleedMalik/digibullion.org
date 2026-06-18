"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const [contactInfo, setContactInfo] = useState({
    email: "support@digibullion.com",
    phone: "+91 806 228 1387",
    address: "Amrapali House, opp.Monte Cresto, Nr. Taj Hotel, Sindhu Bhavan Road, Bopal Ahmedabad - 380058 Gujarat.",
  });

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const res = await fetch("/api/config");
        if (res.ok) {
          const data = await res.json();
          if (data.config) {
            setContactInfo({
              email: data.config.email || "support@digibullion.com",
              phone: data.config.phone || "+91 806 228 1387",
              address: data.config.address || "Amrapali House, opp.Monte Cresto, Nr. Taj Hotel, Sindhu Bhavan Road, Bopal Ahmedabad - 380058 Gujarat.",
            });
          }
        }
      } catch (err) {
        console.error("Error fetching footer config:", err);
      }
    };
    fetchContactInfo();
  }, []);

  const quickLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Refund Policy", href: "/refund" },
    { name: "Shipping Policy", href: "/shipping" },
    { name: "Return Policy", href: "/return" },
    { name: "Contact us", href: "/contact" },
    { name: "Contact Vault Keeper", href: "/vault-keeper" },
    { name: "Buy Back", href: "/buy-back" },
    { name: "Delete Account", href: "/delete-account" },
  ];

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Terms Of Use", href: "/terms" },
    { name: "Loan terms & POA", href: "/loan-terms" },
  ];

  return (
    <footer className="pt-16 overflow-hidden pb-8 bg-[#EDD4D1]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gold/30 pb-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex flex-col leading-none">
                <span className="text-maroon text-3xl font-black tracking-tighter">
                  DIGIBULLION<span className="text-xs align-top">™</span>
                </span>
                <span className="text-[10px] text-gray-500 tracking-[0.2em] font-bold uppercase mt-1 text-center">
                  RESERVING TODAY & TOMORROW
                </span>
              </div>
            </Link>
            <p className="text-maroon font-medium leading-relaxed max-w-xs">
              We at DIGIBULLION want to make your Gold & Silver journey Simple, Transparent, and Digital.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-maroon text-sm font-bold">Powered by</span>
                <div className="text-maroon-dark text-xl font-bold italic border-l-2 border-maroon pl-4">
                  Amrapali
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-maroon text-sm font-bold">Preferred Refinery</span>
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-[10px] text-center font-bold">
                  GUJARAT GOLD CENTRE
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-maroon font-bold text-xl mb-6 flex flex-col">
              Quick Links
              <span className="w-12 h-1 bg-gold mt-2"></span>
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-maroon hover:text-gold transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-maroon font-bold text-xl mb-6 flex flex-col">
              Company
              <span className="w-12 h-1 bg-gold mt-2"></span>
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-maroon hover:text-gold transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-maroon font-bold text-xl mb-6 flex flex-col">
              Contact Us
              <span className="w-12 h-1 bg-gold mt-2"></span>
            </h4>
            <div className="flex flex-col gap-4 text-maroon font-medium">
              <p className="leading-relaxed">{contactInfo.address}</p>
              <p className="text-lg font-bold">{contactInfo.phone}</p>
              <Link href={`mailto:${contactInfo.email}`} className="hover:text-gold transition-colors">
                {contactInfo.email}
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">
              {[
                { icon: <FaFacebookF />, color: "bg-[#B7565F]" },
                { icon: <FaInstagram />, color: "bg-[#B7565F]" },
                { icon: <FaTwitter />, color: "bg-[#B7565F]" },
                { icon: <FaLinkedinIn />, color: "bg-[#B7565F]" },
                { icon: <FaYoutube />, color: "bg-[#B7565F]" },
                { icon: <FaWhatsapp />, color: "bg-[#B7565F]" },
              ].map((social, i) => (
                <Link
                  key={i}
                  href="#"
                  className={`${social.color} text-white w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-maroon font-medium text-sm gap-4">
          <p>Copyright © 2026 DigiBullion.com All Rights Reserved</p>
          <p>
            Website & App Managed by{" "}
            <Link href="#" className="font-bold">
              Fleek Media
            </Link>
          </p>
        </div>
      </div>

      {/* Background Graphic (Gold Pattern) */}
      <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none overflow-hidden select-none">
        <div className="text-[200px] font-black text-gold leading-none translate-y-1/2 translate-x-1/4 italic">
          DB
        </div>
      </div>
    </footer>
  );
};

export default Footer;
