import React from 'react';
import { Info, X, User, ImageIcon } from 'lucide-react';
import { CartItem, ServiceStaff } from '../../types';

interface CartTableProps {
  items: CartItem[];
  staffList: ServiceStaff[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onUpdateStaff: (id: string, staff: ServiceStaff) => void;
  onRemoveItem: (id: string) => void;
}

export const CartTable: React.FC<CartTableProps> = ({
  items,
  staffList,
  onUpdateQuantity,
  onUpdateStaff,
  onRemoveItem,
}) => {
  return (
    <div className="w-full bg-white border border-[#dbe4f0] rounded-2xl overflow-hidden shadow-2xs flex-1 flex flex-col min-h-[280px]">
      {/* Table Header */}
      <div className="grid grid-cols-[1fr_75px_150px_95px_65px_32px] gap-2 bg-[#f8fafc] px-4 py-2.5 border-b border-[#e2e8f0] text-[11px] font-bold text-gray-500 uppercase tracking-wider select-none shrink-0 items-center">
        <div className="flex items-center gap-1 min-w-0">
          <span className="truncate">PRODUCT</span>
          <Info className="w-3 h-3 text-gray-400 stroke-[2] shrink-0" />
        </div>
        <div className="text-center">QUANTITY</div>
        <div className="text-left pl-1">SERVICE STAFF</div>
        <div className="text-right">SUBTOTAL</div>
        <div className="text-center">INCENTIVE</div>
        <div className="flex justify-center items-center">
          <X className="w-3.5 h-3.5 text-gray-400" />
        </div>
      </div>

      {/* Cart Items List - Structured rows filling the space, scrollable for 6+ items */}
      <div className="divide-y divide-gray-100 overflow-y-auto flex-1 min-h-0 max-h-[352px]">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_75px_150px_95px_65px_32px] gap-2 px-4 py-2.5 items-center hover:bg-slate-50/70 transition-colors h-[58px]"
          >
            {/* Product Info */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#eef3f9] flex items-center justify-center shrink-0 border border-slate-200/80 overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-4 h-4 text-gray-400/80" />
                )}
              </div>
              <div className="truncate min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-gray-900 truncate uppercase">
                    {item.name}
                  </span>
                  <Info className="w-3 h-3 text-gray-400 shrink-0 cursor-pointer" />
                </div>
                <div className="text-[11px] text-gray-500 truncate">
                  {item.code} {item.brand ? `${item.brand}` : ''}
                </div>
                {item.stockInfo && (
                  <div className="text-[10px] text-gray-400 leading-tight truncate">
                    {item.stockInfo}
                  </div>
                )}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-center">
              <input
                type="number"
                min="1"
                step="1"
                value={item.quantity}
                onChange={(e) =>
                  onUpdateQuantity(item.id, Math.max(1, parseFloat(e.target.value) || 1))
                }
                className="w-14 text-center py-1 px-1 bg-[#f8fafc] border border-gray-200 rounded-md text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono"
              />
            </div>

            {/* Service Staff */}
            <div className="pl-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 shrink-0 border border-blue-200">
                  <User className="w-3.5 h-3.5 stroke-[2]" />
                </div>
                <select
                  value={item.serviceStaff?.id || ''}
                  onChange={(e) => {
                    const st = staffList.find((s) => s.id === e.target.value);
                    if (st) onUpdateStaff(item.id, st);
                  }}
                  className="bg-transparent text-xs font-medium text-gray-800 border-none focus:outline-none cursor-pointer truncate w-full"
                >
                  <option value="">Select Staff</option>
                  {staffList.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Subtotal */}
            <div className="text-right">
              <span className="text-xs font-bold text-gray-900 font-mono">
                {item.subtotal.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>

            {/* Incentive */}
            <div className="text-center text-xs text-gray-600 font-mono">
              {item.incentive.toFixed(2)}
            </div>

            {/* Remove button */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded-md transition-colors cursor-pointer flex items-center justify-center"
                title="Remove Item"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        ))}

        {/* Structured placeholder rows to fill space when fewer than 6 items */}
        {items.length < 6 &&
          Array.from({ length: 6 - items.length }).map((_, idx) => (
            <div
              key={`empty-row-${idx}`}
              className="grid grid-cols-[1fr_75px_150px_95px_65px_32px] gap-2 px-4 py-2.5 items-center h-[58px] select-none opacity-40 hover:opacity-70 transition-opacity"
            >
              <div className="flex items-center gap-2.5 text-gray-300 text-xs">
                <div className="w-9 h-9 rounded-lg border border-dashed border-gray-200 flex items-center justify-center text-[10px] text-gray-400 font-mono">
                  #{items.length + idx + 1}
                </div>
                <span className="text-[11px] text-gray-400 italic">Empty item slot</span>
              </div>
              <div className="text-center text-gray-300 font-mono text-xs">—</div>
              <div className="pl-1 text-gray-300 text-xs">—</div>
              <div className="text-right text-gray-300 font-mono text-xs">—</div>
              <div className="text-center text-gray-300 font-mono text-xs">—</div>
              <div className="flex justify-center text-gray-200 text-xs">·</div>
            </div>
          ))}
      </div>
    </div>
  );
};
