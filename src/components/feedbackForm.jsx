//FeedbackForm.jsx:
import { useState } from 'react';
import { Star, Search, ChevronDown, X } from 'lucide-react';
import { getProductsByCategory } from '../data/ProductMaster';

function StarRating({ rating, setRating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <div key={star} className="relative cursor-pointer">
          <div
            className="absolute left-0 top-0 w-1/2 h-full z-10"
            onClick={() => setRating(star - 0.5)}
          />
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

export default function FeedbackForm({ onSubmit, selectedCategory }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Get products based on selected category
  const products = getProductsByCategory(selectedCategory);

  const filteredProducts = products.filter((product) =>
    product.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = () => {
    if (!selectedProduct) {
      alert('Please select a product');
      return;
    }
    if (rating === 0) {
      alert('Please provide a rating');
      return;
    }
    
    onSubmit({ 
      rating, 
      comment, 
      product: selectedProduct 
    });
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setSearchTerm('');
    setIsDropdownOpen(false);
  };

  const clearSelection = () => {
    setSelectedProduct(null);
    setSearchTerm('');
  };

  return (
    <div className="bg-white p-4 rounded-xl space-y-4 border border-gray-200 shadow-sm">
      <p className="font-semibold text-gray-800">Share Your Feedback</p>

      {/* Product Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Select Product (SKU Code) <span className="text-red-500">*</span>
        </label>
        
        <div className="relative">
          {selectedProduct ? (
            <div className="flex items-center justify-between p-3 border border-green-500 rounded-lg bg-green-50">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-green-700">{selectedProduct.sku}</span>
                <span className="text-sm text-gray-800">{selectedProduct.name}</span>
              </div>
              <button
                onClick={clearSelection}
                className="text-gray-500 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
              >
                <span className="text-sm text-gray-500">Choose a product...</span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                  {/* Search Input */}
                  <div className="p-2 border-b border-gray-200">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by SKU or name..."
                        className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Product List */}
                  <div className="max-h-64 overflow-y-auto">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product, index) => (
                        <button
                          key={index}
                          onClick={() => handleProductSelect(product)}
                          className="w-full text-left px-4 py-3 hover:bg-green-50 focus:bg-green-50 focus:outline-none transition-colors border-b border-gray-100 last:border-b-0"
                        >
                          <div className="text-xs font-semibold text-green-700 mb-1">{product.sku}</div>
                          <div className="text-sm text-gray-800">{product.name}</div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-gray-500 text-center">
                        No products found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Rate Your Experience <span className="text-red-500">*</span>
        </label>
        <StarRating rating={rating} setRating={setRating} />
        {rating > 0 && (
          <p className="text-xs text-gray-500">
            {rating} {rating === 1 ? 'star' : 'stars'}
          </p>
        )}
      </div>

      {/* Comment */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Your Feedback (Optional)
        </label>
        <textarea
          rows="4"
          placeholder="Tell us about your experience with this product..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
      >
        Submit Feedback
      </button>
    </div>
  );
}