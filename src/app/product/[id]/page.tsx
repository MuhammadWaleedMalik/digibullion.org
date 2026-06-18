"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { FaShieldAlt, FaTruck, FaUndo, FaStar } from "react-icons/fa";

// ============================================================================
// PRODUCTS DATA (Simplified for matching)
// ============================================================================
const productsData = [
  { id: 8, name: "DG 1 Gram Gold Mint Bar 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/J6LBlJaQL5uSjX52nzmRez7geQ6oiwKPhyYx4L80.png", inStock: false, category: "gold", type: "bar" },
  { id: 11, name: "DG 2 Gram Gold Mint Bar 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/PyDpLibMAyVgxH8qp7JqNOx4snbj4gjE7TEALE9o.png", inStock: true, category: "gold", type: "bar" },
  { id: 12, name: "DG 2.5 Gram Gold Mint Bar 24k (99.9%)", weight: "2.5g", imageUrl: "https://digigold.com/media/original/public/product/M7ZU32sUuVYDSLysue6EirgxBvtLiCmcHvHDDEkd.png", inStock: true, category: "gold", type: "bar" },
  { id: 13, name: "DG 5 Gram Gold Mint Bar 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/Nfqmfim99SPRoqOddElEaA4XColeq0uf78m8lzyl.png", inStock: true, category: "gold", type: "bar" },
  { id: 14, name: "DG 10 Gram Gold Mint Bar 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/dm4viY8gXj8vdOIawYxEGlSmCX19bcDK5HXOHrmG.png", inStock: true, category: "gold", type: "bar" },
  { id: 15, name: "DG 20 Gram Gold Mint Bar 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/TavdaEZVjYi0dlbZ9iA32R6LWehKQyZKsDfylc1X.png", inStock: true, category: "gold", type: "bar" },
  { id: 16, name: "DG 25 Gram Gold Mint Bar 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/e6gVqnpNbB9RPSHxohqUEdgvAe3JBxIwHNalFaIL.png", inStock: false, category: "gold", type: "bar" },
  { id: 17, name: "DG 50 Gram Gold Mint Bar 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/OVCzAoQC5QbIOnpg438x7qSpybxQGQrRoEOLGH1v.png", inStock: false, category: "gold", type: "bar" },
  { id: 18, name: "DG 100 Gram Gold Casted Bar 24k (99.9%)", weight: "100g", imageUrl: "https://digigold.com/media/original/public/product/pfj5dFD3RJc7iyva1NXLwF42H1kGQFQnPiual4GE.png", inStock: false, category: "gold", type: "bar" },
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
  { id: 30, name: "DG 1 Gram Gold Coin 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/MOUOMiYlIZS5n4D0rCtqCLF4syfBiP9Tl2QUKOgy.png", inStock: true, category: "gold", type: "coin" },
  { id: 31, name: "DG 2 Gram Gold Coin 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/V9dZUzCdqOaWstRcuqAsk7EsdDqHuRg6ITlFPU9v.png", inStock: true, category: "gold", type: "coin" },
  { id: 32, name: "DG 2.5 Gram Gold Coin 24k (99.9%)", weight: "2.5g", imageUrl: "https://digigold.com/media/original/public/product/7t6SZ20lCYoCFOg0yN866CfNiGQ9SRqQU64uLRNu.png", inStock: true, category: "gold", type: "coin" },
  { id: 33, name: "DG 5 Gram Gold Coin 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/WGicY4VgMtSZhMKaarR3ViZlG9kgWJCwJ5VFS0zR.png", inStock: true, category: "gold", type: "coin" },
  { id: 34, name: "DG 10 Gram Gold Coin 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/woKtKfCNGyksQA7dx8qQhl1QeO5HFNsWJPobPxNK.png", inStock: false, category: "gold", type: "coin" },
  { id: 35, name: "DG 20 Gram Gold Coin 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/B1db5IweroccHyMPrqGIHYWSFpjDPfRgcibGwTcr.png", inStock: true, category: "gold", type: "coin" },
  { id: 36, name: "DG 25 Gram Gold Coin 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/QORu2D30alxXR7H4QHx5WEu6ENOAAOtczj5tgOQy.png", inStock: true, category: "gold", type: "coin" },
  { id: 37, name: "DG 50 Gram Gold Coin 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/4MIpjfNc78So9FTel5FACMTsogCgcIj9eGF4463c.png", inStock: true, category: "gold", type: "coin" },
  { id: 38, name: "DG 100 Gram Gold Coin 24k (99.9%)", weight: "100g", imageUrl: "https://digigold.com/media/original/public/product/VbOS99xcz8TPOEkGXGI1qrl9szihxVEWbthHsVWf.png", inStock: false, category: "gold", type: "coin" },
  { id: 39, name: "DG 1 Gram Silver Coin 24k (99.9%)", weight: "1g", imageUrl: "https://digigold.com/media/original/public/product/r13ZLPnSld5H2TzR2LLqFPn9SfRBezcVD1bYHwce.png", inStock: false, category: "silver", type: "coin" },
  { id: 40, name: "DG 2 Gram Silver Coin 24k (99.9%)", weight: "2g", imageUrl: "https://digigold.com/media/original/public/product/zwMpyi35iSq9OthWLkaJ2B4cI3JG5QOdpCWLvOHz.png", inStock: false, category: "silver", type: "coin" },
  { id: 41, name: "DG 5 Gram Silver Coin 24k (99.9%)", weight: "5g", imageUrl: "https://digigold.com/media/original/public/product/XWmsIPjafaCFviih6q5Rkatz6Jl8RQGgwL2WL0i5.png", inStock: true, category: "silver", type: "coin" },
  { id: 42, name: "DG 10 Gram Silver Coin 24k (99.9%)", weight: "10g", imageUrl: "https://digigold.com/media/original/public/product/jfHZhuRUZihIPkCHGV4lzPLj50se9y6XUSOYTvhr.png", inStock: true, category: "silver", type: "coin" },
  { id: 43, name: "DG 20 Gram Silver Coin 24k (99.9%)", weight: "20g", imageUrl: "https://digigold.com/media/original/public/product/YHHwa6OiF37mzXZEXxXquVgeECtk68JjThFummRo.png", inStock: true, category: "silver", type: "coin" },
  { id: 44, name: "DG 25 Gram Silver Coin 24k (99.9%)", weight: "25g", imageUrl: "https://digigold.com/media/original/public/product/3AoYItoJHw0wlYT3KNGrLWEjbuJwdnrFiv0Rldxm.png", inStock: true, category: "silver", type: "coin" },
  { id: 45, name: "DG 50 Gram Silver Coin 24k (99.9%)", weight: "50g", imageUrl: "https://digigold.com/media/original/public/product/koeKY8dzM58E9CA4JZ8ZLbFW3N290P6XOYOiHdMP.png", inStock: true, category: "silver", type: "coin" },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === Number(id)) || productsData[0];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Product Image */}
          <div className="lg:w-1/2 flex items-center justify-center bg-gray-50 rounded-[50px] p-12">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="max-h-[500px] w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
            />
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="inline-block bg-gold/10 text-[#D4AF37] px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4">
              {product.category} {product.type}
            </div>
            <h1 className="text-4xl font-black text-[#8B0000] mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-8">
               <div className="flex text-yellow-400">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
               </div>
               <span className="text-gray-400 text-sm font-bold">(120+ Reviews)</span>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl mb-8">
               <p className="text-gray-500 uppercase text-xs font-black tracking-widest mb-2">Weight</p>
               <p className="text-3xl font-black text-gray-800">{product.weight}</p>
            </div>

            <div className="space-y-6 mb-10">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                     <FaShieldAlt />
                  </div>
                  <p className="font-bold text-gray-700">99.9% Purity Certified by NABL & BIS</p>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                     <FaTruck />
                  </div>
                  <p className="font-bold text-gray-700">Free Fully Insured Delivery Pan-India</p>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                     <FaUndo />
                  </div>
                  <p className="font-bold text-gray-700">100% Buy-back Guarantee at Live Rates</p>
               </div>
            </div>

            {product.inStock ? (
               <button className="bg-[#8B0000] text-white py-5 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-xl shadow-red-900/20">
                  BUY NOW
               </button>
            ) : (
               <div className="bg-red-50 text-red-500 py-5 rounded-2xl font-black text-xl text-center border-2 border-red-100">
                  OUT OF STOCK
               </div>
            )}
            
            <p className="text-center text-gray-400 text-xs mt-6">
              *Price is calculated based on live market rates and will be updated at checkout.
            </p>
          </div>
        </div>

        {/* Technical Specs */}
        <div className="mt-24 pt-24 border-t border-gray-100">
           <h2 className="text-3xl font-black text-[#8B0000] mb-12">Product Specifications</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: "Material", val: product.category === "gold" ? "24k Gold" : "999 Silver" },
                { label: "Purity", val: "99.9%" },
                { label: "Weight", val: product.weight },
                { label: "Shape", val: product.type.charAt(0).toUpperCase() + product.type.slice(1) },
                { label: "Packaging", val: "Tamper-proof Certified Assay Card" },
                { label: "Certification", val: "NABL & BIS Accredited" },
                { label: "Thickness", val: "Varies by weight" },
                { label: "Manufacturer", val: "Amrapali Gujarat" }
              ].map((spec, i) => (
                <div key={i} className="flex justify-between p-4 border-b border-gray-100">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{spec.label}</span>
                  <span className="font-bold text-gray-800">{spec.val}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
