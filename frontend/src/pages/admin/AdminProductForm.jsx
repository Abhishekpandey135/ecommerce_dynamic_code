import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    price: '',
    compareAtPrice: '',
    discount: '',
    category: '',
    subcategory: '',
    collection: '',
    stock: '10',
    sizes: 'S, M, L, XL',
    tags: 'boho, block print, handmade',
    imageUrls: '',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    isTrending: false,
    isActive: true,
  });

  useEffect(() => {
    Promise.all([
      api.get('/categories?all=true'),
      api.get('/collections/all'),
    ]).then(([catRes, colRes]) => {
      setCategories(catRes.data.categories);
      setCollections(colRes.data.collections);
    });
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/products/manage/${id}`)
      .then(({ data }) => {
        const p = data.product;
        setForm({
          title: p.title || '',
          shortDescription: p.shortDescription || '',
          description: p.description || '',
          price: p.price || '',
          compareAtPrice: p.compareAtPrice || '',
          discount: p.discount || '',
          category: p.category?._id || p.category || '',
          subcategory: p.subcategory || '',
          collection: p.collection?._id || p.collection || '',
          stock: p.stock ?? 10,
          sizes: (p.sizes || []).join(', '),
          tags: (p.tags || []).join(', '),
          imageUrls: (p.images || []).map((i) => i.url).join('\n'),
          isFeatured: p.isFeatured || false,
          isBestSeller: p.isBestSeller || false,
          isNewArrival: p.isNewArrival || false,
          isTrending: p.isTrending || false,
          isActive: p.isActive !== false,
        });
      })
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const selectedCategory = categories.find((c) => c._id === form.category);
  const subcategories = selectedCategory?.subcategories || [];

  const urlPreviews = form.imageUrls
    .split('\n')
    .map((u) => u.trim())
    .filter(Boolean);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const valid = files.filter((f) => f.type.startsWith('image/'));
    if (valid.length < files.length) toast.error('Only image files are allowed');
    setImageFiles((prev) => [...prev, ...valid].slice(0, 10));
    e.target.value = '';
  };

  const removeFile = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeUrl = (index) => {
    const urls = urlPreviews.filter((_, i) => i !== index);
    setForm((f) => ({ ...f, imageUrls: urls.join('\n') }));
  };

  const buildFormData = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (key === 'collection' && !value) return;
      if (key === 'subcategory' && !value) return;
      if (key === 'compareAtPrice' && value === '') return;
      if (key === 'discount' && value === '') return;
      if (typeof value === 'boolean') {
        fd.append(key, String(value));
      } else {
        fd.append(key, value);
      }
    });
    imageFiles.forEach((file) => fd.append('images', file));
    return fd;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!urlPreviews.length && !imageFiles.length) {
      toast.error('Add at least one image (upload or URL)');
      return;
    }

    setSaving(true);
    try {
      const payload = buildFormData();
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="animate-pulse h-64 bg-gray-200 rounded" />;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/products" className="text-sm text-primary hover:underline">← Back</Link>
        <h1 className="font-playfair text-2xl">{isEdit ? 'Edit Product' : 'Add Product'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
        <input name="title" required value={form.title} onChange={handleChange} placeholder="Product title *"
          className="w-full border rounded px-3 py-2 text-sm" />

        <textarea name="shortDescription" required value={form.shortDescription} onChange={handleChange}
          placeholder="Short description *" rows={2} className="w-full border rounded px-3 py-2 text-sm" />

        <textarea name="description" value={form.description} onChange={handleChange}
          placeholder="Full description" rows={4} className="w-full border rounded px-3 py-2 text-sm" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <input name="price" type="number" required value={form.price} onChange={handleChange} placeholder="Price *"
            className="border rounded px-3 py-2 text-sm" />
          <input name="compareAtPrice" type="number" value={form.compareAtPrice} onChange={handleChange} placeholder="Compare price"
            className="border rounded px-3 py-2 text-sm" />
          <input name="discount" type="number" value={form.discount} onChange={handleChange} placeholder="Discount %"
            className="border rounded px-3 py-2 text-sm" />
          <input name="stock" type="number" required value={form.stock} onChange={handleChange} placeholder="Stock *"
            className="border rounded px-3 py-2 text-sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select name="category" required value={form.category} onChange={handleChange} className="border rounded px-3 py-2 text-sm">
            <option value="">Select Category *</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <select name="subcategory" value={form.subcategory} onChange={handleChange} className="border rounded px-3 py-2 text-sm">
            <option value="">Subcategory</option>
            {subcategories.map((s) => (
              <option key={s.slug || s.name} value={s.name}>{s.name}</option>
            ))}
          </select>
          <select name="collection" value={form.collection} onChange={handleChange} className="border rounded px-3 py-2 text-sm">
            <option value="">Collection (optional)</option>
            {collections.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>

        <input name="sizes" value={form.sizes} onChange={handleChange} placeholder="Sizes (comma separated)"
          className="w-full border rounded px-3 py-2 text-sm" />
        <input name="tags" value={form.tags} onChange={handleChange} placeholder="Tags (comma separated)"
          className="w-full border rounded px-3 py-2 text-sm" />

        <div className="border rounded-lg p-4 space-y-4">
          <label className="text-sm font-medium block">Product Images *</label>

          <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
            <FiUpload size={24} className="text-primary" />
            <span className="text-sm text-gray-600">Click to upload images (max 10, 5MB each)</span>
            <span className="text-xs text-gray-400">JPG, PNG, WEBP supported</span>
            <input type="file" accept="image/*" multiple onChange={handleFileSelect} className="hidden" />
          </label>

          {(imageFiles.length > 0 || urlPreviews.length > 0) && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {imageFiles.map((file, i) => (
                <div key={`file-${file.name}-${i}`} className="relative group aspect-square rounded overflow-hidden border">
                  <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeFile(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiX size={14} />
                  </button>
                  <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] px-1 truncate">Upload</span>
                </div>
              ))}
              {urlPreviews.map((url, i) => (
                <div key={`url-${i}`} className="relative group aspect-square rounded overflow-hidden border">
                  <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = ''; e.target.className = 'hidden'; }} />
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100 -z-10">
                    <FiImage className="text-gray-400" />
                  </div>
                  <button type="button" onClick={() => removeUrl(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiX size={14} />
                  </button>
                  <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] px-1 truncate">URL</span>
                </div>
              ))}
            </div>
          )}

          <div>
            <label className="text-xs text-gray-500 block mb-1">Or paste image URLs (one per line)</label>
            <textarea name="imageUrls" value={form.imageUrls} onChange={handleChange} rows={3}
              placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
              className="w-full border rounded px-3 py-2 text-sm" />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          {['isFeatured', 'isBestSeller', 'isNewArrival', 'isTrending', 'isActive'].map((key) => (
            <label key={key} className="flex items-center gap-2">
              <input type="checkbox" name={key} checked={form[key]} onChange={handleChange} />
              {key.replace('is', '')}
            </label>
          ))}
        </div>

        <button type="submit" disabled={saving} className="w-full bg-primary text-white py-3 rounded text-sm font-medium">
          {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default AdminProductForm;
