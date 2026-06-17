import { useEffect, useState } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const DEFAULT_SUBCATEGORIES = {
  'Women Clothing': ['Kaftans', 'Cotton Dresses', 'Maxi Dresses', 'Beach Cover Ups', 'Robes', 'Maternity Wear', 'Co-ord Sets'],
  'Home Decor': ['Duvet Covers', 'Quilts', 'Pillow Covers', 'Bed Sheets', 'Table Cloths', 'Napkins', 'Table Runners'],
  'Bags & Accessories': ['Tote Bags', 'Cosmetic Bags', 'Pouches', 'Bandanas', 'Sarongs', 'Pareos'],
  'Jackets & Outerwear': ['Quilted Jackets', 'Kimono Jackets', 'Cotton Shrugs'],
};

const emptyForm = { name: '', description: '', subcategoriesText: '', isActive: true };

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    api.get('/categories?all=true')
      .then(({ data }) => setCategories(data.categories))
      .catch(() => toast.error('Failed to load categories'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      description: cat.description || '',
      subcategoriesText: (cat.subcategories || []).map((s) => s.name).join('\n'),
      isActive: cat.isActive !== false,
    });
    setModalOpen(true);
  };

  const usePreset = (name) => {
    setForm((f) => ({
      ...f,
      name,
      subcategoriesText: (DEFAULT_SUBCATEGORIES[name] || []).join('\n'),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const subcategories = form.subcategoriesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: form.name,
      description: form.description,
      subcategories,
      isActive: form.isActive,
    };

    try {
      if (editing) {
        await api.put(`/categories/${editing._id}`, payload);
        toast.success('Category updated');
      } else {
        await api.post('/categories', payload);
        toast.success('Category created');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category? Products may become orphaned.')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-playfair text-2xl">Categories</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded text-sm">
          <FiPlus size={16} /> Add Category
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : (
        <div className="grid gap-4">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white rounded-lg shadow p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-playfair text-lg">{cat.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {(cat.subcategories || []).map((sub) => (
                      <span key={sub.slug || sub.name} className="text-xs bg-background border border-secondary/40 px-2 py-1 rounded">
                        {sub.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${cat.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100'}`}>
                    {cat.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <button onClick={() => openEdit(cat)} className="p-2 hover:bg-gray-100 rounded"><FiEdit size={16} /></button>
                  <button onClick={() => handleDelete(cat._id)} className="p-2 hover:bg-red-50 text-accent rounded"><FiTrash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-playfair text-xl">{editing ? 'Edit Category' : 'New Category'}</h2>
              <button onClick={() => setModalOpen(false)}><FiX size={20} /></button>
            </div>

            {!editing && (
              <div className="flex flex-wrap gap-2 mb-4">
                {Object.keys(DEFAULT_SUBCATEGORIES).map((name) => (
                  <button key={name} type="button" onClick={() => usePreset(name)}
                    className="text-xs border border-primary text-primary px-2 py-1 rounded hover:bg-primary hover:text-white">
                    Use: {name}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Category name" className="w-full border rounded px-3 py-2 text-sm" />
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Description" rows={2} className="w-full border rounded px-3 py-2 text-sm" />
              <div>
                <label className="text-sm font-medium">Subcategories (one per line)</label>
                <textarea value={form.subcategoriesText} onChange={(e) => setForm({ ...form, subcategoriesText: e.target.value })}
                  rows={8} className="w-full border rounded px-3 py-2 text-sm mt-1" />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                Active
              </label>
              <button type="submit" className="w-full bg-primary text-white py-2 rounded text-sm">
                {editing ? 'Update Category' : 'Create Category'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
