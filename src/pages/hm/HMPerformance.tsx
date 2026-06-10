import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHMPerformance } from '../../api/api';
import type { BranchPerformance } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

export default function HMPerformance() {
  const [data, setData] = useState<BranchPerformance[]>([]);

  useEffect(() => { getHMPerformance().then((r) => setData(r.data)); }, []);

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — HQ Manager" />
      <div style={{ padding: 24 }}>
      <h2>Branch Performance</h2>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
        <thead><tr><th>Branch</th><th>City</th><th>Total Orders</th><th>Total Revenue</th></tr></thead>
        <tbody>
          {data.map(({ branch, totalOrders, totalRevenue }) => (
            <tr key={branch.id}>
              <td>{branch.name}</td><td>{branch.city}</td>
              <td>{totalOrders}</td><td>£{totalRevenue.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}