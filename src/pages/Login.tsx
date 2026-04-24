import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { LogIn, Eye, EyeOff } from "lucide-react";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || "/profile";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("请输入用户名和密码");
      return;
    }

    const success = login(username.trim(), password);
    if (success) {
      navigate(from, { replace: true });
    } else {
      setError("用户名或密码错误");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16">
      <Header />

      <div className="max-w-md mx-auto px-6 pt-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#FF4D00] mx-auto flex items-center justify-center mb-4">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">登录账号</h1>
          <p className="text-sm text-gray-400 mt-1">请登录以查看个人信息和订单</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">用户名</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/40 focus:border-[#FF4D00] transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">密码</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/40 focus:border-[#FF4D00] transition-all pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-[#E4393C] text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#FF4D00] text-white font-medium text-sm hover:bg-[#E44400] active:scale-[0.98] transition-all"
          >
            登录
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          演示账号：用户名 <span className="font-medium text-gray-500">demo</span> ，密码 <span className="font-medium text-gray-500">demo</span>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}