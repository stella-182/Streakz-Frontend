import { useEffect, useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getAdminBranches, createBranch, updateBranch, deleteBranch } from '../../api/api';
import type { Branch } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

interface BranchForm { name: string; city: string; address: string; }

export default function ManageBranches() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState<BranchForm>({ name: '', city: '', address: '' });
  const [editId, setEditId] = useState<number | null>(null);

  const load = () => getAdminBranches().then((r) => setBranches(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editId !== null) await updateBranch(editId, form);
    else await createBranch(form);
    setForm({ name: '', city: '', address: '' });
    setEditId(null);
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Admin" />
      <div style={{ padding: 24 }}>
      <h2>Manage Branches</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <input placeholder="Branch Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
        <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
        <button type="submit">{editId !== null ? 'Update' : 'Add Branch'}</button>
        {editId !== null && <button type="button" onClick={() => { setEditId(null); setForm({ name: '', city: '', address: '' }); }}>Cancel</button>}
      </form>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>#</th><th>Name</th><th>City</th><th>Address</th><th>Actions</th></tr></thead>
        <tbody>
          {branches.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td><td>{b.name}</td><td>{b.city}</td><td>{b.address}</td>
              <td>
                <button onClick={() => { setEditId(b.id); setForm({ name: b.name, city: b.city, address: b.address }); }}>Edit</button>{' '}
                <button onClick={async () => { await deleteBranch(b.id); load(); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}