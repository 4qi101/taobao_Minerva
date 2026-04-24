import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function ProductGrid() {
  const displayProducts = products.slice(0, 20);

  return (
    <div>
      <div className="flex items-center justify-center gap-2 py-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <span className="text-sm font-medium text-gray-600">猜你喜欢</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
