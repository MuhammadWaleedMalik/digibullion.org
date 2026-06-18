"use client";

import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#8B0000] py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contact Us</h1>
          <p className="text-xl opacity-80">We're here to help you with your investment journey</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#8B0000] mb-8">Get In Touch</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-[#D4AF37] text-2xl flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Our Office</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Amrapali House, opp.Monte Cresto, Nr. Taj Hotel, <br />
                      Sindhu Bhavan Road, Bopal Ahmedabad - 380058 Gujarat.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-[#D4AF37] text-2xl flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Phone Number</h3>
                    <p className="text-gray-600">+91 806 228 1387</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-[#D4AF37] text-2xl flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Email Address</h3>
                    <p className="text-gray-600">support@digibullion.com</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 text-2xl flex-shrink-0">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">WhatsApp Support</h3>
                    <p className="text-gray-600">Chat with our experts for quick resolutions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-[40px] shadow-2xl p-10 border border-gray-100">
              <h3 className="text-2xl font-bold text-[#8B0000] mb-8">Send us a message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-gold rounded-xl outline-none transition-all" />
                  <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-gold rounded-xl outline-none transition-all" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-gold rounded-xl outline-none transition-all" />
                <textarea placeholder="Your Message" rows={5} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-gold rounded-xl outline-none transition-all"></textarea>
                <button className="w-full bg-[#8B0000] text-white py-5 rounded-xl font-black text-xl hover:bg-maroon-light transition-all shadow-xl shadow-red-900/20">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
