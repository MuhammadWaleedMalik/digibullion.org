"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D4AF37";
const SECONDARY_COLOR = "#8B0000";
const BG_GRAY = "#F8F9FA";

// ============================================================================
// PRODUCTS DATA - All products from the original page
// ============================================================================
interface Product {
  id: number;
  name: string;
  weight: string;
  imageUrl: string;
  price?: number;
  inStock: boolean;
  category: "all" | "gold" | "silver";
  type: "coin" | "bar";
}

const productsData: Product[] = [
  // Gold Bars
  { id: 8, name: "DG 1 Gram Gold Mint Bar 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/J6LBlJaQL5uSjX52nzmRez7geQ6oiwKPhyYx4L80.png", inStock: false, category: "gold", type: "bar" },
  { id: 11, name: "DG 2 Gram Gold Mint Bar 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/PyDpLibMAyVgxH8qp7JqNOx4snbj4gjE7TEALE9o.png", inStock: true, category: "gold", type: "bar" },
  { id: 12, name: "DG 2.5 Gram Gold Mint Bar 24k (99.9%)", weight: "2.5g", imageUrl: "https://digigold.com/media/original/public/product/M7ZU32sUuVYDSLysue6EirgxBvtLiCmcHvHDDEkd.png", inStock: true, category: "gold", type: "bar" },
  { id: 13, name: "DG 5 Gram Gold Mint Bar 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/Nfqmfim99SPRoqOddElEaA4XColeq0uf78m8lzyl.png", inStock: true, category: "gold", type: "bar" },
  { id: 14, name: "DG 10 Gram Gold Mint Bar 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/dm4viY8gXj8vdOIawYxEGlSmCX19bcDK5HXOHrmG.png", inStock: true, category: "gold", type: "bar" },
  { id: 15, name: "DG 20 Gram Gold Mint Bar 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/TavdaEZVjYi0dlbZ9iA32R6LWehKQyZKsDfylc1X.png", inStock: true, category: "gold", type: "bar" },
  { id: 16, name: "DG 25 Gram Gold Mint Bar 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/e6gVqnpNbB9RPSHxohqUEdgvAe3JBxIwHNalFaIL.png", inStock: false, category: "gold", type: "bar" },
  { id: 17, name: "DG 50 Gram Gold Mint Bar 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/OVCzAoQC5QbIOnpg438x7qSpybxQGQrRoEOLGH1v.png", inStock: false, category: "gold", type: "bar" },
  { id: 18, name: "DG 100 Gram Gold Casted Bar 24k (99.9%)", weight: "100g", imageUrl: "https://digigold.com/media/original/public/product/pfj5dFD3RJc7iyva1NXLwF42H1kGQFQnPiual4GE.png", inStock: false, category: "gold", type: "bar" },
  
  // Silver Bars
  { id: 19, name: "DG 1 Gram Silver Mint Bar 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/vQuuik3SJ0lTWOTfCt6W2U0YPYWbfYqgHAFkYNVj.png", inStock: false, category: "silver", type: "bar" },
  { id: 20, name: "DG 2 Gram Silver Mint Bar 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/jV3GlJEIWHm4rXVxQJYj9xuyClAaUP2h17A46B5z.png", inStock: false, category: "silver", type: "bar" },
  { id: 21, name: "DG 5 Gram Silver Mint Bar 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/xd2GYoFsP2hItecKrLqsEnqvYDBprAtyJQy0Q7vy.png", inStock: false, category: "silver", type: "bar" },
  { id: 22, name: "DG 10 Gram Silver Mint Bar 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/1mSGRxRb3deEyEoOIm53v3BjZNeh43GQqjp5asnB.png", inStock: true, category: "silver", type: "bar" },
  { id: 23, name: "DG 20 Gram Silver Mint Bar 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/GYcbindKohpWowBDqr9L8SruU5kISeIFfsLF5LgN.png", inStock: true, category: "silver", type: "bar" },
  { id: 24, name: "DG 25 Gram Silver Mint Bar 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/pRosSgSdSDnolhvKdeLpg3fvpek8TlBv6sFxiVd6.png", inStock: true, category: "silver", type: "bar" },
  { id: 25, name: "DG 50 Gram Silver Mint Bar 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/PPqWASl985y4Yjw3bHjzKVYF5bM7dbaEdaQRBeos.png", inStock: true, category: "silver", type: "bar" },
  { id: 26, name: "DG 100 Gram Silver Casted Bar 24k (99.9%)", weight: "100g", imageUrl: "https://digigold.com/media/original/public/product/2OfCoNsQd4JRQpUMkTkxew8nT0d7n8P0Iv2NcmQC.png", inStock: true, category: "silver", type: "bar" },
  { id: 27, name: "DG 250 Gram Silver Casted Bar 24k (99.9%)", weight: "250g", imageUrl: "https://digigold.com/media/original/public/product/62xVp78RtdTmxesf4ENxw43M4Jp28DgJsYwT8vzj.png", inStock: true, category: "silver", type: "bar" },
  { id: 28, name: "DG 500 Gram Silver Casted Bar 24k (99.9%)", weight: "500g", imageUrl: "https://digigold.com/media/original/public/product/2VjQd9HEn81VwlbVrNJ5ltquXjpTMWGiGxXnmoXi.png", inStock: true, category: "silver", type: "bar" },
  { id: 29, name: "DG 1000 Gram Silver Casted Bar 24k (99.9%)", weight: "1000g", imageUrl: "https://digigold.com/media/original/public/product/XS1mjNf6XaLVflXKlr0Ju8HsNctLLKrd8NiQnNw5.png", inStock: true, category: "silver", type: "bar" },
  
  // Gold Coins
  { id: 30, name: "DG 1 Gram Gold Coin 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/MOUOMiYlIZS5n4D0rCtqCLF4syfBiP9Tl2QUKOgy.png", inStock: true, category: "gold", type: "coin" },
  { id: 31, name: "DG 2 Gram Gold Coin 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/V9dZUzCdqOaWstRcuqAsk7EsdDqHuRg6ITlFPU9v.png", inStock: true, category: "gold", type: "coin" },
  { id: 32, name: "DG 2.5 Gram Gold Coin 24k (99.9%)", weight: "2.5g", imageUrl: "https://digigold.com/media/original/public/product/7t6SZ20lCYoCFOg0yN866CfNiGQ9SRqQU64uLRNu.png", inStock: true, category: "gold", type: "coin" },
  { id: 33, name: "DG 5 Gram Gold Coin 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/WGicY4VgMtSZhMKaarR3ViZlG9kgWJCwJ5VFS0zR.png", inStock: true, category: "gold", type: "coin" },
  { id: 34, name: "DG 10 Gram Gold Coin 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/woKtKfCNGyksQA7dx8qQhl1QeO5HFNsWJPobPxNK.png", inStock: false, category: "gold", type: "coin" },
  { id: 35, name: "DG 20 Gram Gold Coin 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/B1db5IweroccHyMPrqGIHYWSFpjDPfRgcibGwTcr.png", inStock: true, category: "gold", type: "coin" },
  { id: 36, name: "DG 25 Gram Gold Coin 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/QORu2D30alxXR7H4QHx5WEu6ENOAAOtczj5tgOQy.png", inStock: true, category: "gold", type: "coin" },
  { id: 37, name: "DG 50 Gram Gold Coin 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/4MIpjfNc78So9FTel5FACMTsogCgcIj9eGF4463c.png", inStock: true, category: "gold", type: "coin" },
  { id: 38, name: "DG 100 Gram Gold Coin 24k (99.9%)", weight: "100g", imageUrl: "https://digigold.com/media/original/public/product/VbOS99xcz8TPOEkGXGI1qrl9szihxVEWbthHsVWf.png", inStock: false, category: "gold", type: "coin" },
  
  // Silver Coins
  { id: 39, name: "DG 1 Gram Silver Coin 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/r13ZLPnSld5H2TzR2LLqFPn9SfRBezcVD1bYHwce.png", inStock: false, category: "silver", type: "coin" },
  { id: 40, name: "DG 2 Gram Silver Coin 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/zwMpyi35iSq9OthWLkaJ2B4cI3JG5QOdpCWLvOHz.png", inStock: false, category: "silver", type: "coin" },
  { id: 41, name: "DG 5 Gram Silver Coin 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/XWmsIPjafaCFviih6q5Rkatz6Jl8RQGgwL2WL0i5.png", inStock: true, category: "silver", type: "coin" },
  { id: 42, name: "DG 10 Gram Silver Coin 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/jfHZhuRUZihIPkCHGV4lzPLj50se9y6XUSOYTvhr.png", inStock: true, category: "silver", type: "coin" },
  { id: 43, name: "DG 20 Gram Silver Coin 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/YHHwa6OiF37mzXZEXxXquVgeECtk68JjThFummRo.png", inStock: true, category: "silver", type: "coin" },
  { id: 44, name: "DG 25 Gram Silver Coin 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/3AoYItoJHw0wlYT3KNGrLWEjbuJwdnrFiv0Rldxm.png", inStock: true, category: "silver", type: "coin" },
  { id: 45, name: "DG 50 Gram Silver Coin 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/koeKY8dzM58E9CA4JZ8ZLbFW3N290P6XOYOiHdMP.png", inStock: true, category: "silver", type: "coin" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function CoinsBarsPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "gold" | "silver">("all");

  const filteredProducts = productsData.filter(product => {
    if (activeCategory === "all") return true;
    return product.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#8B0000] to-[#D4AF37] py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Gold & Silver Coins & Bars</h1>
          <p className="text-white/80 text-center mt-2">Buy 24k pure gold and 999 pure silver coins and bars at the best prices</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button onClick={() => setActiveCategory("all")} className={`px-6 py-2 rounded-full font-semibold transition ${activeCategory === "all" ? "bg-[#8B0000] text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>All</button>
          <button onClick={() => setActiveCategory("gold")} className={`px-6 py-2 rounded-full font-semibold transition ${activeCategory === "gold" ? "bg-[#D4AF37] text-gray-800" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>Gold Delivery</button>
          <button onClick={() => setActiveCategory("silver")} className={`px-6 py-2 rounded-full font-semibold transition ${activeCategory === "silver" ? "bg-gray-400 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>Silver Delivery</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="p-6 text-center">
                <div className="h-40 flex items-center justify-center mb-4">
                  <img src={product.imageUrl} alt={product.name} className="max-h-36 w-auto object-contain" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3">Weight: {product.weight}</p>
                {!product.inStock ? (
                  <p className="text-red-500 font-semibold mb-3">OUT OF STOCK</p>
                ) : null}
                <Link href={`/product/${product.id}`} className="inline-block w-full py-2 bg-[#8B0000] text-white rounded-lg font-semibold hover:opacity-90 transition text-center">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}