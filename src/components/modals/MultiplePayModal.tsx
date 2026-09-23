import React, { useState } from 'react';
import { X, Layers, CreditCard, Banknote, QrCode, CheckCircle2, Printer } from 'lucide-react';
import { Customer } from '../../types';

interface MultiplePayModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalPayable: number;
  customer: Customer;
  onCompletePayment: (paymentDetails: {
    methods: Array<{ method: string; amount: number }>;
    totalPaid: number;
    change: number;
    invoiceNo: string;
  }) => void;
}

export const MultiplePayModal: React.FC<MultiplePayModalProps> = ({
  isOpen,
  onClose,
  totalPayable,
  customer,
  onCompletePayment,
}) => {
  const [cashAmount, setCashAmount] = useState<number>(totalPayable);
  const [cardAmount, setCardAmount] = useState<number>(0);
  const [qrAmount, setQrAmount] = useState<number>(0);
  const [creditAmount, setCreditAmount] = useState<number>(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedInvoice, setGeneratedInvoice] = useState('');

  if (!isOpen) return null;

  const totalTendered = (cashAmount || 0) + (cardAmount || 0) + (qrAmount || 0) + (creditAmount || 0);
  const changeDue = Math.max(0, totalTendered - totalPayable);
  const remainingBalance = Math.max(0, totalPayable - totalTendered);

  const handleQuickCash = (amount: number) => {
    setCashAmount(amount);
    setCardAmount(0);
    setQrAmount(0);
    setCreditAmount(0);
  };

  const handleFinalize = () => {
    if (totalTendered < totalPayable && creditAmount === 0) {
      alert('Total paid is less than payable amount! Please allocate the remaining balance or mark as Credit.');
      return;
    }

    const invNo = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setGeneratedInvoice(invNo);

    const methods = [];
    if (cashAmount > 0) methods.push({ method: 'Cash', amount: cashAmount });
    if (cardAmount > 0) methods.push({ method: 'Card (POS Machine)', amount: cardAmount });
    if (qrAmount > 0) methods.push({ method: 'Fonepay QR', amount: qrAmount });
    if (creditAmount > 0) methods.push({ method: 'Customer Credit Due', amount: creditAmount });

    onCompletePayment({
      methods,
      totalPaid: totalTendered,
      change: changeDue,
      invoiceNo: invNo,
    });

    setIsSuccess(true);
  };

  const handleCloseAll = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in duration-150">
        {!isSuccess ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-[#f8fafc]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#3b3dbf] flex items-center justify-center">
                  <Layers className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Multiple Pay / Split Tender (F12)</h3>
                  <p className="text-[11px] text-gray-500">
                    Customer: <span className="font-semibold text-gray-800">{customer.name}</span> ({customer.code})
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Total Payable Banner */}
            <div className="bg-indigo-900 px-6 py-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold text-indigo-200 uppercase tracking-wider">
                  Total Payable
                </span>
                <div className="text-2xl font-black font-mono mt-0.5">
                  NPR {totalPayable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>

              {/* Quick Cash Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {[totalPayable, 6000, 7000, 10000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleQuickCash(amt)}
                    className="px-2.5 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-md text-[11px] font-mono font-bold text-white transition-colors cursor-pointer"
                  >
                    NPR {amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Methods Input Form */}
            <div className="p-6 space-y-4">
              {/* Cash */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                  <Banknote className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-gray-700 uppercase">Cash Tendered</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={cashAmount || ''}
                    onChange={(e) => setCashAmount(parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-full px-3 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b3dbf] font-mono"
                  />
                </div>
              </div>

              {/* Card / POS */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-gray-700 uppercase">Credit / Debit Card</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={cardAmount || ''}
                    onChange={(e) => setCardAmount(parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-full px-3 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b3dbf] font-mono"
                  />
                </div>
              </div>

              {/* QR / Digital Wallet */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200">
                  <QrCode className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-gray-700 uppercase">Fonepay QR / Digital Wallet</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={qrAmount || ''}
                    onChange={(e) => setQrAmount(parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-full px-3 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b3dbf] font-mono"
                  />
                </div>
              </div>

              {/* Credit Sale */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-gray-700 uppercase">Customer Credit (Due)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={creditAmount || ''}
                    onChange={(e) => setCreditAmount(parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    className="w-full px-3 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b3dbf] font-mono"
                  />
                </div>
              </div>

              {/* Summary calculations */}
              <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5 text-xs font-semibold">
                <div className="flex justify-between text-gray-600">
                  <span>Total Tendered:</span>
                  <span className="font-mono text-gray-900 font-bold">NPR {totalTendered.toFixed(2)}</span>
                </div>
                {remainingBalance > 0 && (
                  <div className="flex justify-between text-amber-700 font-bold">
                    <span>Remaining Balance:</span>
                    <span className="font-mono">NPR {remainingBalance.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-emerald-700 font-bold text-sm pt-1 border-t border-gray-200">
                  <span>Change Return:</span>
                  <span className="font-mono">NPR {changeDue.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-[#f8fafc]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleFinalize}
                className="px-6 py-2.5 bg-[#3b3dbf] hover:bg-[#3133a8] text-white text-xs font-bold rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Complete Payment & Print
              </button>
            </div>
          </>
        ) : (
          /* Payment Success Confirmation */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-gray-900">Payment Successful!</h3>
              <p className="text-xs text-gray-500 mt-1">
                Invoice <span className="font-mono font-bold text-indigo-700">{generatedInvoice}</span> has been issued.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs font-medium text-left max-w-sm mx-auto space-y-1 font-mono">
              <div className="flex justify-between">
                <span className="text-gray-500">Customer:</span>
                <span className="font-bold">{customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Paid:</span>
                <span className="font-bold text-emerald-700">NPR {totalTendered.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Change Returned:</span>
                <span className="font-bold">NPR {changeDue.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-4">
              <button
                onClick={() => {
                  alert(`Printing receipt ${generatedInvoice}...`);
                  handleCloseAll();
                }}
                className="px-5 py-2.5 bg-[#3b3dbf] hover:bg-[#3133a8] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Receipt
              </button>
              <button
                onClick={handleCloseAll}
                className="px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                New Sale
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
