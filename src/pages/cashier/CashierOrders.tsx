import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCashierOrders, generateReceipt, getReceiptPDFUrl } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import type { Order, Receipt } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function CashierOrders() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const load = () => getCashierOrders().then((r) => setOrders(r.data));
  useEffect(() => { load(); }, []);

  const handlePay = async (orderId: number) => {
    const res = await generateReceipt(orderId);
    setReceipt(res.data.receipt);
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Cashier" />

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>Payment Counter</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Process payments and generate receipts</p>

        {receipt && (
          <div style={{
            background: '#2d1500',
            border: '2px solid #d4a017',
            borderRadius: 12,
            padding: 24,
            marginBottom: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div>
              <h3 style={{ marginBottom: 4 }}>✅ Receipt #{receipt.id} Generated</h3>
              <p style={{ color: '#9e7e5e' }}>Total: <span style={{ color: '#d4a017', fontSize: 20 }}>£{receipt.grandTotal?.toFixed(2)}</span></p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href={getReceiptPDFUrl(receipt.orderId)} target="_blank" rel="noreferrer">
                <button>📄 View PDF</button>
              </a>
              <button onClick={() => setReceipt(null)} style={{ background: '#3d2500' }}>Dismiss</button>
            </div>
          </div>
        )}

        {orders.length === 0 && (
          <div style={{
            background: '#2d1500',
            border: '1px solid #d4a017',
            borderRadius: 12,
            padding: 32,
            textAlign: 'center',
          }}>
            <p style={{ fontSize: 18, color: '#9e7e5e' }}>No orders ready for payment</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          {orders.map((o) => (
            <div key={o.id} style={{
              background: '#2d1500',
              border: '1px solid #d4a017',
              borderRadius: 12,
              padding: 24,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <h3>Table {o.table?.number}</h3>
                <span style={{
                  background: '#8b0000',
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
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}>
                    <span>{i.menuItem?.name} × {i.quantity}</span>
                    <span style={{ color: '#d4a017' }}>£{(i.price * i.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => handlePay(o.id)} style={{ width: '100%', background: '#2d6a2d' }}>
                💳 Generate Receipt
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}