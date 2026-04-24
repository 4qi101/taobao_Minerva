import { useState, useEffect } from "react";

const banners = [
  { id: 1, gradient: "from-[#FF4D00] to-[#FF6B35]", title: "年货节", subtitle: "满200减30" },
  { id: 2, gradient: "from-[#E4393C] to-[#FF6B81]", title: "新年焕新", subtitle: "数码低至5折" },
  { id: 3, gradient: "from-[#FF6B35] to-[#FFB800]", title: "美妆盛典", subtitle: "大牌3折起" },
  { id: 4, gradient: "from-[#8B5CF6] to-[#EC4899]", title: "限时特卖", subtitle: "爆款直降" },
];

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-xl mx-auto">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`w-full shrink-0 bg-gradient-to-r ${banner.gradient} h-36 flex items-center justify-center text-white`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold">{banner.title}</div>
              <div className="text-sm mt-1 opacity-90">{banner.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              i === current ? "bg-white w-4" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
