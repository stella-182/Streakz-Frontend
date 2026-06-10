import { useEffect, useState, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { getHMSales, getBranches } from '../../api/api';
import type { Branch, SalesReport } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

interface Filters { branchId: string; startDate: string; endDate: string; }

export default function HMSales() {
  const [data, setData] = useState<SalesReport | null>(null);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [filters, setFilters] = useState<Filters>({ branchId: '', startDate: '', endDate: '' });

  useEffect(() => {
    getBranches().then((r) => setBranches(r.data));
    getHMSales().then((r) => setData(r.data));
  }, []);

  const applyFilter = () => {
    getHMSales({
      branchId: filters.branchId ? parseInt(filters.branchId) : undefined,
      startDate: filters.startDate || undefined,
      endDate: filters.endDate || undefined,
    }).then((r) => setData(r.data));
  };

  const update = (key: keyof Filters) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFilters((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — HQ Manager" />
      <div style={{ padding: 24 }}>
      <h2>Sales Report</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <select value={filters.branchId} onChange={update('branchId')}>
          <option value="">All Branches</option>
          {branches.map((b) => <option key={b.id} value={b.id}>{b.name} – {b.city}</option>)}
        </select>
        <input type="date" value={filters.startDate} onChange={update('startDate')} />
        <input type="date" value={filters.endDate} onChange={update('endDate')} />
        <button onClick={applyFilter}>Filter</button>
      </div>
      {data && (
        <>
          <p><strong>Total Revenue:</strong> £{data.totalRevenue?.toFixed(2)}</p>
          <p><strong>Order Count:</strong> {data.orderCount}</p>
          <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
            <thead><tr><th>Order ID</th><th>Branch</th><th>Total</th><th>Date</th></tr></thead>
            <tbody>
              {data.orders?.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td><td>{o.branch?.name}</td>
                  <td>£{o.totalPrice?.toFixed(2)}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      </div>
    </div>
  );
}