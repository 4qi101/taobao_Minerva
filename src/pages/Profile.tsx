import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Wallet,
  Package,
  Truck,
  Star,
  Heart,
  Clock,
  MapPin,
  Settings,
  Headphones,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { orders, orderStatuses } from "@/data/orders";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  待付款: Wallet,
  待发货: Package,
  待收货: Truck,
  待评价: Star,
};

export default function Profile() {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  const orderCounts = orderStatuses.reduce(
    (acc, status) => {
      acc[status] = orders.filter((o) => o.status === status).length;
      return acc;
    },
    {} as Record<string, number>
  );

  const menuItems = [
    { icon: Heart, label: "收藏夹", color: "#E4393C" },
    { icon: Clock, label: "浏览足迹", color: "#FF6B35" },
    { icon: MapPin, label: "地址管理", color: "#3B82F6" },
    { icon: ShieldCheck, label: "账号安全", color: "#10B981" },
    { icon: Headphones, label: "客服中心", color: "#8B5CF6" },
    { icon: Settings, label: "设置", color: "#6B7280" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16">
      <Header />

      {/* User Card */}
      <div className="bg-gradient-to-r from-[#FF4D00] to-[#FF6B35] px-4 pt-6 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-16 h-16 border-2 border-white/30">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-white text-[#FF4D00]">{user?.username?.[0] ?? "用"}</AvatarFallback>
            </Avatar>
            <div className="text-white">
              <div className="font-bold text-lg">{user?.username}</div>
              <div className="flex items-center gap-1 mt-1">
                <span className="bg-[#FFB800] text-[10px] text-white px-1.5 py-0.5 rounded-full font-medium">
                  VIP{user?.vipLevel}
                </span>
                <span className="text-white/80 text-xs">会员积分 {user?.points?.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="flex items-center gap-1 text-white/70 hover:text-white text-xs transition-colors"
          >
            <LogOut className="w-4 h-4" />
            退出
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-3 -mt-4 space-y-3">
        {/* Order Section */}
        <div className="bg-white rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">我的订单</span>
            <button className="text-xs text-gray-400 flex items-center gap-0.5">
              全部订单 <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {orderStatuses.map((status) => {
              const Icon = statusIcons[status];
              const count = orderCounts[status];
              return (
                <button
                  key={status}
                  className="flex flex-col items-center gap-1.5 relative"
                >
                  <Icon className="w-5 h-5 text-gray-500" />
                  <span className="text-[11px] text-gray-600">{status}</span>
                  {count > 0 && (
                    <span className="absolute -top-1 right-1 bg-[#E4393C] text-white text-[9px] rounded-full min-w-[14px] h-[14px] flex items-center justify-center px-0.5">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asset Section */}
        <div className="bg-white rounded-xl p-4">
          <div className="grid grid-cols-4 gap-2 text-center">
            <div>
              <div className="text-base font-bold text-gray-800">{user?.points?.toLocaleString() ?? "0"}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">积分</div>
            </div>
            <div>
              <div className="text-base font-bold text-gray-800">5</div>
              <div className="text-[10px] text-gray-400 mt-0.5">优惠券</div>
            </div>
            <div>
              <div className="text-base font-bold text-gray-800">128</div>
              <div className="text-[10px] text-gray-400 mt-0.5">红包</div>
            </div>
            <div>
              <div className="text-base font-bold text-gray-800">3</div>
              <div className="text-[10px] text-gray-400 mt-0.5">礼品卡</div>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="bg-white rounded-xl p-4">
          <div className="text-sm font-medium mb-3">我的工具</div>
          <div className="grid grid-cols-4 gap-y-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}12` }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: item.color }} />
                  </div>
                  <span className="text-[10px] text-gray-600">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl p-4">
          <div className="text-sm font-medium mb-3">最近订单</div>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex gap-3 items-center">
                <img
                  src={order.productImage}
                  alt={order.productTitle}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-700 line-clamp-1">{order.productTitle}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">
                    {order.specs} × {order.quantity}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs text-[#E4393C] font-medium">¥{order.price}</div>
                  <div className="text-[10px] text-[#FF4D00] mt-0.5">{order.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
