import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, ShoppingCart, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ImageCarousel from "@/components/product/ImageCarousel";
import SpecSelector from "@/components/product/SpecSelector";
import ReviewList from "@/components/product/ReviewList";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, totalItems } = useCart();
  const [specOpen, setSpecOpen] = useState(false);
  const [specMode, setSpecMode] = useState<"cart" | "buy">("cart");

  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😢</div>
          <p className="text-gray-400">商品不存在</p>
          <Button onClick={() => navigate("/")} variant="outline" className="mt-4">
            返回首页
          </Button>
        </div>
      </div>
    );
  }

  const goodRate = Math.round(product.rating * 20);

  const handleSpecConfirm = (selectedSpecs: Record<string, string>) => {
    if (specMode === "cart") {
      addItem(product, 1, selectedSpecs);
    } else {
      // Buy now - could navigate to checkout
      addItem(product, 1, selectedSpecs);
      navigate("/cart");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm px-3 py-2 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-4 text-xs text-gray-500">
          <button>商品</button>
          <button>评价</button>
          <button>详情</button>
          <button>推荐</button>
        </div>
        <button className="p-1">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      {/* Image Carousel */}
      <ImageCarousel images={product.images} />

      <div className="bg-white px-4 py-3">
        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-[#E4393C] text-2xl font-bold">¥{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-gray-400 text-sm line-through">¥{product.originalPrice}</span>
          )}
          {product.coupon && (
            <Badge className="bg-[#FFF5F0] text-[#FF4D00] border-[#FF4D00] text-[10px] hover:bg-[#FFF5F0]">
              <Tag className="w-3 h-3 mr-0.5" />
              {product.coupon}
            </Badge>
          )}
        </div>

        {/* Title */}
        <h1 className="mt-2 text-sm font-medium leading-5 text-gray-800">
          {product.tags?.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-[#FF4D00] text-white text-[10px] mr-1 px-1.5 py-0 hover:bg-[#FF4D00]"
            >
              {tag}
            </Badge>
          ))}
          {product.title}
        </h1>

        {/* Sales */}
        <div className="mt-2 text-xs text-gray-400">
          月销 {product.sales > 10000 ? `${(product.sales / 10000).toFixed(1)}万` : product.sales} | 好评率 {goodRate}%
        </div>
      </div>

      <div className="h-2 bg-[#F5F5F5]" />

      {/* Spec Selection */}
      <button
        onClick={() => {
          setSpecMode("cart");
          setSpecOpen(true);
        }}
        className="bg-white w-full px-4 py-3 flex items-center justify-between"
      >
        <span className="text-sm text-gray-500">规格</span>
        <span className="text-sm text-gray-400">请选择 &gt;</span>
      </button>

      <div className="h-2 bg-[#F5F5F5]" />

      {/* Shop */}
      <div className="bg-white px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF4D00] to-[#FF6B35] flex items-center justify-center text-white text-xs font-bold">
          店
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium">{product.shop}</div>
          <div className="text-[10px] text-gray-400 mt-0.5">全店商品包邮 · 7天退换</div>
        </div>
        <Button variant="outline" size="sm" className="text-xs h-7 rounded-full border-[#FF4D00] text-[#FF4D00]">
          进店
        </Button>
      </div>

      <div className="h-2 bg-[#F5F5F5]" />

      {/* Reviews */}
      <div className="bg-white px-4 py-3">
        <ReviewList reviews={product.reviews} goodRate={goodRate} />
      </div>

      <div className="h-2 bg-[#F5F5F5]" />

      {/* Description */}
      <div className="bg-white px-4 py-3">
        <div className="text-sm font-medium mb-2">商品详情</div>
        <p className="text-xs text-gray-600 leading-5">{product.description}</p>
        <div className="mt-3 space-y-2">
          {product.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`详情图${i + 1}`}
              className="w-full rounded-lg"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 px-4 py-2 flex items-center gap-3 safe-area-bottom">
        <button
          onClick={() => navigate("/cart")}
          className="relative p-2"
        >
          <ShoppingCart className="w-5 h-5 text-gray-500" />
          {totalItems > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-[#E4393C] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </button>
        <Button
          onClick={() => {
            setSpecMode("cart");
            setSpecOpen(true);
          }}
          className="flex-1 h-10 rounded-xl bg-[#FFB800] hover:bg-[#e6a700] text-white font-medium"
        >
          加入购物车
        </Button>
        <Button
          onClick={() => {
            setSpecMode("buy");
            setSpecOpen(true);
          }}
          className="flex-1 h-10 rounded-xl bg-[#FF4D00] hover:bg-[#e64400] text-white font-medium"
        >
          立即购买
        </Button>
      </div>

      {/* Spec Sheet */}
      <SpecSelector
        open={specOpen}
        onOpenChange={setSpecOpen}
        specs={product.specs}
        image={product.image}
        price={product.price}
        onConfirm={handleSpecConfirm}
        mode={specMode}
      />
    </div>
  );
}
