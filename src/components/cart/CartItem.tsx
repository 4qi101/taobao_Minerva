import { Minus, Plus, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import type { CartItem as CartItemType } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { toggleCheck, updateQuantity, removeItem } = useCart();
  const specKey = item.selectedSpecs;

  return (
    <div className="flex gap-3 bg-white rounded-xl p-3">
      <div className="flex items-center">
        <Checkbox
          checked={item.checked}
          onCheckedChange={() => toggleCheck(item.product.id, specKey)}
          className="data-[state=checked]:bg-[#FF4D00] data-[state=checked]:border-[#FF4D00]"
        />
      </div>
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
        <img
          src={item.product.image}
          alt={item.product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <h3 className="text-xs text-gray-800 line-clamp-2 leading-4">{item.product.title}</h3>
        <div className="text-[10px] text-gray-400 mt-1">
          {Object.entries(item.selectedSpecs).map(([, v]) => v).join(" / ")}
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[#E4393C] text-sm font-bold">¥{item.product.price}</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => updateQuantity(item.product.id, specKey, item.quantity - 1)}
              className="w-6 h-6 rounded-md border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-300"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs w-6 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.product.id, specKey, item.quantity + 1)}
              className="w-6 h-6 rounded-md border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-300"
            >
              <Plus className="w-3 h-3" />
            </button>
            <button
              onClick={() => removeItem(item.product.id, specKey)}
              className="ml-1 text-gray-300 hover:text-[#E4393C]"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
