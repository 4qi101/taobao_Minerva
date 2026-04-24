import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Zap } from "lucide-react";
import { getFlashSaleProducts } from "@/data/products";

function Countdown() {
  const [time, setTime] = useState({ hours: 2, minutes: 30, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          return { hours: 2, minutes: 30, seconds: 0 };
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-1 text-xs">
      <span className="bg-white/20 rounded px-1 py-0.5 font-mono font-bold">{pad(time.hours)}</span>
      <span>:</span>
      <span className="bg-white/20 rounded px-1 py-0.5 font-mono font-bold">{pad(time.minutes)}</span>
      <span>:</span>
      <span className="bg-white/20 rounded px-1 py-0.5 font-mono font-bold">{pad(time.seconds)}</span>
    </div>
  );
}

export default function FlashSale() {
  const navigate = useNavigate();
  const flashProducts = getFlashSaleProducts().slice(0, 6);

  return (
    <div className="bg-gradient-to-r from-[#FF4D00] to-[#FF6B35] rounded-xl p-3">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-white">
          <Zap className="w-5 h-5 fill-white" />
          <span className="font-bold text-base">限时秒杀</span>
          <Countdown />
        </div>
        <button
          onClick={() => navigate("/search?category=全部")}
          className="text-white/80 text-xs flex items-center gap-0.5"
        >
          更多 <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-1">
        {flashProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="shrink-0 w-[90px] bg-white rounded-lg overflow-hidden"
          >
            <div className="w-[90px] h-[90px] bg-gray-50">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-1.5">
              <div className="text-[#E4393C] text-sm font-bold">¥{product.price}</div>
              {product.originalPrice > product.price && (
                <div className="text-gray-400 text-[10px] line-through">¥{product.originalPrice}</div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
