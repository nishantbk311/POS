import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { ProductItem, ServiceStaff, CartItem } from '../../types';

interface AddProductFormProps {
  products: ProductItem[];
  staffList: ServiceStaff[];
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  selectedProductToPrefill: ProductItem | null;
  onClearPrefill: () => void;
}

export const AddProductForm: React.FC<AddProductFormProps> = ({
  products,
  staffList,
  onAddToCart,
  selectedProductToPrefill,
  onClearPrefill,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  // Form State
  const [barcode, setBarcode] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [hsCode, setHsCode] = useState('');
  const [batchNo, setBatchNo] = useState('');
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [unit, setUnit] = useState('');
  const [quantity, setQuantity] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [discountType, setDiscountType] = useState<string>('');
  const [discount, setDiscount] = useState<number>(0);
  const [incentive, setIncentive] = useState<number>(0);

  // When a catalog card is clicked, prefill the form
  useEffect(() => {
    if (selectedProductToPrefill) {
      setSelectedProductId(selectedProductToPrefill.id);
      setBarcode(selectedProductToPrefill.barcode || '');
      setHsCode(selectedProductToPrefill.hsCode || '');
      setBatchNo(selectedProductToPrefill.batchNo || '');
      setUnit(selectedProductToPrefill.unit || 'Pcs');
      setPrice(selectedProductToPrefill.price || 0);
      setQuantity(1);
      onClearPrefill();
    }
  }, [selectedProductToPrefill, onClearPrefill]);

  const handleProductChange = (prodId: string) => {
    setSelectedProductId(prodId);
    const prod = products.find((p) => p.id === prodId);
    if (prod) {
      setBarcode(prod.barcode || '');
      setHsCode(prod.hsCode || '');
      setBatchNo(prod.batchNo || '');
      setUnit(prod.unit || 'Pcs');
      setPrice(prod.price || 0);
      setQuantity(1);
    } else {
      setBarcode('');
      setHsCode('');
      setBatchNo('');
      setUnit('');
      setPrice(0);
      setQuantity(0);
    }
  };

  // Barcode quick search
  const handleBarcodeChange = (val: string) => {
    setBarcode(val);
    const match = products.find((p) => p.barcode === val);
    if (match) {
      handleProductChange(match.id);
    }
  };

  // Calculate total
  const rawSubtotal = quantity * price;
  let discountAmount = 0;
  if (discountType === 'percentage') {
    discountAmount = (rawSubtotal * (discount || 0)) / 100;
  } else if (discountType === 'fixed') {
    discountAmount = discount || 0;
  }
  const calculatedTotal = Math.max(0, rawSubtotal - discountAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === selectedProductId);
    const assignedStaff = staffList.find((s) => s.id === selectedStaffId);

    const newItemName = prod ? prod.name : barcode ? `Product (${barcode})` : 'Custom Item';
    const newItemCode = prod ? prod.code : 'CUSTOM';
    const isService = prod ? prod.type === 'service' : false;

    onAddToCart({
      productId: prod?.id || `cust-${Date.now()}`,
      name: newItemName,
      code: newItemCode,
      brand: prod?.brand || 'Generic',
      type: isService ? 'service' : 'product',
      stockInfo: isService ? 'SERVICE (HNS)' : `${prod?.stock || 10}.00 ${unit || 'Btl'} in stock`,
      quantity: quantity > 0 ? quantity : 1,
      unit: unit || 'Pcs',
      price: price > 0 ? price : 0,
      discountType: discountType as 'fixed' | 'percentage' | undefined,
      discountValue: discount,
      incentive: incentive,
      serviceStaff: assignedStaff,
      subtotal: calculatedTotal > 0 ? calculatedTotal : price * (quantity > 0 ? quantity : 1),
      image: prod?.image,
    });

    // Reset fields after adding
    setSelectedProductId('');
    setBarcode('');
    setHsCode('');
    setBatchNo('');
    setSelectedStaffId('');
    setUnit('');
    setQuantity(0);
    setPrice(0);
    setDiscountType('');
    setDiscount(0);
    setIncentive(0);
  };

  return (
    <div className="w-full bg-white border border-[#dbe4f0] rounded-2xl p-3 sm:p-4 shadow-2xs">
      {/* Form Header with Collapsible Trigger */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between cursor-pointer select-none pb-2"
      >
        <h2 className="text-xs font-bold text-[#3b3dbf] tracking-wider uppercase">
          ADD PRODUCT/SERVICE DETAILS
        </h2>
        <button
          type="button"
          className="text-gray-500 hover:text-gray-700 p-0.5 rounded focus:outline-none"
        >
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isOpen && (
        <form onSubmit={handleSubmit} className="mt-2 space-y-3">
          {/* Row 1: BARCODE | PRODUCT/SERVICE | HS CODE | BATCH NO. | SERVICE STAFF */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {/* Barcode */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                BARCODE
              </label>
              <input
                type="text"
                value={barcode}
                onChange={(e) => handleBarcodeChange(e.target.value)}
                placeholder="E.g 75968375783"
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Product / Service */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                PRODUCT/SERVICE
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400 truncate"
              >
                <option value="">Select Product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.code})
                  </option>
                ))}
              </select>
            </div>

            {/* HS Code */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                HS CODE
              </label>
              <input
                type="text"
                value={hsCode}
                onChange={(e) => setHsCode(e.target.value)}
                placeholder="E.g: XYLWGD"
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Batch No */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                BATCH NO.
              </label>
              <input
                type="text"
                value={batchNo}
                onChange={(e) => setBatchNo(e.target.value)}
                placeholder="E.g: 2TTEB-2078"
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Service Staff */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                SERVICE STAFF
              </label>
              <select
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400 truncate"
              >
                <option value="">- Select Service -</option>
                {staffList.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: UNITS | QUANTITY | PRICE | DISCOUNT TYPE | DISCOUNT */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {/* Units */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                UNITS
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">- Select Unit -</option>
                <option value="Jar">Jar</option>
                <option value="Btl">Btl</option>
                <option value="Box">Box</option>
                <option value="Service">Service</option>
                <option value="Pcs">Pcs</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                QUANTITY
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                PRICE
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Discount Type */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                DISCOUNT TYPE
              </label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">None</option>
                <option value="fixed">Fixed</option>
                <option value="percentage">Percentage (%)</option>
              </select>
            </div>

            {/* Discount Value */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                DISCOUNT
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={discount}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Row 3: INCENTIVE | TOTAL AMOUNT | Add Button */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end pt-1">
            {/* Incentive */}
            <div className="sm:col-span-4 lg:col-span-3">
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                INCENTIVE
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={incentive}
                onChange={(e) => setIncentive(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            {/* Total Amount */}
            <div className="sm:col-span-4 lg:col-span-3">
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                TOTAL AMOUNT
              </label>
              <input
                type="text"
                readOnly
                value={calculatedTotal.toFixed(2)}
                className="w-full px-2.5 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 font-semibold focus:outline-none cursor-not-allowed"
              />
            </div>

            {/* Add Button */}
            <div className="sm:col-span-4 lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2 px-4 bg-[#059669] hover:bg-[#047857] active:bg-[#065f46] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
