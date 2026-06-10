export type Role =
  | 'ADMIN'
  | 'HQ_MANAGER'
  | 'BRANCH_MANAGER'
  | 'CHEF'
  | 'CASHIER'
  | 'WAITER';

export type OrderStatus = 'PENDING' | 'PREPARING' | 'READY' | 'DELIVERED' | 'PAID';

export interface AuthUser {
  id: number;
  name: string;
  role: Role;
  branchId: number | null;
}

export interface Branch {
  id: number;
  name: string;
  city: string;
  address: string;
  _count?: { orders: number; users: number };
}

export interface MenuItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: string;
  isAvailable: boolean;
  imageUrl: string | null;
  branchId: number | null;
}

export interface Promotion {
  id: number;
  title: string;
  description: string;
  discount: number;
  startDate: string;
  endDate: string;
}

export interface Table {
  id: number;
  number: number;
  seats: number;
  branchId: number;
  orders?: Order[];
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  menuItem: MenuItem;
}

export interface Order {
  id: number;
  status: OrderStatus;
  totalPrice: number;
  branchId: number;
  tableId: number;
  createdAt: string;
  table?: Table;
  branch?: Branch;
  orderItems?: OrderItem[];
  receipt?: Receipt;
}

export interface Receipt {
  id: number;
  orderId: number;
  total: number;
  tax: number;
  grandTotal: number;
  issuedAt: string;
}

export interface StaffUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  branchId: number | null;
  branch?: Branch;
}

export interface SalesReport {
  totalRevenue: number;
  orderCount: number;
  orders: Order[];
  branchId?: number;
}

export interface BranchPerformance {
  branch: Branch;
  totalOrders: number;
  totalRevenue: number;
}