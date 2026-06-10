import { useEffect, useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getWaiterOrders, getWaiterTables, getPublicMenuByBranch, createOrder, markDelivered } from '../../api/api';
import type { Order, Table, MenuItem } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';
import { useAuth } from '../../context/AuthContext';

interface NewOrder { tableId: string; items: { menuItemId: number; quantity: number }[]; }

export default function WaiterOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<Table[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [newOrder, setNewOrder] = useState<NewOrder>({ tableId: '', items: [] });

  const load = () => getWaiterOrders().then((r) => setOrders(r.data));
  useEffect(() => {
    load();
    getWaiterTables().then((r) => {
      // Exclude table 0 (online orders virtual slot) from waiter table list
      setTables(r.data.filter((t: Table) => t.number !== 0));
    });
    if (user?.branchId) {
      getPublicMenuByBranch(user.branchId).then((r) => setMenu(r.data));
    }
  }, [user?.branchId]);

  const addItem = (menuItemId: number) => {
    setNewOrder((prev) => {
      const existing = prev.items.find((i) => i.menuItemId === menuItemId);
      if (existing) {
        return { ...prev, items: prev.items.map((i) => i.menuItemId === menuItemId ? { ...i, quantity: i.quantity + 1 } : i) };
      }
      return { ...prev, items: [...prev.items, { menuItemId, quantity: 1 }] };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await createOrder({ tableId: parseInt(newOrder.tableId), items: newOrder.items });
    setNewOrder({ tableId: '', items: [] });
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Waiter">
        <Link to="/waiter/tables">
          <button style={{ padding: '7px 16px', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}>🪑 View Tables</button>
        </Link>
      </StaffNavbar>

      <div style={{ padding: '40px 60px' }}>
        <h1 style={{ marginBottom: 8 }}>Place New Order</h1>
        <p style={{ color: '#9e7e5e', marginBottom: 32 }}>Select a table and add items</p>

        <div style={{
          background: '#2d1500',
          border: '1px solid #d4a017',
          borderRadius: 12,
          padding: 32,
          marginBottom: 40,
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 24 }}>
              <label style={{ color: '#d4a017', display: 'block', marginBottom: 8 }}>Select Table</label>
              <select value={newOrder.tableId} onChange={(e) => setNewOrder({ ...newOrder, tableId: e.target.value })} required>
                <option value="">Choose a table</option>
                {tables.map((t) => <option key={t.id} value={t.id}>Table {t.number} ({t.seats} seats)</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ color: '#d4a017', display: 'block', marginBottom: 16 }}>Menu Items</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {menu.map((item) => {
                  const inOrder = newOrder.items.find((i) => i.menuItemId === item.id);
                  return (
                    <button key={item.id} type="button" onClick={() => addItem(item.id)}
                      style={{
                        background: inOrder ? '#2d6a2d' : '#3d2500',
                        border: `1px solid ${inOrder ? '#d4a017' : '#5d3500'}`,
                        borderRadius: 8,
                        padding: 12,
                        textAlign: 'left',
                      }}>
                      <p style={{ fontWeight: 'bold', marginBottom: 4 }}>{item.name}</p>
                      <p style={{ color: '#d4a017', fontSize: 14 }}>£{item.price.toFixed(2)}</p>
                      {inOrder && <p style={{ color: '#f5e6d3', fontSize: 12 }}>× {inOrder.quantity}</p>}
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit"
              disabled={!newOrder.tableId || newOrder.items.length === 0}
              style={{ padding: '14px 32px', fontSize: 16, width: '100%' }}>
              ✅ Submit Order
            </button>
          </form>
        </div>

        <h2 style={{ marginBottom: 16 }}>Active Orders</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Table</th>
              <th>Status</th>
              <th>Items</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>Table {o.table?.number}</td>
                <td style={{ color: o.status === 'READY' ? '#d4a017' : '#f5e6d3', fontWeight: o.status === 'READY' ? 'bold' : 'normal' }}>
                  {o.status}
                </td>
                <td>{o.orderItems?.map((i) => `${i.menuItem?.name} x${i.quantity}`).join(', ')}</td>
                <td>
                  {o.status === 'READY' && (
                    <button onClick={async () => { await markDelivered(o.id); load(); }}
                      style={{ background: '#1a3a6a' }}>
                      🚀 Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={5} style={{ textAlign: 'center', color: '#9e7e5e' }}>No active orders</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}