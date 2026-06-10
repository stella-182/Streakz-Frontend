import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface StaffNavbarProps {
  title: string;
  children?: React.ReactNode;
}

export default function StaffNavbar({ title, children }: StaffNavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const btnBase: React.CSSProperties = {
    padding: '7px 16px',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    border: 'none',
  };

  return (
    <div style={{
      background: '#8b0000',
      padding: '12px 28px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Left: back + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            ...btnBase,
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#f5e6d3',
          }}
        >
          ← Back
        </button>
        <h2 style={{ color: '#d4a017', margin: 0, fontSize: 18 }}>
          🍽 {title}
        </h2>
      </div>

      {/* Right: extra buttons + user + logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {children}
        {user && (
          <span style={{ color: '#f5e6d3', fontSize: 14, opacity: 0.85 }}>
            👤 {user.name}
          </span>
        )}
        <button
          onClick={() => { logout(); navigate('/login'); }}
          style={{
            ...btnBase,
            background: '#5a0000',
            border: '1px solid #d4a017',
            color: '#d4a017',
          }}
        >
          🔓 Logout
        </button>
      </div>
    </div>
  );
}
