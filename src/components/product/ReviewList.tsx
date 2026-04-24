import { Star } from "lucide-react";
import type { Review } from "@/data/products";

interface ReviewListProps {
  reviews: Review[];
  goodRate: number;
}

export default function ReviewList({ reviews, goodRate }: ReviewListProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">用户评价</span>
          <span className="text-xs text-[#FF4D00]">好评率 {goodRate}%</span>
        </div>
        <button className="text-xs text-gray-400">查看全部 &gt;</button>
      </div>
      <div className="space-y-3">
        {reviews.map((review) => (
          <div key={review.id} className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <img
                src={review.avatar}
                alt={review.user}
                className="w-6 h-6 rounded-full"
              />
              <span className="text-xs text-gray-600">{review.user}</span>
              <div className="flex ml-auto">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < review.rating ? "text-[#FFB800] fill-[#FFB800]" : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-700 leading-4">{review.content}</p>
            <div className="flex items-center gap-2 mt-1.5 text-[10px] text-gray-400">
              <span>{review.specs}</span>
              <span>{review.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
