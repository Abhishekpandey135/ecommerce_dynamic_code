import { useEffect, useState } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const emptyCoupon = {
  code: '',
  type: 'percentage',
  value: '',
  minOrderAmount: '0',
  maxDiscount: '',
  usageLimit: '',
  description: '',
  isActive: true,
  isAutoApplied: false,
  validUntil: '',
};

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCoupon);

  const load = () => {
    api.get('/coupons')
      .then(({ data }) => setCoupons(data.coupons))
      .catch(() => toast.error('Failed to load coupons'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCoupon);
    setModalOpen(true);
  };

  const openEdit = (coupon) => {
    setEditing(coupon);
    setForm({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minOrderAmount: coupon.minOrderAmount || 0,
      maxDiscount: coupon.maxDiscount || '',
      usageLimit: coupon.usageLimit || '',
      description: coupon.description || '',
      isActive: coupon.isActive,
      isAutoApplied: coupon.isAutoApplied || false,
      validUntil: coupon.validUntil ? coupon.validUntil.split('T')[0] : '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      value: Number(form.value),
      minOrderAmount: Number(form.minOrderAmount) || 0,
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
      usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
      validUntil: form.validUntil || undefined,
    };
    try {
      if (editing) {
        await api.put(`/coupons/${editing._id}`, payload);
        toast.success('Coupon updated');
      } else {
        await api.post('/coupons', payload);
        toast.success('Coupon created');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this coupon?')) return;
    try {
      await api.delete(`/coupons/${id}`);
      toast.success('Coupon deleted');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-playfair text-2xl">Coupons</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded text-sm">
          <FiPlus size={16} /> Create Coupon
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4">Code</th>
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Value</th>
                <th className="text-left p-4">Min Order</th>
                <th className="text-left p-4">Used</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c._id} className="border-t">
                  <td className="p-4 font-mono font-medium text-primary">{c.code}</td>
                  <td className="p-4 capitalize">{c.type}</td>
                  <td className="p-4">{c.type === 'percentage' ? `${c.value}%` : `₹${c.value}`}</td>
                  <td className="p-4">₹{c.minOrderAmount?.toLocaleString()}</td>
                  <td className="p-4">{c.usedCount || 0}{c.usageLimit ? ` / ${c.usageLimit}` : ''}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100'}`}>
                      {c.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(c)} className="p-1.5 hover:bg-gray-100 rounded"><FiEdit size={16} /></button>
                      <button onClick={() => handleDelete(c._id)} className="p-1.5 hover:bg-red-50 text-accent rounded"><FiTrash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {coupons.length === 0 && <p className="text-center text-gray-500 py-12">No coupons yet. Create one!</p>}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-playfair text-xl">{editing ? 'Edit Coupon' : 'New Coupon'}</h2>
              <button onClick={() => setModalOpen(false)}><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="Coupon Code *" className="w-full border rounded px-3 py-2 text-sm font-mono" />
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border rounded px-3 py-2 text-sm">
                <option value="percentage">Percentage Off</option>
                <option value="flat">Flat Discount (₹)</option>
              </select>
              <input required type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })}
                placeholder="Value *" className="w-full border rounded px-3 py-2 text-sm" />
              <input type="number" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
                placeholder="Min order amount" className="w-full border rounded px-3 py-2 text-sm" />
              {form.type === 'percentage' && (
                <input type="number" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                  placeholder="Max discount (₹)" className="w-full border rounded px-3 py-2 text-sm" />
              )}
              <input type="number" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
                placeholder="Usage limit" className="w-full border rounded px-3 py-2 text-sm" />
              <input type="date" value={form.validUntil} onChange={(e) => setForm({ ...form, validUntil: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm" />
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Description" rows={2} className="w-full border rounded px-3 py-2 text-sm" />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active
              </label>
              <button type="submit" className="w-full bg-primary text-white py-2 rounded text-sm">
                {editing ? 'Update' : 'Create'} Coupon
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCoupons;
