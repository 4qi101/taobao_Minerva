import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import ProductCard from "@/components/product/ProductCard";
import { products, searchProducts, getProductsByCategory } from "@/data/products";
import { categories } from "@/data/categories";

type SortType = "综合" | "销量" | "价格";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const [sortType, setSortType] = useState<SortType>("综合");
  const [activeCategory, setActiveCategory] = useState(category);

  const filteredProducts = useMemo(() => {
    let result: typeof products;
    if (activeCategory && activeCategory !== "更多") {
      result = getProductsByCategory(activeCategory);
    } else if (query) {
      result = searchProducts(query);
    } else {
      result = products;
    }

    switch (sortType) {
      case "销量":
        return [...result].sort((a, b) => b.sales - a.sales);
      case "价格":
        return [...result].sort((a, b) => a.price - b.price);
      default:
        return result;
    }
  }, [query, activeCategory, sortType]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16">
      <Header searchQuery={query} />
      <div className="max-w-lg mx-auto">
        {/* Category Tags */}
        <div className="bg-white px-3 py-2 flex gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveCategory("")}
            className={`shrink-0 px-3 py-1 rounded-full text-xs ${
              !activeCategory ? "bg-[#FF4D00] text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            全部
          </button>
          {categories.filter((c) => c.name !== "更多").map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs ${
                activeCategory === cat.name ? "bg-[#FF4D00] text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort Bar */}
        <div className="bg-white mt-0.5 px-3 py-2.5 flex items-center gap-4 border-b border-gray-50">
          {(["综合", "销量", "价格"] as SortType[]).map((type) => (
            <button
              key={type}
              onClick={() => setSortType(type)}
              className={`flex items-center gap-0.5 text-xs ${
                sortType === type ? "text-[#FF4D00] font-medium" : "text-gray-500"
              }`}
            >
              {type}
              {type === "价格" && <ArrowUpDown className="w-3 h-3" />}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-1 text-xs text-gray-500">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            筛选
          </button>
        </div>

        {/* Results */}
        <div className="px-3 pt-2.5">
          <div className="text-xs text-gray-400 mb-2">
            {filteredProducts.length}件商品
          </div>
          <div className="grid grid-cols-2 gap-2.5 pb-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">🔍</div>
              <div>没有找到相关商品</div>
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
