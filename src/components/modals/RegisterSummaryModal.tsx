import React, { useState } from 'react';
import { X, FileSpreadsheet, DollarSign, CreditCard, QrCode, Receipt, ArrowDownRight, Printer, CheckCircle2, Building2 } from 'lucide-react';

interface RegisterSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  branchName?: string;
}

export const RegisterSummaryModal: React.FC<RegisterSummaryModalProps> = ({
  isOpen,
  onClose,
  branchName = 'HNS-BNW - HAIR AND SHANTI BANESHWOR',
}) => {
  const [openingFloat] = useState(15000);
  const [cashSales] = useState(38450);
  const [cardSales] = useState(24900);
  const [digitalSales] = useState(18200);
  const [creditSales] = useState(6500);
  const [todayExpenses] = useState(3200);

  const totalSales = cashSales + cardSales + digitalSales + creditSales;
  const expectedCashInDrawer = openingFloat + cashSales - todayExpenses;

  if (!isOpen) return null;

  const handlePrintZReport = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0f172a] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Day-End Register & Shift Ledger</h2>
              <p className="text-xs text-gray-400">Daily Sales Summary · Real-Time Cash Reconciliation</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Branch badge & Shift timestamp */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span>{branchName}</span>
            </div>
            <div className="text-[11px] font-mono text-gray-500">
              Shift ID: <span className="text-gray-900 font-bold">#SH-20260628-01</span>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Opening Float */}
            <div className="p-3.5 bg-[#f8fafc] border border-gray-200 rounded-2xl">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                Opening Float (Cash)
              </span>
              <span className="text-base font-extrabold text-gray-900 font-mono mt-1 block">
                Rs. {openingFloat.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            {/* Total Gross Sales */}
            <div className="p-3.5 bg-indigo-50/70 border border-indigo-200 rounded-2xl">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
                Total Gross Sales
              </span>
              <span className="text-base font-extrabold text-indigo-950 font-mono mt-1 block">
                Rs. {totalSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            {/* Total Paid Expenses */}
            <div className="p-3.5 bg-rose-50/70 border border-rose-200 rounded-2xl col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
                Total Petty Expenses (-)
              </span>
              <span className="text-base font-extrabold text-rose-950 font-mono mt-1 block">
                Rs. {todayExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Payment Method Breakdown */}
          <div>
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
              Payment Breakdown by Tender Mode
            </h3>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden bg-white">
              {/* Cash */}
              <div className="flex items-center justify-between p-3 hover:bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Cash Tendered</span>
                    <span className="text-[10px] text-gray-400">14 Invoices</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold font-mono text-gray-900">
                  Rs. {cashSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Card / POS */}
              <div className="flex items-center justify-between p-3 hover:bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Card / POS Terminal</span>
                    <span className="text-[10px] text-gray-400">8 Invoices</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold font-mono text-gray-900">
                  Rs. {cardSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* QR / Digital (FonePay / eSewa) */}
              <div className="flex items-center justify-between p-3 hover:bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">FonePay & QR Wallets</span>
                    <span className="text-[10px] text-gray-400">6 Invoices</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold font-mono text-gray-900">
                  Rs. {digitalSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Credit Sale */}
              <div className="flex items-center justify-between p-3 hover:bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Credit / Member Receivable</span>
                    <span className="text-[10px] text-gray-400">2 Invoices</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold font-mono text-gray-900">
                  Rs. {creditSales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Drawer Cash Reconciliation */}
          <div className="p-4 bg-emerald-50/80 border border-emerald-300 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-extrabold text-emerald-950 block">
                  Expected Physical Cash in Drawer
                </span>
                <span className="text-[11px] text-emerald-800">
                  Opening Float (Rs. 15,000) + Cash Sales (Rs. 38,450) - Expenses (Rs. 3,200)
                </span>
              </div>
            </div>
            <span className="text-base font-black text-emerald-950 font-mono">
              Rs. {expectedCashInDrawer.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handlePrintZReport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-2xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print Shift Z-Report</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-5 py-2 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Reconciliation Verified</span>
          </button>
        </div>
      </div>
    </div>
  );
};
