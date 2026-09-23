import React from 'react';
import { Tag } from 'lucide-react';

interface CartSummaryProps {
  itemsCount: number;
  subtotal: number;
  discount: number;
  onDiscountChange: (val: number) => void;
  roundOff: number;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  itemsCount,
  subtotal,
  discount,
  onDiscountChange,
  roundOff,
}) => {
  return (
    <div className="w-full bg-white border border-[#dbe4f0] rounded-2xl p-3 sm:px-5 sm:py-3.5 shadow-2xs select-none">
      <div className="grid grid-cols-2 gap-4 sm:gap-8 items-center">
        {/* Left Column: ITEMS & DISCOUNT */}
        <div className="space-y-2">
          {/* Items */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              ITEMS
            </span>
            <span className="text-sm sm:text-base font-extrabold text-gray-900 font-mono">
              {itemsCount.toFixed(2)}
            </span>
          </div>

          {/* Discount */}
          <div className="flex items-center gap-2">
            <div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                <span>DISCOUNT (-) :</span>
                <Tag className="w-3 h-3 text-[#3b3dbf]" />
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={discount}
                  onChange={(e) => onDiscountChange(parseFloat(e.target.value) || 0)}
                  className="w-16 bg-[#f8fafc] border border-gray-200 rounded px-1.5 py-0.5 text-xs font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: TOTAL & ROUND OFF */}
        <div className="space-y-2 text-right">
          {/* Subtotal */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              TOTAL
            </span>
            <span className="text-sm sm:text-base font-extrabold text-gray-900 font-mono">
              {subtotal.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          {/* Round off */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              ROUND OFF
            </span>
            <span className="text-xs sm:text-sm font-bold text-gray-800 font-mono">
              {roundOff.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
