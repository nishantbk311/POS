import React, { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { ProductCatalog } from '../components/pos/ProductCatalog';
import { CustomerSelector } from '../components/pos/CustomerSelector';
import { AddProductForm } from '../components/pos/AddProductForm';
import { CartTable } from '../components/pos/CartTable';
import { CartSummary } from '../components/pos/CartSummary';
import { PosFooter } from '../components/pos/PosFooter';
import { AddExpenseModal } from '../components/modals/AddExpenseModal';
import { AddCustomerModal } from '../components/modals/AddCustomerModal';
import { RecentTransactionsModal } from '../components/modals/RecentTransactionsModal';
import { MultiplePayModal } from '../components/modals/MultiplePayModal';
import { QuotationModal } from '../components/modals/QuotationModal';
import { ShiftStaffModal } from '../components/modals/ShiftStaffModal';
import { RegisterSummaryModal } from '../components/modals/RegisterSummaryModal';
import {
  INITIAL_PRODUCTS,
  INITIAL_CUSTOMERS,
  INITIAL_STAFF_LIST,
  INITIAL_CART_ITEMS,
  INITIAL_RECENT_TRANSACTIONS,
} from '../data/mockData';
import { ProductItem, Customer, ServiceStaff, CartItem, Transaction, Expense } from '../types';

interface PosPageProps {
  currentModule: string;
  onLogout: () => void;
}

export const PosPage: React.FC<PosPageProps> = ({ currentModule, onLogout }) => {
  // State
  const [products] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [staffList] = useState<ServiceStaff[]>(INITIAL_STAFF_LIST);

  // Selected customer (default to Walk-In Customer C0001)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(INITIAL_CUSTOMERS[0]);
  const [selectedLeadStaff, setSelectedLeadStaff] = useState<ServiceStaff | null>(null);
  const [orderDate, setOrderDate] = useState('06/25/2026 04:49 PM');

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [globalDiscount, setGlobalDiscount] = useState<number>(0);

  // Prefill to form from catalog click
  const [prefillProduct, setPrefillProduct] = useState<ProductItem | null>(null);

  // Transactions & Expenses
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_RECENT_TRANSACTIONS);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Modals
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [isRecentTxOpen, setIsRecentTxOpen] = useState(false);
  const [isMultiplePayOpen, setIsMultiplePayOpen] = useState(false);
  const [isShiftStaffOpen, setIsShiftStaffOpen] = useState(false);
  const [isRegisterSummaryOpen, setIsRegisterSummaryOpen] = useState(false);
  const [quotationModalType, setQuotationModalType] = useState<'draft' | 'quotation' | 'credit' | null>(null);

  // Keyboard shortcut listener for F12 -> Multiple Pay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F12') {
        e.preventDefault();
        setIsMultiplePayOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Calculate Subtotals & Totals
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const netBeforeRound = Math.max(0, rawSubtotal - globalDiscount);
  // Round to nearest integer (like 5,937.50 + 0.50 = 5,938.00)
  const finalTotal = Math.round(netBeforeRound);
  const roundOff = finalTotal - netBeforeRound;

  // Handlers
  const handleSelectCatalogProduct = (product: ProductItem) => {
    // Check if already in cart
    const existingIndex = cartItems.findIndex((item) => item.code === product.code);
    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      updated[existingIndex].subtotal = updated[existingIndex].quantity * updated[existingIndex].price;
      setCartItems(updated);
    } else {
      // Add default or prefill
      const defaultStaff = staffList[cartItems.length % staffList.length];
      const isService = product.type === 'service';
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random()}`,
        productId: product.id,
        name: product.name,
        code: product.code,
        brand: product.brand,
        type: product.type,
        stockInfo: isService ? 'SERVICE (HNS)' : `${product.stock}.00 ${product.unit} in stock`,
        quantity: 1,
        unit: product.unit,
        price: product.price,
        incentive: 0,
        serviceStaff: defaultStaff,
        subtotal: product.price,
        image: product.image,
      };
      setCartItems((prev) => [...prev, newItem]);
    }
  };

  const handleAddToCartFromForm = (item: Omit<CartItem, 'id'>) => {
    const newItem: CartItem = {
      ...item,
      id: `cart-${Date.now()}-${Math.random()}`,
    };
    setCartItems((prev) => [...prev, newItem]);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const qty = Math.max(1, newQty);
          return {
            ...item,
            quantity: qty,
            subtotal: qty * item.price,
          };
        }
        return item;
      })
    );
  };

  const handleUpdateStaff = (id: string, staff: ServiceStaff) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, serviceStaff: staff } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetOrder = () => {
    if (confirm('Are you sure you want to clear the current cart?')) {
      setCartItems([]);
      setGlobalDiscount(0);
    }
  };

  const handleAddNewCustomer = (newCustomer: Customer) => {
    setCustomers((prev) => [...prev, newCustomer]);
    setSelectedCustomer(newCustomer);
  };

  const handleAddExpense = (expense: Expense) => {
    setExpenses((prev) => [expense, ...prev]);
    alert(`Expense "${expense.title}" of NPR ${expense.amount.toFixed(2)} recorded successfully.`);
  };

  const handleCompletePayment = (paymentDetails: {
    methods: Array<{ method: string; amount: number }>;
    totalPaid: number;
    change: number;
    invoiceNo: string;
  }) => {
    // Add to recent transactions
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      invoiceNo: paymentDetails.invoiceNo,
      date: new Date().toLocaleString([], {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: selectedCustomer.name,
      customerCode: selectedCustomer.code,
      itemsCount: totalItemsCount,
      totalAmount: finalTotal,
      paymentMethod: paymentDetails.methods.map((m) => m.method).join(' + '),
      status: paymentDetails.methods.some((m) => m.method.includes('Credit')) ? 'Credit' : 'Completed',
    };

    setTransactions((prev) => [newTx, ...prev]);
    // Reset Cart
    setCartItems([]);
    setGlobalDiscount(0);
  };

  const handleConfirmQuotation = () => {
    const invNo =
      quotationModalType === 'draft'
        ? `DFT-2026-${Math.floor(1000 + Math.random() * 9000)}`
        : quotationModalType === 'quotation'
        ? `QUO-2026-${Math.floor(1000 + Math.random() * 9000)}`
        : `CRD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      invoiceNo: invNo,
      date: new Date().toLocaleString(),
      customerName: selectedCustomer.name,
      customerCode: selectedCustomer.code,
      itemsCount: totalItemsCount,
      totalAmount: finalTotal,
      paymentMethod: quotationModalType === 'draft' ? 'Draft' : quotationModalType === 'quotation' ? 'Quotation' : 'Credit',
      status: quotationModalType === 'draft' ? 'Draft' : quotationModalType === 'quotation' ? 'Quotation' : 'Credit',
    };

    setTransactions((prev) => [newTx, ...prev]);
    alert(`${quotationModalType?.toUpperCase()} record saved with reference ${invNo}!`);
    if (quotationModalType !== 'quotation') {
      setCartItems([]);
      setGlobalDiscount(0);
    }
  };

  // Branch Location Header Title
  const branchTitle =
    currentModule === 'Mart'
      ? 'KUTUMBA SUPERMART - BANESHWOR OUTLET'
      : currentModule === 'Restaurant'
      ? 'KUTUMBA FINE DINING & LOUNGE'
      : currentModule === 'Hotel'
      ? 'KUTUMBA GRAND HOTEL & SUITES'
      : currentModule === 'Medicine Clinic'
      ? 'KUTUMBA MEDICARE & DENTAL CLINIC'
      : 'HNS-BNW - HAIR AND SHANTI BANESHWOR';

  return (
    <div className="h-screen w-full flex flex-col justify-between overflow-hidden bg-[#f1f5f9] text-gray-800">
      {/* Top Header Bar - Fixed in place without disappearing */}
      <div className="shrink-0 z-30">
        <Header
          locationName={branchTitle}
          onAddExpense={() => setIsAddExpenseOpen(true)}
          onLogout={onLogout}
          onResetOrder={handleResetOrder}
          onOpenShiftStaff={() => setIsShiftStaffOpen(true)}
          onOpenRegisterSummary={() => setIsRegisterSummaryOpen(true)}
        />
      </div>

      {/* Main POS Screen Content - Only middle content is scrollable */}
      <main className="flex-1 overflow-y-auto min-h-0 p-2.5 sm:p-3.5 max-w-[1700px] w-full mx-auto">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch min-h-full">
          {/* Left Column: Product / Service Catalog */}
          <ProductCatalog
            products={products}
            onSelectProduct={handleSelectCatalogProduct}
          />

          {/* Right Column: Billing & Cart Workspace */}
          <div className="w-full lg:w-[68%] xl:w-[70%] flex flex-col gap-3 justify-between">
            {/* Top Customer & Staff Row */}
            <div className="bg-white border border-[#dbe4f0] rounded-2xl p-3 shadow-2xs shrink-0">
              <CustomerSelector
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={setSelectedCustomer}
                onAddNewCustomer={() => setIsAddCustomerOpen(true)}
                staffList={staffList}
                selectedLeadStaff={selectedLeadStaff}
                onSelectLeadStaff={setSelectedLeadStaff}
                orderDate={orderDate}
                onOrderDateChange={setOrderDate}
              />
            </div>

            {/* Collapsible "ADD PRODUCT/SERVICE DETAILS" Section */}
            <div className="shrink-0">
              <AddProductForm
                products={products}
                staffList={staffList}
                onAddToCart={handleAddToCartFromForm}
                selectedProductToPrefill={prefillProduct}
                onClearPrefill={() => setPrefillProduct(null)}
              />
            </div>

            {/* Cart Table with Selected Items */}
            <div className="flex-1 flex flex-col min-h-[280px]">
              <CartTable
                items={cartItems}
                staffList={staffList}
                onUpdateQuantity={handleUpdateQuantity}
                onUpdateStaff={handleUpdateStaff}
                onRemoveItem={handleRemoveItem}
              />
            </div>

            {/* Cart Calculations Summary */}
            <div className="shrink-0">
              <CartSummary
                itemsCount={totalItemsCount}
                subtotal={rawSubtotal}
                discount={globalDiscount}
                onDiscountChange={setGlobalDiscount}
                roundOff={roundOff}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer Action Bar - Fixed in place without disappearing */}
      <div className="shrink-0 z-30">
        <PosFooter
          totalPayable={finalTotal}
          onOpenRecentTransactions={() => setIsRecentTxOpen(true)}
          onDraft={() => setQuotationModalType('draft')}
          onQuotation={() => setQuotationModalType('quotation')}
          onCreditSale={() => setQuotationModalType('credit')}
          onMultiplePay={() => setIsMultiplePayOpen(true)}
          onCancel={handleResetOrder}
        />
      </div>

      {/* Modals */}
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        onAddExpense={handleAddExpense}
      />

      <AddCustomerModal
        isOpen={isAddCustomerOpen}
        onClose={() => setIsAddCustomerOpen(false)}
        onAddCustomer={handleAddNewCustomer}
        nextCustomerNumber={customers.length + 80}
      />

      <RecentTransactionsModal
        isOpen={isRecentTxOpen}
        onClose={() => setIsRecentTxOpen(false)}
        transactions={transactions}
      />

      <MultiplePayModal
        isOpen={isMultiplePayOpen}
        onClose={() => setIsMultiplePayOpen(false)}
        totalPayable={finalTotal}
        customer={selectedCustomer}
        onCompletePayment={handleCompletePayment}
      />

      <ShiftStaffModal
        isOpen={isShiftStaffOpen}
        onClose={() => setIsShiftStaffOpen(false)}
        staffList={staffList}
        activeLeadStaff={selectedLeadStaff}
        onSelectLeadStaff={(st) => {
          setSelectedLeadStaff(st);
          setIsShiftStaffOpen(false);
        }}
      />

      <RegisterSummaryModal
        isOpen={isRegisterSummaryOpen}
        onClose={() => setIsRegisterSummaryOpen(false)}
        branchName={branchTitle}
      />

      {quotationModalType && (
        <QuotationModal
          isOpen={Boolean(quotationModalType)}
          onClose={() => setQuotationModalType(null)}
          type={quotationModalType}
          items={cartItems}
          customer={selectedCustomer}
          total={finalTotal}
          onConfirm={handleConfirmQuotation}
        />
      )}
    </div>
  );
};
