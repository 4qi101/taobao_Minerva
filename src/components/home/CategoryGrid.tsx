import { useNavigate } from "react-router-dom";
import { categories } from "@/data/categories";
import {
  Shirt,
  Smartphone,
  Cherry,
  Sparkles,
  Lamp,
  Dumbbell,
  Baby,
  BookOpen,
  Apple,
  Grid3x3,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Shirt,
  Smartphone,
  Cherry,
  Sparkles,
  Lamp,
  Dumbbell,
  Baby,
  BookOpen,
  Apple,
  Grid3x3,
};

export default function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-5 gap-y-4 py-4">
      {categories.map((cat) => {
        const Icon = iconMap[cat.icon] || Grid3x3;
        return (
          <button
            key={cat.id}
            onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)}
            className="flex flex-col items-center gap-1.5"
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${cat.color}15` }}
            >
              <Icon className="w-5 h-5" style={{ color: cat.color }} />
            </div>
            <span className="text-[11px] text-gray-600">{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
