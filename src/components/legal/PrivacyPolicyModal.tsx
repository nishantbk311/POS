import React from 'react';
import { X, ShieldCheck, Lock, FileText, Database, Eye } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0f172a] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Privacy Policy</h2>
              <p className="text-xs text-gray-400">Effective Date: June 2026 · Kutumba ERP Cloud</p>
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
              <Database className="w-4 h-4" />
              <h3>1. Information We Collect</h3>
            </div>
            <p className="text-gray-600">
              When you use Kutumba ERP, we collect information necessary to deliver enterprise billing, POS operations, inventory tracking, and staff management:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li><strong>Business & Account Data:</strong> Company name, branch outlets, admin email, contact numbers, and login credentials.</li>
              <li><strong>Transaction & Billing Records:</strong> Sales invoices, customer phone numbers, loyalty records, tax/VAT figures, and payment methods.</li>
              <li><strong>Inventory & Product Catalogs:</strong> Product names, SKUs, barcode numbers, batch numbers, and stock pricing.</li>
              <li><strong>Staff & Audit Data:</strong> Staff IDs, commissions, shift timestamps, and transaction modification audit logs.</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <Lock className="w-4 h-4" />
              <h3>2. Data Security & Multi-Tenant Isolation</h3>
            </div>
            <p className="text-gray-600">
              Your business records are strictly segregated using multi-tenant schema isolation and encrypted both in transit (TLS 1.3) and at rest using AES-256 encryption. We adhere to SOC2 Type II compliance standards to safeguard against unauthorized access.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <Eye className="w-4 h-4" />
              <h3>3. How We Use & Share Your Data</h3>
            </div>
            <p className="text-gray-600">
              We never sell your business or customer data. Data is exclusively utilized to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Facilitate real-time POS processing, receipt generation, and ledger synchronization.</li>
              <li>Generate financial reports, tax summaries, and staff performance analytics.</li>
              <li>Integrate with authorized third-party services (e.g. payment POS gateways, SMS bill notification providers).</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
              <FileText className="w-4 h-4" />
              <h3>4. Data Ownership & Export Rights</h3>
            </div>
            <p className="text-gray-600">
              You retain 100% ownership of your business data. You may at any time export full sales reports, product catalogs, customer records, and ledger histories in Excel, CSV, or PDF formats.
            </p>
          </div>

          {/* Section 5 */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-gray-600">
            <h4 className="font-bold text-gray-900 mb-1 text-xs">Data Protection Officer (DPO) Contact</h4>
            <p className="text-[11px]">
              For inquiries regarding privacy, data deletion, or regulatory compliance, contact our data protection desk at <span className="text-indigo-600 font-semibold">privacy@kutumbaerp.com</span>.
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
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
