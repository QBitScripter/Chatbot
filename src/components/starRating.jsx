//starRating.jsx:
import { Star } from 'lucide-react';
import { useState } from 'react';

export default function StarRating({ rating, setRating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <div key={star} className="relative cursor-pointer">
          {/* Left half */}
          <div
            className="absolute left-0 top-0 w-1/2 h-full z-10"
            onClick={() => setRating(star - 0.5)}
          />
          {/* Right half */}
          <div
            className="absolute right-0 top-0 w-1/2 h-full z-10"
            onClick={() => setRating(star)}
          />

          <Star
            className={`w-8 h-8 ${
              rating >= star
                ? 'fill-yellow-400 text-yellow-400'
                : rating >= star - 0.5
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        </div>
      ))}
    </div>
  );
}
