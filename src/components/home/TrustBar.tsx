import { Truck, RotateCcw, TrendingUp, Gift } from "lucide-react";
import Link from "next/link";

const TrustBar = () => {
  const items = [
    { icon: <Truck className="w-8 h-8" />, title: "Delivery", href: "/delivery" },
    { icon: <RotateCcw className="w-8 h-8" />, title: "Sell", href: "/sell" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "SIP", href: "/sip" },
    { icon: <Gift className="w-8 h-8" />, title: "Gift", href: "/gift" },
  ];

  return (
    <section className="bg-peach py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <Link 
              key={index} 
              href={item.href}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-maroon shadow-lg group-hover:bg-gold group-hover:text-white transition-all transform group-hover:-translate-y-2">
                {item.icon}
              </div>
              <span className="text-maroon font-bold text-lg">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
