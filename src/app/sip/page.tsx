"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#8B0000";
const BG_LIGHT = "#FFF8E7";
const BG_WHITE = "#FFFFFF";

// ============================================================================
// CENTRALIZED MEDIA ARRAY
// ============================================================================
const mediaArray = {
  bannerRectangle: "https://digigold.com/images/banner-wallate.gif",
  bannerWallate: "https://digigold.com/images/1.png",
  purityIcon: "https://digigold.com/images/purity.png",
  lockPeriodIcon: "https://digigold.com/images/lock%20period.png",
  easyUserIcon: "https://digigold.com/images/easy%20user.png",
  investmentIcon: "https://digigold.com/images/investment.png",
  benefits1: "https://digigold.com/images/benefits1.gif",
  benefits2: "https://digigold.com/images/benefits2.gif",
  benefits3: "https://digigold.com/images/benefits3.gif",
  benefits4: "https://digigold.com/images/benefits4.gif",
  benefits5: "https://digigold.com/images/benefits5.gif",
  benefits6: "https://digigold.com/images/benefits6.gif",
  digitalToPhysical: "https://digigold.com/images/digitaltophycical.gif",
  sellInstantly: "https://digigold.com/images/shellinstantely.gif",
  giftDigitally: "https://digigold.com/images/giftdigitally.gif",
  startSip1: "https://digigold.com/images/startsip1.png",
  startSip2: "/images/startsip2.png",
  startSip3: "/images/startsip3.png",
  startSip4: "/images/startsip4.png",
};

// ============================================================================
// BENEFITS DATA
// ============================================================================
const benefitsData = [
  { title: "Affordable\nInvestment", gif: mediaArray.benefits1 },
  { title: "Easy &\nFlexible", gif: mediaArray.benefits2 },
  { title: "0%\nCommission", gif: mediaArray.benefits3 },
  { title: "Safe &\nSecure", gif: mediaArray.benefits4 },
  { title: "Inflation-\nProof", gif: mediaArray.benefits5 },
  { title: "0% Storage\nCharge", gif: mediaArray.benefits6 },
];

// ============================================================================
// STORED DATA
// ============================================================================
const storedData = [
  {
    title: "Digital to Physical",
    description: "Convert accumulated Gold/Silver to physical coins & bars, delivered PAN India.",
    gif: mediaArray.digitalToPhysical,
  },
  {
    title: "Sell Instantly",
    description: "Withdraw your Gold/Silver & have it directly deposited into your bank account.",
    gif: mediaArray.sellInstantly,
  },
  {
    title: "Gift Digitally",
    description: "Gift digital Gold/Silver to loved ones, making each occasion special & memorable.",
    gif: mediaArray.giftDigitally,
  },
];

// ============================================================================
// SIP STEPS DATA
// ============================================================================
const sipStepsData = [
  { id: "OpenSIP", title: "1. Open SIP In DigiBullion App", description: "Start your SIP journey with the DigiBullion App.", image: mediaArray.startSip1 },
  { id: "YourAmount", title: "2. Set Your Amount", description: "Choose your investment amount Min. ₹ 500 in gold or silver.", image: mediaArray.startSip2 },
  { id: "YourSIP", title: "3. Plan Your SIP", description: "Pick from a daily or monthly SIP and set the duration.", image: mediaArray.startSip3 },
  { id: "Payment", title: "4. Make Payment", description: "Approve the autopay mandate and watch your savings grow.", image: mediaArray.startSip4 },
];

// ============================================================================
// YouTube Videos Data
// ============================================================================
const youtubeVideos = [
  "https://www.youtube.com/embed/qyLETI12Z8E?autoplay=1&mute=1",
  "https://www.youtube.com/embed/rVFf6WkUsLg?autoplay=1&mute=1",
  "https://www.youtube.com/embed/uvUmnBUlEWQ?autoplay=1&mute=1",
  "https://www.youtube.com/embed/lXG5B8U9a9g?autoplay=1&mute=1",
];

