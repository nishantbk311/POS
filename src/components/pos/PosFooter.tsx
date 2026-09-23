import React from 'react';
import { History, FileText, FileSpreadsheet, CreditCard, Layers, XCircle } from 'lucide-react';

interface PosFooterProps {
  totalPayable: number;
  onOpenRecentTransactions: () => void;
  onDraft: () => void;
  onQuotation: () => void;
  onCreditSale: () => void;
  onMultiplePay: () => void;
  onCancel: () => void;
}

export const PosFooter: React.FC<PosFooterProps> = ({
  totalPayable,
  onOpenRecentTransactions,
  onDraft,
  onQuotation,
  onCreditSale,
  onMultiplePay,
  onCancel,
}) => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 px-3 sm:px-5 py-3 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] select-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: RECENT TRANSACTIONS */}
        <div>
          <button
            type="button"
            onClick={onOpenRecentTransactions}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#3b3dbf] hover:bg-[#3133a8] active:bg-[#282a8c] text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer uppercase tracking-wider"
          >
            <span>RECENT TRANSACTIONS</span>
            <History className="w-3.5 h-3.5 stroke-[2.2]" />
          </button>
        </div>

        {/* Center: DRAFT | QUOTATION | CREDIT SALE */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Draft */}
          <button
            type="button"
            onClick={onDraft}
            className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#3b3dbf] group transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-gray-500 group-hover:text-[#3b3dbf]" />
            <span className="text-[10px] font-bold tracking-wider uppercase">DRAFT</span>
          </button>

          {/* Quotation */}
          <button
            type="button"
            onClick={onQuotation}
            className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#3b3dbf] group transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-gray-500 group-hover:text-[#3b3dbf]" />
            <span className="text-[10px] font-bold tracking-wider uppercase">QUOTATION</span>
          </button>

          {/* Credit Sale */}
          <button
            type="button"
            onClick={onCreditSale}
            className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#3b3dbf] group transition-colors cursor-pointer"
          >
            <CreditCard className="w-4 h-4 text-gray-500 group-hover:text-[#3b3dbf]" />
            <span className="text-[10px] font-bold tracking-wider uppercase">CREDIT SALE</span>
          </button>
        </div>

        {/* Right: Multiple Pay, CANCEL, TOTAL PAYABLE */}
        <div className="flex items-center gap-3">
          {/* Multiple Pay */}
          <button
            type="button"
            onClick={onMultiplePay}
            className="flex flex-col items-center justify-center px-4 py-1.5 bg-[#3b3dbf] hover:bg-[#3133a8] active:bg-[#282a8c] text-white rounded-xl shadow-sm transition-colors cursor-pointer min-w-[110px]"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>Multiple Pay</span>
            </div>
            <span className="text-[9px] font-medium text-indigo-200 tracking-wider">F12 KEY</span>
          </button>

          {/* Cancel */}
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#dc2626] hover:bg-[#b91c1c] active:bg-[#991b1b] text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer uppercase tracking-wider"
          >
            <XCircle className="w-3.5 h-3.5 stroke-[2.2]" />
            <span>CANCEL</span>
          </button>

          {/* Total Payable */}
          <div className="text-right pl-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block leading-tight">
              TOTAL PAYABLE
            </span>
            <div className="text-sm sm:text-lg font-extrabold text-[#059669] font-mono leading-none mt-0.5">
              <span className="text-xs text-gray-500 font-semibold mr-1">NPR</span>
              <span>
                {totalPayable.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
