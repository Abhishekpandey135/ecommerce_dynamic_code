import { useEffect, useState } from 'react';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products?limit=50')
      .then(({ data }) => setProducts(data.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      toast.success('Product deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-playfair text-2xl">Products</h1>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded text-sm">
          <FiPlus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4">Product</th>
                <th className="text-left p-4">Category</th>
                <th className="text-left p-4">Price</th>
                <th className="text-left p-4">Stock</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0]?.url || '/logo.png'}
                        alt=""
                        className="w-10 h-10 object-cover rounded"
                      />
                      <span className="font-medium">{product.title}</span>
                    </div>
                  </td>
                  <td className="p-4">{product.category?.name || product.subcategory}</td>
                  <td className="p-4">₹{product.price?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={product.stock <= 5 ? 'text-accent font-medium' : ''}>{product.stock}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded ${product.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100'}`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-gray-100 rounded"><FiEdit size={16} /></button>
                      <button onClick={() => handleDelete(product._id)} className="p-1.5 hover:bg-red-50 text-accent rounded">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Products;
