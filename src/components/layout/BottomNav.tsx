import { Home, Search, ShoppingCart, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";

const navItems = [
  { path: "/", label: "首页", icon: Home },
  { path: "/search", label: "搜索", icon: Search },
  { path: "/cart", label: "购物车", icon: ShoppingCart },
  { path: "/profile", label: "我的", icon: User },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around h-14">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative"
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 ${active ? "text-[#FF4D00]" : "text-gray-400"}`}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                {item.path === "/cart" && totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-[#E4393C] text-white text-[10px] rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </div>
              <span className={`text-[10px] ${active ? "text-[#FF4D00] font-medium" : "text-gray-400"}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
