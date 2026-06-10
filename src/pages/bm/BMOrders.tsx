import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBMOrders } from '../../api/api';
import type { Order } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function BMOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => { getBMOrders().then((r) => setOrders(r.data)); }, []);

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Branch Manager" />
      <div style={{ padding: 24 }}>
      <h2>Branch Orders</h2>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
        <thead>
          <tr><th>Order ID</th><th>Table</th><th>Status</th><th>Items</th><th>Date</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>Table {o.table?.number}</td>
              <td>{o.status}</td>
              <td>{o.orderItems?.map((i) => `${i.menuItem?.name} x${i.quantity}`).join(', ')}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}