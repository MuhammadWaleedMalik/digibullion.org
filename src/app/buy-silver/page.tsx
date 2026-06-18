"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
    FaRupeeSign, FaStar, FaPlay, FaPause, FaChevronLeft, FaChevronRight,
    FaShieldAlt, FaGem, FaLock, FaHeadset, FaChartLine, FaGift
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#8B0000";
const BG_LIGHT = "#FFF8E7";
const BG_WHITE = "#FFFFFF";
const TEXT_DARK = "#1E293B";

// ============================================================================
// CENTRALIZED MEDIA ARRAY
// ============================================================================
const mediaArray = {
    // Images
    silverIcon: "https://www.digigold.com/media/original/public/ImageMedia/COUHmLJaUaXdThC7EaTEsUjdspZrCD5QxVF1vnPt.png",
    starIcon: "https://digigold.com/images/star.png",
    playStoreLogo: "https://digigold.com/images/ios-store-logo.png",
    iosStoreLogo: "https://digigold.com/images/play-store-logo.png",
    faQuoteLeft: "/images/fa-quote-left.png",


    // Trust Badges
ggcLogo: "https://digigold.com/images/buygold/ggc.webp",
  amrapaliLogo: "https://digigold.com/images/buygold/amrapali_gujarat.webp",
  indiaPostLogo: "https://digigold.com/images/buygold/bhartiya_daak.webp",
  sequelLogo: "https://digigold.com/images/buygold/IBJA-B2C.png",
  ibjaLogo: "https://digigold.com/images/buygold/iso.webp",
  isoLogo: "https://digigold.com/images/buygold/nabl.webp",
  nablLogo: "https://digigold.com/images/buygold/bhartiya_manak_bureau.webp",
  bisLogo: "https://digigold.com/images/buygold/bhartiya_manak_bureau.webp",

    // Media Logos
  mediaLogo1: "https://digigold.com/images/buygold/client_logo01.jpg",
  mediaLogo2: "https://digigold.com/images/buygold/client_logo02.jpg",
  mediaLogo3: "https://digigold.com/images/buygold/client_logo03.jpg",
  mediaLogo4: "https://digigold.com/images/buygold/client_logo04.jpg",

  howItWorksVideo: "https://digigold.com/video/digital-gold-investment-work.mp4",
  whatCanYouDoVideo: "https://digigold.com/video/digital-gold-investment-work.mp4",

  // Backgrounds
  redBg: "/images/buygold/red_bg.webp",
  whyUsBg: "/images/buygold/why-us-bg.webp",
};

// ============================================================================
// SILVER REVIEWS DATA
// ============================================================================
const silverReviewsData = [
    {
        id: 1,
        name: "Bleyl Mckennie",
        text: "This app has a separate section for gifting which is very helpful. I gifted to my mother for her birthday and she loved it.",
        rating: 5,
        store: "playstore",
    },
    {
        id: 2,
        name: "parth",
        text: "Your silver and gold product is better than others and quality is also good.",
        rating: 5,
        store: "ios",
    },
    {
        id: 3,
        name: "Ashish Shekhva",
        text: "My experience is good with DigiGold. First i feel digital gold is safe or not but once i have try i feel so free no extra changes and also lowest price in market. About the DigiGold aap is very smooth and best for savings(SIP).",
        rating: 5,
        store: "playstore",
    },
    {
        id: 4,
        name: "Ghalib Kondaer",
        text: "I had many questions before using the app. I called them and they solved each and every query.",
        rating: 5,
        store: "ios",
    },
    {
        id: 5,
        name: "Khushi Patel",
        text: "This app is very user friendly app. Very easy to purchase and safely I got my delivery at my doorstep without any roadblocks. I just love to buy with this platform and also recommend to others as well.🤗",
        rating: 5,
        store: "playstore",
    },
];

// ============================================================================
// SILVER FAQ DATA
// ============================================================================
const silverFaqData = [
    { question: "What is the Purity of Silver offered under DigiBullion?", answer: "DigiBullion offers 999.0 fine silver (99.9% pure)." },
    { question: "Does DigiBullion charge for the storage of my silver?", answer: "DigiBullion offers free storage for up to one year, after which we reserve the right to charge a yearly nominal fee for the storage of your silver, which shall be notified from time to time." },
    { question: "Is it mandatory to upload my PAN card?", answer: "It is not mandatory to upload your PAN card; however, you may be prompted to do so if you wish to purchase silver that is worth more than Rs. 2,00,000." },
    { question: "Can you transfer Silver from your wallet to any other person's wallet?", answer: "Yes, provided the other person has the same DigiBullion Wallet on our platform and the receiver's wallet should have an active DigiBullion Wallet." },
    { question: "Is KYC needed for account creation or purchase of gold/silver?", answer: "No, KYC is neither required at the time of DigiBullion account creation nor at the time of purchase, provided that the transaction amount is less than Rs. 2,00,000" },
    { question: "What is the minimum & maximum amount needed to buy Silver on DigiBullion?", answer: "The minimum amount of purchase is Rs.1/-. There is no limit on the maximum amount as long as KYC requirements are complied with." },
];

