export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: "1", name: "服饰", icon: "Shirt", color: "#FF4D00" },
  { id: "2", name: "数码", icon: "Smartphone", color: "#3B82F6" },
  { id: "3", name: "美食", icon: "Cherry", color: "#EF4444" },
  { id: "4", name: "美妆", icon: "Sparkles", color: "#EC4899" },
  { id: "5", name: "家居", icon: "Lamp", color: "#F59E0B" },
  { id: "6", name: "运动", icon: "Dumbbell", color: "#10B981" },
  { id: "7", name: "母婴", icon: "Baby", color: "#8B5CF6" },
  { id: "8", name: "图书", icon: "BookOpen", color: "#6366F1" },
  { id: "9", name: "生鲜", icon: "Apple", color: "#22C55E" },
  { id: "10", name: "更多", icon: "Grid3x3", color: "#6B7280" },
];

export const categoryNames = categories.map((c) => c.name);
