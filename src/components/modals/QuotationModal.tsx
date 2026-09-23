import React from 'react';
import { X, FileText, CheckCircle } from 'lucide-react';
import { CartItem, Customer } from '../../types';

interface QuotationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'draft' | 'quotation' | 'credit';
  items: CartItem[];
  customer: Customer;
  total: number;
  onConfirm: () => void;
}

export const QuotationModal: React.FC<QuotationModalProps> = ({
  isOpen,
  onClose,
  type,
  items,
  customer,
  total,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const title =
    type === 'draft'
      ? 'Save Order as Draft'
      : type === 'quotation'
      ? 'Generate Quotation'
      : 'Process Credit Sale';

  const desc =
    type === 'draft'
      ? 'Save the current cart items to resume later without completing payment.'
      : type === 'quotation'
      ? 'Issue a formal price quotation document for the selected customer.'
      : `Charge this NPR ${total.toFixed(2)} order directly to ${customer.name}'s credit account.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-[#f8fafc]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#3b3dbf] flex items-center justify-center">
              <FileText className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">{title}</h3>
              <p className="text-[11px] text-gray-500">{customer.name} ({customer.code})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-2 text-xs">
            <div className="flex justify-between text-gray-500">
              <span>Items Count:</span>
              <span className="font-bold text-gray-800">{items.length} items</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Customer:</span>
              <span className="font-bold text-gray-800">{customer.name}</span>
            </div>
            <div className="flex justify-between text-gray-800 font-bold border-t border-gray-200 pt-2">
              <span>Total Amount:</span>
              <span className="font-mono text-indigo-700">NPR {total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#3b3dbf] hover:bg-[#3133a8] text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Confirm</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
