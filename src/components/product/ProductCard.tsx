import { useNavigate } from "react-router-dom";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left w-full"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-2.5">
        <h3 className="text-xs text-gray-800 line-clamp-2 leading-4 min-h-[2rem]">
          {product.tags?.[0] && (
            <span className="inline-block bg-[#FFF5F0] text-[#FF4D00] text-[10px] px-1 py-0.5 rounded mr-1 align-middle">
              {product.tags[0]}
            </span>
          )}
          {product.title}
        </h3>
        <div className="mt-1.5 flex items-baseline gap-1">
          <span className="text-[#E4393C] text-sm font-bold">¥{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-gray-400 text-[10px] line-through">
              ¥{product.originalPrice}
            </span>
          )}
        </div>
        <div className="mt-1 text-[10px] text-gray-400">
          {product.sales > 10000
            ? `${(product.sales / 10000).toFixed(1)}万+人付款`
            : `${product.sales}人付款`}
        </div>
      </div>
    </button>
  );
}