// ============================================================================
// SIP CALCULATOR COMPONENT
// ============================================================================
function SIPCalculator() {
  const [activeTab, setActiveTab] = useState<"investment" | "target">("investment");
  const [investmentAmount, setInvestmentAmount] = useState(500);
  const [investmentYears, setInvestmentYears] = useState(1);
  const [investmentRate, setInvestmentRate] = useState(9);
  
  const [targetAmount, setTargetAmount] = useState(5000);
  const [targetYears, setTargetYears] = useState(1);
  const [targetRate, setTargetRate] = useState(7);

  const calculateFutureValue = (amount: number, years: number, rate: number) => {
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    const futureValue = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    return Math.round(futureValue);
  };

  const calculateMonthlySIP = (target: number, years: number, rate: number) => {
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    const monthlySIP = target * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1);
    return monthlySIP.toFixed(2);
  };

  const totalInvestment = investmentAmount * investmentYears * 12;
  const estimatedReturn = calculateFutureValue(investmentAmount, investmentYears, investmentRate);
  const estReturn = estimatedReturn - totalInvestment;

  const monthlySIPAmount = calculateMonthlySIP(targetAmount, targetYears, targetRate);
  const investedPercent = totalInvestment > 0 ? (totalInvestment / estimatedReturn) * 100 : 50;

  return (
    <div className="sip-calculator homepad overflow">
      <div className="container mx-auto px-4">
        <div className="row mb-6">
          <div className="col-lg-6">
            <h4 className="text-3xl font-bold text-[#8B0000] relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#D4AF37]">Gold & Silver SIP Calculator</h4>
            <p className="text-gray-600 mt-3">A Systematic Investment Plan (SIP) Calculator helps you find your monthly SIP return or the SIP amount needed to reach your target return.</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b">
            <button className={`pb-3 px-4 font-semibold transition ${activeTab === "investment" ? "border-b-2 text-[#D4AF37]" : "text-gray-500"}`} style={{ borderBottomColor: activeTab === "investment" ? PRIMARY_COLOR : "transparent" }} onClick={() => setActiveTab("investment")}>Investment Amount</button>
            <button className={`pb-3 px-4 font-semibold transition ${activeTab === "target" ? "border-b-2 text-[#D4AF37]" : "text-gray-500"}`} style={{ borderBottomColor: activeTab === "target" ? PRIMARY_COLOR : "transparent" }} onClick={() => setActiveTab("target")}>Target Amount</button>
          </div>

          {activeTab === "investment" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-6">
                  <img src={mediaArray.investmentIcon} alt="Investment" className="w-12 h-12" />
                  <div><p className="text-[#D4AF37] font-semibold">Returns Estimator</p><p className="text-sm text-gray-500">Estimation is based on the past 10 years of performance</p></div>
                </div>
                <div className="mb-4"><label className="block text-gray-700 font-medium mb-2">ENTER AMOUNT (per month)</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span><input type="number" value={investmentAmount} onChange={(e) => setInvestmentAmount(Number(e.target.value))} className="w-full pl-8 pr-4 py-3 border rounded-lg" /></div></div>
                <div className="mb-4"><div className="flex justify-between"><span>Select Duration</span><span>{investmentYears} Yrs</span></div><input type="range" min="1" max="30" value={investmentYears} onChange={(e) => setInvestmentYears(Number(e.target.value))} className="w-full" /></div>
                <div><div className="flex justify-between"><span>Expected Rate of Return</span><span>{investmentRate}%</span></div><input type="range" min="7" max="20" value={investmentRate} onChange={(e) => setInvestmentRate(Number(e.target.value))} className="w-full" /></div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <p className="text-[#D4AF37] mb-2">The total value of your investment after {investmentYears} Year will be</p>
                <div className="text-4xl font-bold text-gray-800 mb-6">₹{estimatedReturn.toLocaleString()}</div>
                <div className="space-y-3"><div className="flex justify-between"><span>Invested Amount</span><span className="font-semibold">₹{totalInvestment.toLocaleString()}</span></div><div className="flex justify-between"><span>Est. Return</span><span className="font-semibold text-green-600">+₹{estReturn.toLocaleString()}</span></div></div>
              </div>
            </div>
          )}

          {activeTab === "target" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-6"><img src={mediaArray.investmentIcon} alt="Target" className="w-12 h-12" /><div><p className="text-[#D4AF37] font-semibold">Returns Estimator</p><p className="text-sm text-gray-500">Estimation is based on the past 10 years of performance</p></div></div>
                <div className="mb-4"><label className="block text-gray-700 font-medium mb-2">Expected Target Amount</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span><input type="number" value={targetAmount} onChange={(e) => setTargetAmount(Number(e.target.value))} className="w-full pl-8 pr-4 py-3 border rounded-lg" /></div></div>
                <div className="mb-4"><div className="flex justify-between"><span>Select Duration</span><span>{targetYears} Yrs</span></div><input type="range" min="1" max="30" value={targetYears} onChange={(e) => setTargetYears(Number(e.target.value))} className="w-full" /></div>
                <div><div className="flex justify-between"><span>Expected Rate of Return</span><span>{targetRate}%</span></div><input type="range" min="7" max="30" step="0.01" value={targetRate} onChange={(e) => setTargetRate(Number(e.target.value))} className="w-full" /></div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center"><p className="text-[#D4AF37] mb-2">For next {targetYears} years, your monthly investment will be</p><div className="text-4xl font-bold text-gray-800 mb-6">₹{monthlySIPAmount}</div><div className="text-xs text-gray-400">Disclaimer: Digital gold and Digital SIP investments are subject to market risks and price fluctuations. Please review all related documents and understand the risks involved before investing. Past performance does not guarantee future results</div></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function SIPPage() {
  const [activeSipStep, setActiveSipStep] = useState("OpenSIP");

  return (
    <div className="min-h-screen bg-white">
      
      {/* ===== HERO BANNER SECTION ===== */}
      <section className="relative min-h-[500px] overflow-hidden">
        <div className="absolute top-0 right-0 "><img src={mediaArray.bannerRectangle} alt="" className="w-full h-auto" /></div>
        <div className="absolute bottom-0 right-0 opacity-30"><img src={mediaArray.bannerWallate} alt="" className="w-96 h-auto" /></div>
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">Start Gold & Silver SIP Today <br /> and Secure Your Future</h1>
            <p className="text-2xl font-semibold text-red-900 mb-8"><span className="text-[#D4AF37]">With Just Rs.500</span></p>
            <a href="#" className="inline-block px-8 py-3 bg-[#D4AF37] text-gray-800 font-semibold rounded-lg hover:opacity-90 transition">Start Now</a>
            <div className="flex gap-8 mt-8">
              <div className="flex items-center gap-3"><img src={mediaArray.purityIcon} alt="Purity" className="w-10 h-10" /><div><p className="text-white font-semibold">24K</p><p className="text-white text-sm">PURITY</p></div></div>
              <div className="flex items-center gap-3"><img src={mediaArray.lockPeriodIcon} alt="No Lock-in" className="w-10 h-10" /><div><p className="text-white font-semibold">NO LOCK-IN</p><p className="text-white text-sm">PERIOD</p></div></div>
              <div className="flex items-center gap-3"><img src={mediaArray.easyUserIcon} alt="Easy User" className="w-10 h-10" /><div><p className="text-white font-semibold">EASY USER</p><p className="text-white text-sm">INTERFACE</p></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SIP CALCULATOR ===== */}
      <SIPCalculator />

      {/* ===== BENEFITS OF DIGIBULLION SIP ===== */}
      <section className="py-16 bg-[#FFF9EB]">
        <div className="container mx-auto px-4">
          <h4 className="text-3xl font-bold text-[#8B0000] text-center mb-12 relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#D4AF37]">Benefits of DigiBullion SIP</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitsData.map((benefit, idx) => (
              <div key={idx} className="bg-[#B7565F] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition group">
                <div className="p-6 text-center"><p className="text-xl font-semibold text-[#8B0000] whitespace-pre-line">{benefit.title}</p></div>
                <div className="h-40 overflow-hidden"><img src={benefit.gif} alt={benefit.title} className="w-full h-full object-contain group-hover:scale-105 transition duration-500" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHAT CAN YOU DO WITH ACCUMULATED DIGITAL GOLD/SILVER ===== */}
      <section className="py-16 bg-[#FFF9EB]">
        <div className="container mx-auto px-4">
          <h4 className="text-3xl font-bold text-[#8B0000] text-center mb-12">What can you do with Accumulated Digital Gold/Silver?</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {storedData.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition text-center group">
                <div className="h-48 overflow-hidden"><img src={item.gif} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-6"><h4 className="text-xl font-bold text-[#8B0000] mb-3">{item.title}</h4><div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mb-3"></div><p className="text-gray-600">{item.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW TO START SIP IN GOLD/SILVER ===== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h4 className="text-3xl font-bold text-[#8B0000] text-center mb-12">How to Start SIP in Gold/Silver</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              {sipStepsData.map((step) => (
                <button key={step.id} onClick={() => setActiveSipStep(step.id)} className={`w-full text-left p-4 rounded-xl transition ${activeSipStep === step.id ? "bg-[#8B0000] text-white" : "bg-gray-50 hover:bg-gray-100"}`}>
                  <p className="font-semibold text-lg">{step.title}</p>
                  <p className={`text-sm mt-1 ${activeSipStep === step.id ? "text-gray-200" : "text-gray-500"}`}>{step.description}</p>
                </button>
              ))}
              <a href="#" className="inline-block px-8 py-3 bg-[#D4AF37] text-gray-800 font-semibold rounded-lg hover:opacity-90 transition mt-4">Start SIP Now</a>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 flex justify-center">
              <img src={sipStepsData.find(s => s.id === activeSipStep)?.image || mediaArray.startSip1} alt="SIP Step" className="max-w-full h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT OUR USERS SAY (YouTube Videos) ===== */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h4 className="text-3xl font-bold text-[#8B0000] text-center mb-12">What Our Users Say</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {youtubeVideos.map((video, idx) => (
              <div key={idx} className="aspect-video rounded-xl overflow-hidden shadow-lg"><iframe src={video} className="w-full h-full" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe></div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}