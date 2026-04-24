import { Search, MessageCircle, ScanLine } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  searchQuery?: string;
  onSearch?: (query: string) => void;
  showBack?: boolean;
}

export default function Header({ searchQuery, onSearch, showBack }: HeaderProps) {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("search") as string;
    if (q?.trim()) {
      navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FF4D00] px-3 py-2 flex items-center gap-2">
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="text-white text-sm shrink-0"
        >
          ←
        </button>
      )}
      <form onSubmit={handleSubmit} className="flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            name="search"
            defaultValue={searchQuery}
            onChange={(e) => onSearch?.(e.target.value)}
            placeholder="搜索商品/店铺"
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white text-sm border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-9"
          />
        </div>
      </form>
      <button className="text-white p-1.5">
        <MessageCircle className="w-5 h-5" />
      </button>
      <button className="text-white p-1.5">
        <ScanLine className="w-5 h-5" />
      </button>
    </header>
  );
}
