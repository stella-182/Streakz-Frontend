import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getChefOrders, updateOrderStatus } from '../../api/api';
import type { Order, OrderStatus } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function ChefOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const load = () => getChefOrders().then((r) => setOrders(r.data));
  useEffect(() => { load(); }, []);

  const handleStatus = async (id: number, status: OrderStatus) => {
    await updateOrderStatus(id, status);
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Kitchen">
        <Link to="/chef/menu">
          <button style={{ padding: '7px 16px', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}>📝 Edit Menu</button>
        </Link>
      </StaffNavbar>

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>Kitchen Orders</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Manage and update incoming orders</p>

        {orders.length === 0 && (
          <div style={{
            background: '#2d1500',
            border: '1px solid #d4a017',
            borderRadius: 12,
            padding: 32,
            textAlign: 'center',
          }}>
            <p style={{ fontSize: 18, color: '#9e7e5e' }}>No pending orders right now</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {orders.map((o) => (
            <div key={o.id} style={{
              background: '#2d1500',
              border: `2px solid ${o.status === 'PREPARING' ? '#d4a017' : '#8b0000'}`,
              borderRadius: 12,
              padding: 24,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <h3>Table {o.table?.number}</h3>
                <span style={{
                  background: o.status === 'PREPARING' ? '#d4a017' : '#8b0000',
                  color: o.status === 'PREPARING' ? '#1a0a00' : '#f5e6d3',
                  padding: '4px 12px',
                  borderRadius: 20,
                  fontSize: 12,
                }}>{o.status}</span>
              </div>
              <p style={{ color: '#9e7e5e', fontSize: 12, marginBottom: 12 }}>Order #{o.id}</p>
              <ul style={{ listStyle: 'none', marginBottom: 16 }}>
                {o.orderItems?.map((i) => (
                  <li key={i.id} style={{
                    padding: '6px 0',
                    borderBottom: '1px solid #3d2500',
                    color: '#f5e6d3',
                  }}>
                    {i.menuItem?.name} × {i.quantity}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 8 }}>
                {o.status === 'PENDING' && (
                  <button onClick={() => handleStatus(o.id, 'PREPARING')}
                    style={{ flex: 1 }}>
                    🔥 Start Preparing
                  </button>
                )}
                {o.status === 'PREPARING' && (
                  <button onClick={() => handleStatus(o.id, 'READY')}
                    style={{ flex: 1, background: '#2d6a2d' }}>
                    ✅ Mark Ready
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}