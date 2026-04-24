import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import BannerCarousel from "@/components/home/BannerCarousel";
import CategoryGrid from "@/components/home/CategoryGrid";
import FlashSale from "@/components/home/FlashSale";
import ProductGrid from "@/components/home/ProductGrid";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16">
      <Header />
      <div className="max-w-lg mx-auto px-3 space-y-3 pt-3">
        <BannerCarousel />
        <div className="bg-white rounded-xl px-3">
          <CategoryGrid />
        </div>
        <FlashSale />
        <ProductGrid />
      </div>
      <BottomNav />
    </div>
  );
}
