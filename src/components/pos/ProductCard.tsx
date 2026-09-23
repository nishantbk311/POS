import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { ProductItem } from '../../types';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  // Format stock display according to screenshots
  const getStockDisplay = () => {
    if (product.type === 'service') {
      return <span className="text-gray-400 font-semibold text-xs">-</span>;
    }
    const formatted = `${product.stock.toFixed(2)} ${product.unit}`;
    if (product.stock >= 8) {
      return <span className="text-emerald-500 font-medium text-[11px]">{formatted}</span>;
    }
    if (product.stock > 0) {
      return <span className="text-[#3b82f6] font-medium text-[11px]">{formatted}</span>;
    }
    return <span className="text-[#3b82f6]/70 font-medium text-[11px]">{formatted}</span>;
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group relative flex flex-col justify-between bg-white border border-[#dbe4f0] hover:border-indigo-400 hover:shadow-sm rounded-xl p-2 sm:p-2.5 transition-all duration-150 text-left cursor-pointer min-h-[140px] focus:outline-none focus:ring-1 focus:ring-indigo-400"
    >
      {/* Product Image Box */}
      <div className="w-full aspect-[4/3] rounded-lg bg-[#eef3f9] flex items-center justify-center border border-slate-100 group-hover:bg-[#e6edf8] transition-colors overflow-hidden relative">
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-2 text-center">
            <ImageIcon className="w-5 h-5 text-gray-400/80 stroke-[1.6]" />
            <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase truncate max-w-full">
              {product.brand}
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="mt-2 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-[11px] sm:text-xs font-bold text-gray-800 tracking-tight leading-tight line-clamp-2 uppercase">
            {product.name}
          </h3>
          <p className="text-[10px] text-gray-500 mt-0.5 font-normal">
            ({product.code})
          </p>
        </div>

        {/* Stock status */}
        <div className="mt-1.5 pt-0.5 flex items-center justify-between">
          {getStockDisplay()}
        </div>
      </div>
    </button>
  );
};
