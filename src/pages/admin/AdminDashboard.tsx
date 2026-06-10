import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StaffNavbar from '../../components/StaffNavbar';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Admin" />

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>Admin Dashboard</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 40 }}>Manage your restaurant system</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          <Link to="/admin/users" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#2d1500',
              border: '1px solid #d4a017',
              borderRadius: 12,
              padding: 32,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}>
              <h2 style={{ marginBottom: 12 }}>👥 Manage Users</h2>
              <p style={{ color: '#9e7e5e' }}>Create, update and delete staff accounts and assign roles</p>
            </div>
          </Link>

          <Link to="/admin/branches" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#2d1500',
              border: '1px solid #d4a017',
              borderRadius: 12,
              padding: 32,
              cursor: 'pointer',
            }}>
              <h2 style={{ marginBottom: 12 }}>🏪 Manage Branches</h2>
              <p style={{ color: '#9e7e5e' }}>Add, edit and manage all restaurant branches</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}