// ============================================================================
// ANIMATION COMPONENT
// ============================================================================
function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
    const controls = useAnimation();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });

    useEffect(() => {
        if (inView) controls.start("visible");
    }, [controls, inView]);

    return (
        <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className}>
            {children}
        </motion.div>
    );
}

// ============================================================================
// REVIEWS CAROUSEL COMPONENT
// ============================================================================
function SilverReviewsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = () => {
        setCurrentIndex((prev) => (prev + 1) % silverReviewsData.length);
    };

    const prevReview = () => {
        setCurrentIndex((prev) => (prev - 1 + silverReviewsData.length) % silverReviewsData.length);
    };

    const review = silverReviewsData[currentIndex];

    return (
        <div className="relative">
            <div className="img-item">
                <div className="my-4">
                    <img src={mediaArray.faQuoteLeft} alt="quote" className="img-fluid" style={{ width: "40px" }} />
                </div>
                <p className="text-gray-700 text-base mb-3 leading-relaxed">{review.text}</p>
                <div className="text-right mb-2">
                    <h4 className="font-semibold text-gray-800">- {review.name}</h4>
                </div>
                <div className="flex justify-end gap-1">
                    {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-500" />
                    ))}
                </div>
                <div className="mt-4 text-right">
                    <img
                        src={review.store === "playstore" ? mediaArray.playStoreLogo : mediaArray.iosStoreLogo}
                        alt="Store"
                        className="h-8 inline-block"
                    />
                </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
                {silverReviewsData.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? "w-6" : "bg-gray-300"}`}
                        style={{ backgroundColor: currentIndex === idx ? SECONDARY_COLOR : "#ccc" }}
                    />
                ))}
            </div>
            <button onClick={prevReview} className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100">
                <FaChevronLeft className="text-gray-600 text-sm" />
            </button>
            <button onClick={nextReview} className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100">
                <FaChevronRight className="text-gray-600 text-sm" />
            </button>
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function SilverPage() {
    const [silverAmount, setSilverAmount] = useState("");
    const [silverGrams, setSilverGrams] = useState("");
    const silverPricePerGram = 283.49;
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [isHowItWorksPlaying, setIsHowItWorksPlaying] = useState(true);
    const [isWhatCanYouDoPlaying, setIsWhatCanYouDoPlaying] = useState(true);
    const howItWorksRef = useRef<HTMLVideoElement>(null);
    const whatCanYouDoRef = useRef<HTMLVideoElement>(null);

    const handleSilverAmountChange = (value: string) => {
        setSilverAmount(value);
        const amount = parseFloat(value);
        if (!isNaN(amount)) {
            setSilverGrams((amount / silverPricePerGram).toFixed(2));
        } else {
            setSilverGrams("");
        }
    };

    const handleSilverGramsChange = (value: string) => {
        setSilverGrams(value);
        const grams = parseFloat(value);
        if (!isNaN(grams)) {
            setSilverAmount((grams * silverPricePerGram).toFixed(2));
        } else {
            setSilverAmount("");
        }
    };

    const toggleHowItWorks = () => {
        if (howItWorksRef.current) {
            if (isHowItWorksPlaying) {
                howItWorksRef.current.pause();
            } else {
                howItWorksRef.current.play();
            }
            setIsHowItWorksPlaying(!isHowItWorksPlaying);
        }
    };

    const toggleWhatCanYouDo = () => {
        if (whatCanYouDoRef.current) {
            if (isWhatCanYouDoPlaying) {
                whatCanYouDoRef.current.pause();
            } else {
                whatCanYouDoRef.current.play();
            }
            setIsWhatCanYouDoPlaying(!isWhatCanYouDoPlaying);
        }
    };

    return (
        <div className="min-h-screen bg-white">

            {/* ===== HERO SECTION ===== */}
            <div className="content">
                <div className="inner-content">
                    <div className="container mx-auto px-4 py-8">
                        <div className="flex flex-wrap">

                            {/* Left Column - Buy Silver Form */}
                            <div className="w-full lg:w-8/12 pr-0 lg:pr-6">
                                <div className="bg-white rounded-2xl shadow-xl p-6">
                                    <div className="gold-row flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="icon w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                                                <img src={mediaArray.silverIcon} alt="silver-icon" className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <span className="text-gray-500 text-sm">Live buy silver price</span>
                                                <label className="block text-2xl font-bold text-gray-800">₹{silverPricePerGram.toFixed(2)}<sub className="text-sm font-normal">/gm</sub></label>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="quickbuy-row">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <div className="buy-col worth">
                                                <label className="block text-gray-700 font-medium mb-2">Buy silver worth</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                                                        placeholder="500"
                                                        value={silverAmount}
                                                        onChange={(e) => handleSilverAmountChange(e.target.value)}
                                                    />
                                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                                </div>
                                            </div>
                                            <div className="text-center flex items-center justify-center">
                                                <span className="text-gray-400">OR</span>
                                            </div>
                                            <div className="buy-col weight">
                                                <label className="block text-gray-700 font-medium mb-2">Buy by weight</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                                                        placeholder="10"
                                                        value={silverGrams}
                                                        onChange={(e) => handleSilverGramsChange(e.target.value)}
                                                    />
                                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">gm</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="btnrow text-center">
                                            <button className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: SECONDARY_COLOR }}>
                                                Buy Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Reviews */}
                            <div className="w-full lg:w-4/12 mt-6 lg:mt-0">
                                <div className="faq-section">
                                    <p className="text-lg font-semibold mb-3 text-gray-800">Reviews</p>
                                    <div className="bg-gray-50 rounded-xl p-6">
                                        <SilverReviewsCarousel />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== STATS SECTION ===== */}
            <section className="py-16" style={{ background: `url('${mediaArray.redBg}') no-repeat center/cover` }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <p className="text-5xl font-bold text-yellow-400 mb-2">1,00,000+</p>
                            <p className="text-white text-lg font-medium">Customers across platforms</p>
                        </div>
                        <div>
                            <p className="text-5xl font-bold text-yellow-400 mb-2">215+ KG</p>
                            <p className="text-white text-lg font-medium">Gold Stored</p>
                        </div>
                        <div>
                            <p className="text-5xl font-bold text-yellow-400 mb-2">605+ KG</p>
                            <p className="text-white text-lg font-medium">Silver Stored</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== WHY TRUST US SECTION ===== */}
            <section className="py-16" style={{ background: `url('${mediaArray.whyUsBg}') no-repeat center bottom/cover` }}>
                <div className="container mx-auto px-4">
                    <div className="mb-8">
                        <h2 className="text-4xl font-bold text-[#8B0000] text-center md:text-left">Why trust us?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Secure Wallet</h3>
                                <p className="text-gray-600">Silver purchased by the users is stored in Government trusted vaults of BRINKS.</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">40+ Years of legacy</h3>
                                <p className="text-gray-600">DigiBullion is a brand by Amrapali Gujarat which has 40+ years of legacy in Bulk Gold and Silver. They are amongst top 5 Bullion Dealers in India.</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Cyber Security</h3>
                                <p className="text-gray-600">DigiBullion application has been tested for all parameters of Cyber Security as per Government norms.</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">365 days Support</h3>
                                <p className="text-gray-600">We have a dedicated support team to help you in case you face any issues.</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Accredited and supported by</h3>
                                <p className="text-gray-600">DigiBullion is accredited by NABL and BIS. Supported by GGC and SEQUEL.</p>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <img src={mediaArray.isoLogo} alt="ISO" className="h-16 object-contain mx-auto" />
                                <img src={mediaArray.nablLogo} alt="NABL" className="h-16 object-contain mx-auto" />
                                <img src={mediaArray.bisLogo} alt="BIS" className="h-16 object-contain mx-auto" />
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <img src={mediaArray.sequelLogo} alt="SEQUEL" className="h-16 object-contain mx-auto" />
                                <img src={mediaArray.ibjaLogo} alt="IBJA" className="h-16 object-contain mx-auto" />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <img src={mediaArray.ggcLogo} alt="GGC" className="h-16 object-contain mx-auto" />
                                <img src={mediaArray.amrapaliLogo} alt="Amrapali Gujarat" className="h-16 object-contain mx-auto" />
                                <img src={mediaArray.indiaPostLogo} alt="India Post" className="h-16 object-contain mx-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== AS SEEN ON SECTION ===== */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#8B0000] mb-10">As seen on</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                        <img src={mediaArray.mediaLogo1} alt="Media Logo" className="h-12 object-contain mx-auto" />
                        <img src={mediaArray.mediaLogo2} alt="Media Logo" className="h-12 object-contain mx-auto" />
                        <img src={mediaArray.mediaLogo3} alt="Media Logo" className="h-12 object-contain mx-auto" />
                        <img src={mediaArray.mediaLogo4} alt="Media Logo" className="h-12 object-contain mx-auto" />
                    </div>
                </div>
            </section>

            <hr className="m-0" />

            {/* ===== HOW DIGITAL SILVER INVESTMENT WORK SECTION ===== */}
            <section className="py-16 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#8B0000] mb-10">How Digital Silver Investment Work?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-8">
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/create_account_icon.png" alt="Create Account" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Create Account</h3>
                                    <p className="text-gray-600">Fill in basic details like your name, age, contact details, etc.</p>
                                </div>
                            </div>
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/enter_amount_icon.png" alt="Enter Amount" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Enter Amount/Gram</h3>
                                    <p className="text-gray-600">Enter the amount/ grams of silver you wish to purchase</p>
                                </div>
                            </div>
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/make_payment_icon.png" alt="Make Payment" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Make Payment</h3>
                                    <p className="text-gray-600">Pay the amount with any Debit/Credit card, Bank Transfer or UPI apps</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative rounded-xl overflow-hidden shadow-lg">
                            <video ref={howItWorksRef} autoPlay loop muted playsInline className="w-full h-auto">
                                <source src={mediaArray.howItWorksVideo} type="video/mp4" />
                            </video>
                            <button onClick={toggleHowItWorks} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                                {isHowItWorksPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== WHY BUY DIGITAL SILVER SECTION ===== */}
            <section className="py-16 bg-yellow-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#8B0000] mb-10">Why buy digital silver?</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-md flex items-center justify-center">
                                <img src="/images/buygold/convenience_icon.png" alt="Convenience" className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-semibold text-[#8B0000] mb-2">Convenience</h3>
                            <p className="text-gray-600">Buy silver at your convenience from anywhere with just a few clicks.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-md flex items-center justify-center">
                                <img src="/images/buygold/free_insured.webp" alt="Security" className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-semibold text-[#8B0000] mb-2">Security</h3>
                            <p className="text-gray-600">We serve you with the best & most trusted vault keeper that provides insured vaulting for silver.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-md flex items-center justify-center">
                                <img src="/images/buygold/24K.webp" alt="999 Purity" className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-semibold text-[#8B0000] mb-2">999 Purity</h3>
                            <p className="text-gray-600">Get the 999 pure silver with certifications at the best market price.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-md flex items-center justify-center">
                                <img src="/images/buygold/high_liquidity_icon.png" alt="High Liquidity" className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-semibold text-[#8B0000] mb-2">High Liquidity</h3>
                            <p className="text-gray-600">With DIGIBULLION there is no lock-in so you can buy, store, sell & gift your silver anywhere, digitally.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== WHAT CAN YOU DO WITH DIGITAL SILVER SECTION ===== */}
            <section className="py-16 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#8B0000] mb-10">What can you do with Digital Silver?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="order-2 md:order-1 space-y-8">
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/delivery.png" alt="Physical Delivery" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Physical Delivery</h3>
                                    <p className="text-gray-600">Secure Physical Delivery of Your Metal PAN India</p>
                                </div>
                            </div>
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/sell.png" alt="Sell Instantly" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Sell Instantly</h3>
                                    <p className="text-gray-600">Single click to encash your silver.</p>
                                </div>
                            </div>
                            <div className="form-group flex gap-4">
                                <div className="whatcan flex-shrink-0">
                                    <img src="/images/buygold/gift.png" alt="Gift" className="w-12 h-12" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold text-[#8B0000] mb-2">Gift</h3>
                                    <p className="text-gray-600">Gift silver instantly across India.</p>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 relative rounded-xl overflow-hidden shadow-lg">
                            <video ref={whatCanYouDoRef} autoPlay loop muted playsInline className="w-full h-auto">
                                <source src={mediaArray.whatCanYouDoVideo} type="video/mp4" />
                            </video>
                            <button onClick={toggleWhatCanYouDo} className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70 transition">
                                {isWhatCanYouDoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FAQ SECTION ===== */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-[#8B0000] mb-10">FAQs</h2>
                    <div className="space-y-4">
                        {silverFaqData.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full text-left px-6 py-4 font-semibold text-gray-800 bg-gray-50 hover:bg-gray-100 transition flex justify-between items-center"
                                >
                                    <span className="text-lg">{faq.question}</span>
                                    <span className="text-2xl">{openFaq === index ? "−" : "+"}</span>
                                </button>
                                {openFaq === index && (
                                    <div className="px-6 py-4 text-gray-600 border-t border-gray-200">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== INFO SECTION ===== */}
            <section className="py-16 bg-yellow-50">
                <div className="container mx-auto px-4">
                    <h4 className="text-2xl font-bold text-[#8B0000] mb-4">What is Digital Silver and how is it better from investing in physical silver?</h4>
                    <p className="text-gray-600 mb-3">When you buy silver bar or buy silver coins for savings it comes along with disadvantages of buying physical silver like your investment in silver like storage risks, purity issues, & etc</p>
                    <p className="text-gray-600">Digital Silver is a new way to buy 999.0 pure silver and store it for free in government trusted vaults for precious metals. It eliminates all the disadvantages of investing in silver. Digital Silver investment also comes with many advantages like instant gift PAN India, Trackable Investments & etc.</p>
                </div>
            </section>

        </div>
    );
}