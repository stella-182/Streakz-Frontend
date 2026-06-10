import { useEffect, useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getUsers, createUser, updateUser, deleteUser, getAdminBranches } from '../../api/api';
import type { StaffUser, Branch, Role } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

const ROLES: Role[] = ['ADMIN', 'HQ_MANAGER', 'BRANCH_MANAGER', 'CHEF', 'CASHIER', 'WAITER'];

interface UserForm {
  name: string; email: string; password: string; role: Role; branchId: string;
}

export default function ManageUsers() {
  const [users, setUsers] = useState<StaffUser[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState<UserForm>({ name: '', email: '', password: '', role: 'WAITER', branchId: '' });
  const [editId, setEditId] = useState<number | null>(null);

  const load = () => {
    getUsers().then((r) => setUsers(r.data));
    getAdminBranches().then((r) => setBranches(r.data));
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const branchId = form.branchId ? parseInt(form.branchId) : undefined;
    if (editId !== null) {
      await updateUser(editId, { role: form.role, branchId: branchId ?? null });
    } else {
      await createUser({ name: form.name, email: form.email, password: form.password, role: form.role, branchId });
    }
    setForm({ name: '', email: '', password: '', role: 'WAITER', branchId: '' });
    setEditId(null);
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Admin" />
      <div style={{ padding: 24 }}>
      <h2>Manage Users</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {editId === null && (
          <>
            <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </>
        )}
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <select value={form.branchId} onChange={(e) => setForm({ ...form, branchId: e.target.value })}>
          <option value="">No Branch</option>
          {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <button type="submit">{editId !== null ? 'Update User' : 'Create User'}</button>
        {editId !== null && <button type="button" onClick={() => setEditId(null)}>Cancel</button>}
      </form>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Branch ID</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.branchId ?? '—'}</td>
              <td>
                <button onClick={() => { setEditId(u.id); setForm({ ...form, role: u.role, branchId: u.branchId?.toString() ?? '' }); }}>Edit</button>{' '}
                <button onClick={async () => { await deleteUser(u.id); load(); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}