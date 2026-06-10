import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getBMSales, getBMStaff } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import type { SalesReport, StaffUser } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function BMDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sales, setSales] = useState<SalesReport | null>(null);
  const [staff, setStaff] = useState<StaffUser[]>([]);

  useEffect(() => {
    getBMSales().then((r) => setSales(r.data));
    getBMStaff().then((r) => setStaff(r.data));
  }, []);

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Branch Manager" />

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>Branch Manager Dashboard</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Managing Branch ID: {user?.branchId}</p>

        <Link to="/bm/orders">
          <button style={{ marginBottom: 32 }}>📋 View Orders</button>
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, marginBottom: 40 }}>
          <div style={{
            background: '#2d1500',
            border: '1px solid #d4a017',
            borderRadius: 12,
            padding: 24,
          }}>
            <h3 style={{ marginBottom: 8 }}>💰 Total Revenue</h3>
            <p style={{ fontSize: 32, color: '#d4a017' }}>£{sales?.totalRevenue?.toFixed(2) ?? '0.00'}</p>
          </div>
          <div style={{
            background: '#2d1500',
            border: '1px solid #d4a017',
            borderRadius: 12,
            padding: 24,
          }}>
            <h3 style={{ marginBottom: 8 }}>🧾 Total Orders</h3>
            <p style={{ fontSize: 32, color: '#d4a017' }}>{sales?.orderCount ?? 0}</p>
          </div>
        </div>

        <h2 style={{ marginBottom: 16 }}>👥 Staff ({staff.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}