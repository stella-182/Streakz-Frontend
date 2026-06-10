import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWaiterTables } from '../../api/api';
import type { Table, OrderStatus } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

const STATUS_COLOR: Partial<Record<OrderStatus, string>> = {
  PENDING: '#8b6000',
  PREPARING: '#8b4500',
  READY: '#2d6a2d',
  DELIVERED: '#1a3a6a',
};

const STATUS_LABEL: Partial<Record<OrderStatus, string>> = {
  PENDING: '⏳ Pending',
  PREPARING: '🔥 Preparing',
  READY: '✅ Ready',
  DELIVERED: '🚀 Delivered',
};

export default function WaiterTables() {
  const [tables, setTables] = useState<Table[]>([]);
  useEffect(() => { getWaiterTables().then((r) => setTables(r.data)); }, []);

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Waiter">
        <Link to="/waiter/orders">
          <button style={{ padding: '7px 16px', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}>➕ New Order</button>
        </Link>
      </StaffNavbar>

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>My Tables</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Overview of all tables in your branch</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {tables.map((t) => {
            const activeOrder = t.orders?.[0];
            return (
              <div key={t.id} style={{
                background: activeOrder ? STATUS_COLOR[activeOrder.status] ?? '#2d1500' : '#2d1500',
                border: `2px solid ${activeOrder ? '#d4a017' : '#3d2500'}`,
                borderRadius: 12,
                padding: 24,
                textAlign: 'center',
              }}>
                <h2 style={{ fontSize: 28, marginBottom: 4 }}>Table {t.number}</h2>
                <p style={{ color: '#9e7e5e', marginBottom: 12 }}>👥 {t.seats} seats</p>
                {activeOrder ? (
                  <>
                    <p style={{ fontSize: 12, color: '#9e7e5e', marginBottom: 8 }}>Order #{activeOrder.id}</p>
                    <span style={{
                      background: '#1a0a00',
                      padding: '6px 16px',
                      borderRadius: 20,
                      fontSize: 12,
                    }}>{STATUS_LABEL[activeOrder.status]}</span>
                  </>
                ) : (
                  <span style={{
                    background: '#1a0a00',
                    padding: '6px 16px',
                    borderRadius: 20,
                    fontSize: 12,
                    color: '#9e7e5e',
                  }}>Available</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}