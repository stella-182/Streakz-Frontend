import axios from 'axios';
import type {
  Branch, MenuItem, Promotion, Order, Receipt, Table,
  StaffUser, SalesReport, BranchPerformance, Role, OrderStatus, AuthUser,
} from '../types';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : 'http://localhost:3000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const login = (data: { email: string; password: string; branchId?: number | null }) =>
  API.post<{ token: string; user: AuthUser }>('/auth/login', data);

// Open
export const getPublicMenu = () => API.get<MenuItem[]>('/open/menu');
export const getPublicMenuByBranch = (id: number) => API.get<MenuItem[]>(`/open/menu/${id}`);
export const getPromotions = () => API.get<Promotion[]>('/open/promotions');
export const getBranches = () => API.get<Branch[]>('/open/branches');
export const getTablesByBranch = (branchId: number) => API.get<Table[]>(`/open/tables/${branchId}`);
export const placePublicOrder = (data: {
  branchId: number;
  tableNumber?: number | null;
  items: { menuItemId: number; quantity: number }[];
}) => API.post<{ message: string; order: Order }>('/open/order', data);

// Admin
export const getUsers = () => API.get<StaffUser[]>('/admin/users');
export const createUser = (data: {
  name: string; email: string; password: string; role: Role; branchId?: number;
}) => API.post<StaffUser>('/admin/users', data);
export const updateUser = (id: number, data: { role: Role; branchId?: number | null }) =>
  API.put<StaffUser>(`/admin/users/${id}`, data);
export const deleteUser = (id: number) => API.delete(`/admin/users/${id}`);
export const getAdminBranches = () => API.get<Branch[]>('/admin/branches');
export const createBranch = (data: { name: string; city: string; address: string }) =>
  API.post<Branch>('/admin/branches', data);
export const updateBranch = (id: number, data: { name: string; city: string; address: string }) =>
  API.put<Branch>(`/admin/branches/${id}`, data);
export const deleteBranch = (id: number) => API.delete(`/admin/branches/${id}`);

// HQ Manager
export const getHMBranches = () => API.get<Branch[]>('/hm/branches');
export const getHMSales = (params?: { branchId?: number; startDate?: string; endDate?: string }) =>
  API.get<SalesReport>('/hm/sales', { params });
export const getHMCustomers = (params?: { branchId?: number }) =>
  API.get<Order[]>('/hm/customers', { params });
export const getHMPerformance = () => API.get<BranchPerformance[]>('/hm/performance');
export const getHMUsers = (params?: { branchId?: number }) =>
  API.get<StaffUser[]>('/hm/users', { params });

// Branch Manager
export const getBMSales = (params?: { startDate?: string; endDate?: string }) =>
  API.get<SalesReport>('/bm/sales', { params });
export const getBMOrders = () => API.get<Order[]>('/bm/orders');
export const getBMStaff = () => API.get<StaffUser[]>('/bm/staff');
export const getBMMenu = () => API.get<MenuItem[]>('/bm/menu');
export const getBMTables = () => API.get<Table[]>('/bm/tables');

// Chef
export const getChefOrders = () => API.get<Order[]>('/chef/orders');
export const updateOrderStatus = (id: number, status: OrderStatus) =>
  API.put<Order>(`/chef/orders/${id}/status`, { status });
export const getChefMenu = () => API.get<MenuItem[]>('/chef/menu');
export const createMenuItem = (data: {
  name: string; description?: string; price: number; category: string;
}) => API.post<MenuItem>('/chef/menu', data);
export const updateMenuItem = (id: number, data: Partial<MenuItem>) =>
  API.put<MenuItem>(`/chef/menu/${id}`, data);
export const deleteMenuItem = (id: number) => API.delete(`/chef/menu/${id}`);

// Cashier
export const getCashierOrders = () => API.get<Order[]>('/cashier/orders');
export const generateReceipt = (orderId: number) =>
  API.post<{ receipt: Receipt; order: Order }>(`/cashier/receipt/${orderId}`);
export const getReceiptPDFUrl = (orderId: number): string => {
  const base = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
  const token = localStorage.getItem('token');
  return `${base}/api/cashier/receipt/${orderId}/pdf?token=${token}`;
};

// Waiter
export const getWaiterTables = () => API.get<Table[]>('/waiter/tables');
export const getWaiterOrders = () => API.get<Order[]>('/waiter/orders');
export const createOrder = (data: {
  tableId: number;
  items: { menuItemId: number; quantity: number }[];
}) => API.post<Order>('/waiter/orders', data);
export const markDelivered = (id: number) =>
  API.put<Order>(`/waiter/orders/${id}/delivered`);