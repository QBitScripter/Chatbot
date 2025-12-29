//OptionBubble.jsx:
import { ChevronRight } from 'lucide-react';

export default function OptionButton({ option, onClick }) {
  const Icon = option.icon;

  return (
    <button
      onClick={onClick}
      className="w-full text-left p-4 bg-white hover:bg-green-50 border border-gray-200 hover:border-green-300 rounded-xl transition-all duration-200 hover:shadow-md group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-5 h-5 text-green-600" />}
          <span className="text-sm font-medium text-gray-700 group-hover:text-green-700">
            {option.label}
          </span>
        </div>

        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}
