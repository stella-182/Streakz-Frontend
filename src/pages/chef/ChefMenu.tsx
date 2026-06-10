import { useEffect, useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getChefMenu, createMenuItem, updateMenuItem, deleteMenuItem } from '../../api/api';
import type { MenuItem } from '../../types';
import StaffNavbar from '../../components/StaffNavbar';

interface MenuForm { name: string; description: string; price: string; category: string; }

export default function ChefMenu() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [form, setForm] = useState<MenuForm>({ name: '', description: '', price: '', category: '' });
  const [editId, setEditId] = useState<number | null>(null);

  const load = () => getChefMenu().then((r) => setMenu(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const data = { ...form, price: parseFloat(form.price) };
    if (editId !== null) await updateMenuItem(editId, data);
    else await createMenuItem(data);
    setForm({ name: '', description: '', price: '', category: '' });
    setEditId(null);
    load();
  };

  return (
    <div>
      <StaffNavbar title="STREAKZ RESTAURANT — Kitchen" />
      <div style={{ padding: 24 }}>
      <h2>Manage Menu</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Price (£)" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        <button type="submit">{editId !== null ? 'Update' : 'Add Item'}</button>
        {editId !== null && (
          <button type="button" onClick={() => { setEditId(null); setForm({ name: '', description: '', price: '', category: '' }); }}>
            Cancel
          </button>
        )}
      </form>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Available</th><th>Actions</th></tr></thead>
        <tbody>
          {menu.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td><td>{item.category}</td>
              <td>£{item.price.toFixed(2)}</td>
              <td>{item.isAvailable ? '✅' : '❌'}</td>
              <td>
                <button onClick={() => { setEditId(item.id); setForm({ name: item.name, description: item.description ?? '', price: String(item.price), category: item.category }); }}>Edit</button>{' '}
                <button onClick={async () => { await updateMenuItem(item.id, { isAvailable: !item.isAvailable }); load(); }}>
                  {item.isAvailable ? 'Disable' : 'Enable'}
                </button>{' '}
                <button onClick={async () => { await deleteMenuItem(item.id); load(); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}