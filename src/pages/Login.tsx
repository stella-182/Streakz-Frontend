import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getBranches } from '../api/api';
import type { Role, Branch } from '../types';

const ROLE_HOME: Record<Role, string> = {
  ADMIN: '/admin',
  HQ_MANAGER: '/hm',
  BRANCH_MANAGER: '/bm',
  CHEF: '/chef/orders',
  CASHIER: '/cashier',
  WAITER: '/waiter/tables',
};

// Roles that require a branch selection
const BRANCH_ROLES = ['waiter', 'chef', 'cashier', 'bm'];

function needsBranch(email: string) {
  const prefix = email.split('@')[0]?.toLowerCase();
  return BRANCH_ROLES.includes(prefix);
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [branchId, setBranchId] = useState<number | ''>('');
  const [branches, setBranches] = useState<Branch[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getBranches().then((r) => setBranches(r.data)).catch(() => {});
  }, []);

  const showBranch = needsBranch(email);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (showBranch && !branchId) {
      setError('Please select your branch');
      return;
    }
    try {
      const user = await login(email, password, branchId || null);
      navigate(ROLE_HOME[user.role] ?? '/');
    } catch {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#1a0a00',
    }}>
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'absolute',
          top: 24,
          left: 24,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#f5e6d3',
          padding: '8px 18px',
          borderRadius: 6,
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        ← Back
      </button>

      <div style={{
        background: '#2d1500',
        padding: 48,
        borderRadius: 16,
        border: '1px solid #d4a017',
        width: 400,
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: 8 }}>🍽 STREAKZ RESTAURANT</h1>
        <p style={{ textAlign: 'center', color: '#9e7e5e', marginBottom: 32 }}>Staff Portal</p>

        {error && (
          <p style={{
            background: '#8b0000',
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
            textAlign: 'center',
          }}>{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, color: '#d4a017' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              required
              style={{ width: '100%' }}
              placeholder="e.g. waiter@streakz.co.uk"
            />
          </div>

          {showBranch && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 8, color: '#d4a017' }}>Branch</label>
              <select
                value={branchId}
                onChange={(e) => setBranchId(Number(e.target.value))}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: '#1a0a00',
                  border: '1px solid #3d2500',
                  borderRadius: 6,
                  color: '#f5e6d3',
                  fontSize: 14,
                }}
              >
                <option value="">— Select your branch —</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          )}

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', marginBottom: 8, color: '#d4a017' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%' }}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: 14, fontSize: 16 }}>
            Login
          </button>
        </form>

        <div style={{
          marginTop: 24,
          padding: '16px',
          background: '#1a0a00',
          borderRadius: 8,
          fontSize: 12,
          color: '#7a5a3a',
          lineHeight: 1.8,
        }}>
          <strong style={{ color: '#d4a017' }}>Staff credentials (all use Password123!)</strong><br />
          waiter@streakz.co.uk + select branch<br />
          chef@streakz.co.uk + select branch<br />
          cashier@streakz.co.uk + select branch<br />
          bm@streakz.co.uk + select branch<br />
          hq.manager@streakz.co.uk<br />
          admin@streakz.co.uk
        </div>
      </div>
    </div>
  );
}
