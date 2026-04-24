import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import type { SpecGroup } from "@/data/products";

interface SpecSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  specs: SpecGroup[];
  image: string;
  price: number;
  onConfirm: (selectedSpecs: Record<string, string>) => void;
  mode: "cart" | "buy";
}

export default function SpecSelector({
  open,
  onOpenChange,
  specs,
  image,
  price,
  onConfirm,
  mode,
}: SpecSelectorProps) {
  const [selected, setSelected] = useState<Record<string, string>>({});

  const handleSelect = (groupName: string, option: string) => {
    setSelected((prev) => ({ ...prev, [groupName]: option }));
  };

  const allSelected = specs.every((s) => selected[s.name]);

  const handleConfirm = () => {
    if (!allSelected) return;
    onConfirm(selected);
    onOpenChange(false);
    setSelected({});
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-2xl max-h-[80vh]">
        <SheetHeader className="mb-4">
          <div className="flex gap-3 items-start">
            <img
              src={image}
              alt="商品"
              className="w-20 h-20 rounded-lg object-cover border border-gray-100"
            />
            <div>
              <div className="text-[#E4393C] text-xl font-bold">¥{price}</div>
              <div className="text-xs text-gray-400 mt-1">
                {allSelected
                  ? Object.entries(selected)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(" / ")
                  : "请选择规格"}
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-5 overflow-y-auto max-h-[50vh] pb-4">
          {specs.map((group) => (
            <div key={group.name}>
              <div className="text-sm font-medium text-gray-700 mb-2">{group.name}</div>
              <div className="flex flex-wrap gap-2">
                {group.options.map((option) => {
                  const isSelected = selected[group.name] === option;
                  return (
                    <button
                      key={option}
                      onClick={() => handleSelect(group.name, option)}
                      className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                        isSelected
                          ? "border-[#FF4D00] bg-[#FFF5F0] text-[#FF4D00]"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 inline mr-1" />}
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <Button
          onClick={handleConfirm}
          disabled={!allSelected}
          className={`w-full mt-4 h-11 rounded-xl text-sm font-medium ${
            mode === "buy"
              ? "bg-[#E4393C] hover:bg-[#d32f2f]"
              : "bg-[#FF4D00] hover:bg-[#e64400]"
          }`}
        >
          {mode === "buy" ? "立即购买" : "加入购物车"}
        </Button>
      </SheetContent>
    </Sheet>
  );
}
