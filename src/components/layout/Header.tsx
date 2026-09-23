import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Clock, 
  ArrowLeft, 
  RotateCw, 
  Users, 
  XCircle, 
  FileSpreadsheet, 
  Plus, 
  LogOut,
  Check
} from 'lucide-react';

interface HeaderProps {
  locationName?: string;
  onAddExpense: () => void;
  onLogout: () => void;
  onResetOrder: () => void;
  onOpenShiftStaff: () => void;
  onOpenRegisterSummary: () => void;
  onRefreshCatalog?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  locationName = 'HNS-BNW - HAIR AND SHANTI BANESHWOR',
  onAddExpense,
  onLogout,
  onResetOrder,
  onOpenShiftStaff,
  onOpenRegisterSummary,
  onRefreshCatalog,
}) => {
  const [currentDateTime, setCurrentDateTime] = useState('06/28/2026 06:24 PM');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showSyncedToast, setShowSyncedToast] = useState(false);

  useEffect(() => {
    // Keep exact format 06/28/2026 06:24 PM while allowing live updates
    const updateTime = () => {
      const d = new Date();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const year = d.getFullYear();
      let hours = d.getHours();
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      const strHours = String(hours).padStart(2, '0');
      setCurrentDateTime(`${month}/${day}/${year} ${strHours}:${minutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    if (onRefreshCatalog) onRefreshCatalog();
    setTimeout(() => {
      setIsRefreshing(false);
      setShowSyncedToast(true);
      setTimeout(() => setShowSyncedToast(false), 2000);
    }, 500);
  };

  const handleConfirmReset = () => {
    if (window.confirm('Are you sure you want to clear the current order/cart items?')) {
      onResetOrder();
    }
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] select-none relative">
      {/* Sync notification toast */}
      {showSyncedToast && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 z-50 bg-[#0f172a] text-white text-[11px] font-bold py-1 px-3 rounded-full shadow-lg flex items-center gap-1.5 animate-in fade-in duration-150">
          <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
          <span>Catalog & Offline Ledger Synced</span>
        </div>
      )}

      {/* Left side: Location badge & Date badge */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Location pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-xs font-semibold text-gray-800 shadow-2xs hover:bg-gray-100 transition-colors cursor-default">
          <MapPin className="w-3.5 h-3.5 text-gray-500 stroke-[2.2]" />
          <span className="tracking-wide uppercase text-[11px] sm:text-xs">{locationName}</span>
        </div>

        {/* Date Time pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-xs font-medium text-gray-700 shadow-2xs">
          <Clock className="w-3.5 h-3.5 text-[#3b82f6] stroke-[2.2]" />
          <span className="font-mono text-[11px] sm:text-xs text-[#374151]">{currentDateTime}</span>
        </div>
      </div>

      {/* Right side: Action icons & Add Expense button */}
      <div className="flex items-center gap-2.5 ml-auto">
        {/* Back navigation */}
        <button
          onClick={onLogout}
          title="Back to Module Selection"
          className="p-1.5 text-gray-600 hover:text-indigo-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.3]" />
        </button>

        {/* Refresh / sync */}
        <button
          onClick={handleRefresh}
          title="Refresh Catalog & Sync Offline Ledger"
          className="p-1.5 text-gray-600 hover:text-indigo-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCw className={`w-4 h-4 stroke-[2.3] ${isRefreshing ? 'animate-spin text-indigo-600' : ''}`} />
        </button>

        {/* Staff/Group */}
        <button
          onClick={onOpenShiftStaff}
          title="Staff Shift Attendance & Counter Roster"
          className="p-1.5 text-gray-600 hover:text-indigo-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <Users className="w-4 h-4 stroke-[2.3]" />
        </button>

        {/* Reset / Clear cart */}
        <button
          onClick={handleConfirmReset}
          title="Clear & Void Current Order"
          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
        >
          <XCircle className="w-4 h-4 stroke-[2.3]" />
        </button>

        {/* Register / Ledger */}
        <button
          onClick={onOpenRegisterSummary}
          title="Day-End Register & Sales Reconciliation Summary"
          className="p-1.5 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 stroke-[2.3]" />
        </button>

        {/* + Add Expense Button */}
        <button
          onClick={onAddExpense}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#020617] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add Expense</span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          title="Lock POS / Logout"
          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer hidden sm:block"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
