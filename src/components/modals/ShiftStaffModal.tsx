import React, { useState } from 'react';
import { X, Users, UserCheck, ShieldCheck, Award, Clock, Plus, Check } from 'lucide-react';
import { ServiceStaff } from '../../types';

interface ShiftStaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffList: ServiceStaff[];
  activeLeadStaff: ServiceStaff | null;
  onSelectLeadStaff: (staff: ServiceStaff) => void;
}

export const ShiftStaffModal: React.FC<ShiftStaffModalProps> = ({
  isOpen,
  onClose,
  staffList,
  activeLeadStaff,
  onSelectLeadStaff,
}) => {
  const [activeTab, setActiveTab] = useState<'roster' | 'attendance'>('roster');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('Senior Stylist');
  const [roster, setRoster] = useState(
    staffList.map((s, idx) => ({
      ...s,
      clockIn: `09:3${idx} AM`,
      todaySales: (idx + 1) * 6450,
      todayServices: (idx + 1) * 3,
      status: 'On Duty' as 'On Duty' | 'On Break' | 'Off Duty',
    }))
  );

  if (!isOpen) return null;

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim()) return;
    const newMember = {
      id: `ST-${Date.now().toString().slice(-4)}`,
      name: newStaffName.trim(),
      role: newStaffRole,
      clockIn: '10:00 AM',
      todaySales: 0,
      todayServices: 0,
      status: 'On Duty' as const,
    };
    setRoster([newMember, ...roster]);
    setNewStaffName('');
  };

  const toggleStatus = (id: string) => {
    setRoster(
      roster.map((st) => {
        if (st.id === id) {
          const nextStatus =
            st.status === 'On Duty' ? 'On Break' : st.status === 'On Break' ? 'Off Duty' : 'On Duty';
          return { ...st, status: nextStatus };
        }
        return st;
      })
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0f172a] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
              <Users className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Staff Roster & Shift Attendance</h2>
              <p className="text-xs text-gray-400">Manage on-duty service staff & assign lead counter staff</p>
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

        {/* Sub Header / Quick Tabs */}
        <div className="px-6 py-3 bg-slate-50 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveTab('roster')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                activeTab === 'roster'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Active Roster ({roster.filter((r) => r.status === 'On Duty').length})
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                activeTab === 'attendance'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              + Quick Add Staff
            </button>
          </div>

          <div className="text-[11px] text-gray-500">
            Current Lead: <strong className="text-gray-900">{activeLeadStaff?.name || 'Unassigned'}</strong>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'roster' ? (
            <div className="space-y-3">
              {roster.map((staff) => {
                const isLead = activeLeadStaff?.id === staff.id;
                return (
                  <div
                    key={staff.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                      isLead
                        ? 'bg-indigo-50/60 border-indigo-300 ring-2 ring-indigo-200/50'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#eef3f9] border border-slate-200 flex items-center justify-center font-bold text-sm text-indigo-700 shrink-0">
                        {staff.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-900">{staff.name}</span>
                          {isLead && (
                            <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                              Active Lead
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleStatus(staff.id)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                              staff.status === 'On Duty'
                                ? 'bg-emerald-100 text-emerald-800'
                                : staff.status === 'On Break'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {staff.status}
                          </button>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] text-gray-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400" />
                            In: {staff.clockIn}
                          </span>
                          <span className="flex items-center gap-1">
                            <Award className="w-3 h-3 text-gray-400" />
                            Services: {staff.todayServices}
                          </span>
                          <span className="font-mono text-gray-700 font-semibold">
                            Rs. {staff.todaySales.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => onSelectLeadStaff({ id: staff.id, name: staff.name, role: staff.role })}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isLead
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-slate-200 text-gray-700'
                        }`}
                      >
                        {isLead ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Selected Lead</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Set as Lead</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Quick Add Staff Form */
            <form onSubmit={handleAddStaff} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Staff Member Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="e.g. Suman Shakya"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Designation / Role
                </label>
                <select
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  <option value="Senior Stylist">Senior Stylist</option>
                  <option value="Hair Specialist">Hair Specialist</option>
                  <option value="Beautician & Spa">Beautician & Spa</option>
                  <option value="Counter Cashier">Counter Cashier</option>
                  <option value="Assistant Stylist">Assistant Stylist</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Clock-In Staff Member</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Shift logs automatically synced with payroll ledger</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
