import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

export default function CartSummary() {
  const { items, toggleAll, totalChecked, totalPrice } = useCart();
  const allChecked = items.length > 0 && items.every((i) => i.checked);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 px-4 py-2.5 flex items-center gap-3 safe-area-bottom">
      <label className="flex items-center gap-2 cursor-pointer">
        <Checkbox
          checked={allChecked}
          onCheckedChange={(checked) => toggleAll(!!checked)}
          className="data-[state=checked]:bg-[#FF4D00] data-[state=checked]:border-[#FF4D00]"
        />
        <span className="text-xs text-gray-600">全选</span>
      </label>
      <div className="flex-1 text-right">
        <span className="text-xs text-gray-500">合计: </span>
        <span className="text-[#E4393C] text-lg font-bold">¥{totalPrice.toFixed(2)}</span>
      </div>
      <Button
        disabled={totalChecked === 0}
        className="h-9 px-6 rounded-xl bg-[#FF4D00] hover:bg-[#e64400] text-white text-sm font-medium disabled:bg-gray-200 disabled:text-gray-400"
      >
        结算({totalChecked})
      </Button>
    </div>
  );
}
