import React from 'react';
import { X, Scale, CheckCircle2, AlertCircle, ShieldAlert, Receipt } from 'lucide-react';

interface TermsOfServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfServiceModal: React.FC<TermsOfServiceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0f172a] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
              <Scale className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Terms of Service</h2>
              <p className="text-xs text-gray-400">Master Enterprise Agreement · Kutumba ERP Systems</p>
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
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-700 text-xs leading-relaxed">
          {/* Section 1 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <h3>1. Acceptance of Terms</h3>
            </div>
            <p className="text-gray-600">
              By accessing or creating an account on Kutumba ERP, you agree to comply with these terms, governing your access to all modules including Beauty Salon, Mart, Restaurant, Hotel, and Medicine Clinic management services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <Receipt className="w-4 h-4" />
              <h3>2. Point of Sale & Tax / Fiscal Invoicing</h3>
            </div>
            <p className="text-gray-600">
              Kutumba ERP provides tools for billing, invoice serialization, tax computations (e.g. VAT/PAN/Service charges), and discount handling. Businesses are responsible for configuring appropriate local statutory rates and maintaining fiscal reporting standards.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <AlertCircle className="w-4 h-4" />
              <h3>3. Service Availability & SLA Guarantee</h3>
            </div>
            <p className="text-gray-600">
              We provide a 99.9% application uptime commitment. Scheduled maintenance is conducted during non-peak business hours with advance dashboard notices. Offline POS sync guarantees uninterrupted counter operations during temporary internet loss.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <h3>4. User Access & Account Security</h3>
            </div>
            <p className="text-gray-600">
              Administrators are responsible for managing staff role permissions (cashiers, managers, stylists) and preserving password confidentiality. Unauthorized credential sharing or reverse engineering of system endpoints is strictly prohibited.
            </p>
          </div>

          {/* Section 5 */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-gray-600">
            <h4 className="font-bold text-gray-900 mb-1 text-xs">Governing Law & Dispute Resolution</h4>
            <p className="text-[11px]">
              These terms are governed by the applicable commercial enterprise regulations. Any claims or disputes arising under these terms shall be settled through mutual arbitration or competent commercial courts.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
