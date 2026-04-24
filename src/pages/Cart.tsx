import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import CartItemComponent from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { items } = useCart();

  // Group by shop
  const shopGroups = items.reduce(
    (groups, item) => {
      const shop = item.product.shop;
      if (!groups[shop]) groups[shop] = [];
      groups[shop].push(item);
      return groups;
    },
    {} as Record<string, typeof items>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-28">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-[#FF4D00] px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-white p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-white font-medium text-base">购物车</h1>
        <span className="text-white text-xs">{items.length > 0 ? `共${items.length}件` : ""}</span>
      </div>

      <div className="max-w-lg mx-auto">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-400 text-sm">购物车空空如也</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 text-[#FF4D00] text-sm font-medium"
            >
              去逛逛 &gt;
            </button>
          </div>
        ) : (
          <div className="px-3 pt-3 space-y-3">
            {Object.entries(shopGroups).map(([shop, shopItems]) => (
              <div key={shop}>
                <div className="flex items-center gap-2 mb-2 px-1">
                  <div className="w-4 h-4 rounded bg-gradient-to-br from-[#FF4D00] to-[#FF6B35] flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">店</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">{shop}</span>
                </div>
                <div className="space-y-2">
                  {shopItems.map((item) => (
                    <CartItemComponent key={`${item.product.id}-${JSON.stringify(item.selectedSpecs)}`} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CartSummary />
      <BottomNav />
    </div>
  );
}
