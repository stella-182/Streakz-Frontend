import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getHMBranches } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import type { Branch } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function HMDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [branches, setBranches] = useState<Branch[]>([]);

  useEffect(() => { getHMBranches().then((r) => setBranches(r.data)); }, []);

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — HQ Manager" />

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>HQ Manager Dashboard</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Monitor all branches performance</p>

        <div style={{ display: 'flex', gap: 16, marginBottom: 40 }}>
          <Link to="/hm/sales">
            <button>📊 Sales Report</button>
          </Link>
          <Link to="/hm/performance">
            <button>🏆 Branch Performance</button>
          </Link>
        </div>

        <h2 style={{ marginBottom: 16 }}>All Branches ({branches.length})</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>City</th>
              <th>Total Orders</th>
              <th>Total Staff</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.name}</td>
                <td>{b.city}</td>
                <td>{b._count?.orders ?? 0}</td>
                <td>{b._count?.users ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}