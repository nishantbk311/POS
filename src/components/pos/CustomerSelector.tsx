import React, { useState, useRef, useEffect } from 'react';
import { User, ChevronDown, Plus, Calendar, IdCard } from 'lucide-react';
import { Customer, ServiceStaff } from '../../types';

interface CustomerSelectorProps {
  customers: Customer[];
  selectedCustomer: Customer;
  onSelectCustomer: (customer: Customer) => void;
  onAddNewCustomer: () => void;
  staffList: ServiceStaff[];
  selectedLeadStaff: ServiceStaff | null;
  onSelectLeadStaff: (staff: ServiceStaff | null) => void;
  orderDate: string;
  onOrderDateChange: (date: string) => void;
}

export const CustomerSelector: React.FC<CustomerSelectorProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onAddNewCustomer,
  staffList,
  selectedLeadStaff,
  onSelectLeadStaff,
  orderDate,
  onOrderDateChange,
}) => {
  const [isCustomerOpen, setIsCustomerOpen] = useState(false);
  const [isStaffOpen, setIsStaffOpen] = useState(false);
  const customerRef = useRef<HTMLDivElement>(null);
  const staffRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (customerRef.current && !customerRef.current.contains(event.target as Node)) {
        setIsCustomerOpen(false);
      }
      if (staffRef.current && !staffRef.current.contains(event.target as Node)) {
        setIsStaffOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
        {/* Customer select box + Add (+) button */}
        <div className="md:col-span-6 lg:col-span-5 flex items-center gap-1.5" ref={customerRef}>
          {/* Customer Dropdown */}
          <div className="relative flex-1">
            <button
              type="button"
              onClick={() => setIsCustomerOpen(!isCustomerOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2 bg-[#f8fafc] border border-gray-200 hover:border-gray-300 rounded-lg text-xs font-medium text-gray-800 text-left cursor-pointer transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2 truncate">
                <User className="w-4 h-4 text-gray-400 shrink-0 stroke-[2]" />
                <span className="truncate">
                  {selectedCustomer.code === 'C0001'
                    ? 'Walk-In Customer'
                    : `${selectedCustomer.name} (${selectedCustomer.code})`}
                </span>
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                  isCustomerOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu (matches 3.jpg & 5.jpg) */}
            {isCustomerOpen && (
              <div className="absolute left-0 top-full mt-1 w-full max-h-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-y-auto py-1">
                {customers.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onSelectCustomer(c);
                      setIsCustomerOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 border-b border-gray-50 last:border-0 hover:bg-indigo-50/60 transition-colors cursor-pointer ${
                      selectedCustomer.id === c.id ? 'bg-indigo-50/80 font-medium' : ''
                    }`}
                  >
                    <div className="text-xs font-semibold text-gray-800">
                      {c.name} ({c.code})
                    </div>
                    <div className="text-[11px] text-gray-500">
                      Mobile: {c.mobile || ''}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Plus button to add new customer */}
          <button
            type="button"
            onClick={onAddNewCustomer}
            title="Add New Customer"
            className="w-8 h-8 rounded-lg bg-[#3b3dbf] hover:bg-[#3133a8] active:bg-[#282a8c] text-white flex items-center justify-center shrink-0 shadow-xs cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Date / Time Input */}
        <div className="md:col-span-3 lg:col-span-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-700 shadow-2xs">
            <Calendar className="w-4 h-4 text-gray-400 shrink-0 stroke-[1.8]" />
            <input
              type="text"
              value={orderDate}
              onChange={(e) => onOrderDateChange(e.target.value)}
              className="bg-transparent text-xs text-gray-800 focus:outline-none w-full font-mono"
            />
          </div>
        </div>

        {/* Lead Service Staff Dropdown */}
        <div className="md:col-span-3 lg:col-span-4 relative" ref={staffRef}>
          <button
            type="button"
            onClick={() => setIsStaffOpen(!isStaffOpen)}
            className="w-full flex items-center justify-between px-3 py-2 bg-[#f8fafc] border border-gray-200 hover:border-gray-300 rounded-lg text-xs text-gray-700 text-left cursor-pointer transition-colors shadow-2xs"
          >
            <div className="flex items-center gap-2 truncate">
              <IdCard className="w-4 h-4 text-gray-400 shrink-0 stroke-[1.8]" />
              <span className="truncate text-gray-600">
                {selectedLeadStaff
                  ? selectedLeadStaff.name
                  : '- Select lead service staff -'}
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                isStaffOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isStaffOpen && (
            <div className="absolute right-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden py-1">
              <button
                type="button"
                onClick={() => {
                  onSelectLeadStaff(null);
                  setIsStaffOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                - None / General -
              </button>
              {staffList.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    onSelectLeadStaff(st);
                    setIsStaffOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-indigo-50/60 cursor-pointer flex items-center justify-between ${
                    selectedLeadStaff?.id === st.id ? 'bg-indigo-50 font-medium text-indigo-700' : 'text-gray-800'
                  }`}
                >
                  <span>{st.name}</span>
                  <span className="text-[10px] text-gray-400">{st.role}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Customer Due Alert (Shown when customer has due, as in 4.jpg & 5.jpg) */}
      {selectedCustomer.dueAmount && selectedCustomer.dueAmount !== 0 ? (
        <div className="text-[11px] font-bold text-[#dc2626] tracking-tight uppercase pl-1 pt-0.5">
          CUSTOMER DUE: RS {selectedCustomer.dueAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
      ) : null}
    </div>
  );
};
