export interface ProductItem {
  id: string;
  name: string;
  code: string;
  category: string;
  brand: string;
  type: 'product' | 'service';
  stock: number;
  unit: string;
  price: number;
  barcode?: string;
  hsCode?: string;
  batchNo?: string;
  image?: string;
}

export interface ServiceStaff {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  mobile: string;
  email?: string;
  dueAmount?: number;
  address?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  code: string;
  brand?: string;
  type: 'product' | 'service';
  stockInfo?: string;
  quantity: number;
  unit: string;
  price: number;
  discountType?: 'fixed' | 'percentage';
  discountValue?: number;
  incentive: number;
  serviceStaff?: ServiceStaff;
  subtotal: number;
  image?: string;
}

export interface Transaction {
  id: string;
  invoiceNo: string;
  date: string;
  customerName: string;
  customerCode: string;
  itemsCount: number;
  totalAmount: number;
  paymentMethod: string;
  status: 'Completed' | 'Draft' | 'Quotation' | 'Credit';
}

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  paidBy: string;
  remarks?: string;
}
