import React, { useState } from 'react';
import { X, History, Printer, Search, CheckCircle2, FileText } from 'lucide-react';
import { Transaction } from '../../types';

interface RecentTransactionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}

export const RecentTransactionsModal: React.FC<RecentTransactionsModalProps> = ({
  isOpen,
  onClose,
  transactions,
}) => {
  const [search, setSearch] = useState('');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  if (!isOpen) return null;

  const filtered = transactions.filter(
    (t) =>
      t.invoiceNo.toLowerCase().includes(search.toLowerCase()) ||
      t.customerName.toLowerCase().includes(search.toLowerCase()) ||
      t.customerCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in duration-150 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-[#f8fafc]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#3b3dbf] flex items-center justify-center">
              <History className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Recent Transactions</h3>
              <p className="text-[11px] text-gray-500">View previous sales, invoices, and payment receipts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search invoice number, customer name or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b3dbf]"
            />
          </div>
        </div>

        {/* Transactions Table */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8fafc] text-gray-500 font-bold border-b border-gray-200 uppercase text-[10px]">
                <tr>
                  <th className="px-4 py-2.5">Invoice No</th>
                  <th className="px-4 py-2.5">Date & Time</th>
                  <th className="px-4 py-2.5">Customer</th>
                  <th className="px-4 py-2.5 text-center">Items</th>
                  <th className="px-4 py-2.5">Payment</th>
                  <th className="px-4 py-2.5 text-right">Amount (NPR)</th>
                  <th className="px-4 py-2.5 text-center">Status</th>
                  <th className="px-4 py-2.5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-indigo-50/40 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-indigo-700">{tx.invoiceNo}</td>
                    <td className="px-4 py-3 text-gray-500 text-[11px] font-mono">{tx.date}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-900">{tx.customerName}</div>
                      <div className="text-[10px] text-gray-400 font-mono">{tx.customerCode}</div>
                    </td>
                    <td className="px-4 py-3 text-center">{tx.itemsCount}</td>
                    <td className="px-4 py-3 text-gray-600 text-[11px]">{tx.paymentMethod}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-emerald-600">
                      {tx.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          tx.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : tx.status === 'Credit'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        title="Print / View Receipt"
                        className="p-1 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Transaction Receipt Preview Modal */}
        {selectedTx && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-200 text-center font-mono">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400">TAX INVOICE</span>
                <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h4 className="text-sm font-extrabold uppercase">KUTUMBA ERP - HAIR & SHANTI</h4>
              <p className="text-[11px] text-gray-500">Baneshwor, Kathmandu</p>
              <p className="text-[10px] text-gray-400">PAN/VAT: 601928374</p>
              <div className="border-b border-dashed border-gray-300 my-3" />

              <div className="text-left text-xs space-y-1">
                <div>Invoice: <b>{selectedTx.invoiceNo}</b></div>
                <div>Date: {selectedTx.date}</div>
                <div>Customer: {selectedTx.customerName} ({selectedTx.customerCode})</div>
                <div>Payment: {selectedTx.paymentMethod}</div>
              </div>

              <div className="border-b border-dashed border-gray-300 my-3" />
              <div className="flex justify-between font-bold text-sm">
                <span>Grand Total:</span>
                <span className="text-emerald-600">NPR {selectedTx.totalAmount.toFixed(2)}</span>
              </div>
              <div className="border-b border-dashed border-gray-300 my-3" />

              <p className="text-[10px] text-gray-400 mb-4">Thank you for visiting! Have a wonderful day.</p>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedTx(null)}
                  className="flex-1 py-2 text-xs font-bold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    alert(`Printing invoice ${selectedTx.invoiceNo}...`);
                    setSelectedTx(null);
                  }}
                  className="flex-1 py-2 text-xs font-bold text-white bg-[#3b3dbf] rounded-lg hover:bg-[#3133a8] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-[#f8fafc]">
          <span className="text-xs text-gray-500">Showing {filtered.length} transactions</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
