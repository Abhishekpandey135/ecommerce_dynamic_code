import { useEffect, useState } from 'react';
import { FiX, FiMail, FiPhone, FiShoppingBag } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [orders, setOrders] = useState([]);

  const load = () => {
    api.get('/customers')
      .then(({ data }) => setCustomers(data.customers))
      .catch(() => toast.error('Failed to load customers'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCustomer = async (customer) => {
    setSelected(customer);
    try {
      const { data } = await api.get(`/customers/${customer._id}/orders`);
      setOrders(data.orders);
    } catch {
      setOrders([]);
    }
  };

  const toggleStatus = async (id) => {
    try {
      const { data } = await api.put(`/customers/${id}/toggle-status`);
      setCustomers(customers.map((c) => (c._id === id ? { ...c, isActive: data.user.isActive } : c)));
      if (selected?._id === id) setSelected({ ...selected, isActive: data.user.isActive });
      toast.success(data.user.isActive ? 'Customer activated' : 'Customer deactivated');
    } catch {
      toast.error('Update failed');
    }
  };

  const filtered = customers.filter((c) =>
    `${c.firstName} ${c.lastName} ${c.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="font-playfair text-2xl">Customers</h1>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers..."
          className="border rounded px-3 py-2 text-sm w-64"
        />
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Contact</th>
                <th className="text-left p-4">Orders</th>
                <th className="text-left p-4">Total Spent</th>
                <th className="text-left p-4">Joined</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c._id} className="border-t hover:bg-gray-50">
                  <td className="p-4">
                    <button onClick={() => openCustomer(c)} className="font-medium text-primary hover:underline text-left">
                      {c.firstName} {c.lastName}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-gray-600"><FiMail size={12} /> {c.email}</div>
                    {c.phone && <div className="flex items-center gap-1 text-gray-500 text-xs mt-1"><FiPhone size={12} /> {c.phone}</div>}
                  </td>
                  <td className="p-4">{c.orderCount || 0}</td>
                  <td className="p-4">₹{(c.totalSpent || 0).toLocaleString()}</td>
                  <td className="p-4 text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded ${c.isActive !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {c.isActive !== false ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <button onClick={() => toggleStatus(c._id)} className="text-xs text-primary hover:underline">
                      {c.isActive !== false ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-12">No customers found</p>
          )}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="font-playfair text-xl">{selected.firstName} {selected.lastName}</h2>
              <button onClick={() => setSelected(null)}><FiX size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-600">{selected.email}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded"><p className="text-gray-500">Orders</p><p className="font-medium text-lg">{selected.orderCount || 0}</p></div>
                <div className="bg-gray-50 p-3 rounded"><p className="text-gray-500">Total Spent</p><p className="font-medium text-lg">₹{(selected.totalSpent || 0).toLocaleString()}</p></div>
              </div>
              <h3 className="font-medium flex items-center gap-2"><FiShoppingBag size={16} /> Order History</h3>
              {orders.length === 0 ? (
                <p className="text-sm text-gray-500">No orders yet</p>
              ) : (
                <div className="space-y-2">
                  {orders.map((o) => (
                    <div key={o._id} className="flex justify-between text-sm border-b pb-2">
                      <div>
                        <p className="font-medium">{o.orderNumber}</p>
                        <p className="text-gray-500 text-xs">{new Date(o.createdAt).toLocaleDateString()} · {o.status}</p>
                      </div>
                      <span className="font-medium">₹{o.total?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCustomers;
