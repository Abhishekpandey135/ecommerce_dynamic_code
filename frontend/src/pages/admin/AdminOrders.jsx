import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  packed: 'bg-indigo-100 text-indigo-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  returned: 'bg-orange-100 text-orange-700',
  refunded: 'bg-gray-100 text-gray-700',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [tracking, setTracking] = useState({ trackingNumber: '', trackingUrl: '', note: '' });

  const load = () => {
    const params = filter ? `?status=${filter}` : '';
    api.get(`/orders${params}`)
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/orders/${id}/status`, {
        status,
        trackingNumber: tracking.trackingNumber,
        trackingUrl: tracking.trackingUrl,
        note: tracking.note,
      });
      setOrders(orders.map((o) => (o._id === id ? data.order : o)));
      if (selected?._id === id) setSelected(data.order);
      toast.success('Order updated');
    } catch {
      toast.error('Update failed');
    }
  };

  const openDetail = async (order) => {
    try {
      const { data } = await api.get(`/orders/admin/${order._id}`);
      setSelected(data.order);
      setTracking({
        trackingNumber: data.order.trackingNumber || '',
        trackingUrl: data.order.trackingUrl || '',
        note: '',
      });
    } catch {
      setSelected(order);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-playfair text-2xl">Orders</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="">All Status</option>
          {Object.keys(statusColors).map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">No orders yet</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4">Order #</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Items</th>
                <th className="text-left p-4">Total</th>
                <th className="text-left p-4">Payment</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t hover:bg-gray-50 cursor-pointer" onClick={() => openDetail(order)}>
                  <td className="p-4 font-medium text-primary">{order.orderNumber}</td>
                  <td className="p-4">
                    <div>{order.user?.firstName} {order.user?.lastName}</div>
                    <div className="text-xs text-gray-500">{order.user?.email}</div>
                  </td>
                  <td className="p-4">{order.items?.length}</td>
                  <td className="p-4 font-medium">₹{order.total?.toLocaleString()}</td>
                  <td className="p-4 capitalize">{order.paymentMethod}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded capitalize ${statusColors[order.status]}`}>{order.status}</span>
                  </td>
                  <td className="p-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
              <div>
                <h2 className="font-playfair text-xl">Order {selected.orderNumber}</h2>
                <p className="text-sm text-gray-500">{new Date(selected.createdAt).toLocaleString()}</p>
              </div>
              <button onClick={() => setSelected(null)}><FiX size={20} /></button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Customer</h4>
                  <p>{selected.user?.firstName} {selected.user?.lastName}</p>
                  <p className="text-gray-500">{selected.user?.email}</p>
                  <p className="text-gray-500">{selected.user?.phone}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Shipping Address</h4>
                  <p>{selected.shippingAddress?.fullName}</p>
                  <p className="text-gray-600">{selected.shippingAddress?.addressLine1}</p>
                  <p className="text-gray-600">{selected.shippingAddress?.city}, {selected.shippingAddress?.state} {selected.shippingAddress?.postalCode}</p>
                  <p className="text-gray-600">{selected.shippingAddress?.phone}</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Items</h4>
                <div className="space-y-2">
                  {selected.items?.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm border-b pb-2">
                      <span>{item.title} × {item.quantity} {item.size && `(${item.size})`}</span>
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-medium mt-3 pt-3 border-t">
                  <span>Total</span>
                  <span>₹{selected.total?.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Update Status</h4>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected._id, e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm"
                >
                  {Object.keys(statusColors).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <input value={tracking.trackingNumber} onChange={(e) => setTracking({ ...tracking, trackingNumber: e.target.value })}
                  placeholder="Tracking number" className="w-full border rounded px-3 py-2 text-sm" />
                <input value={tracking.trackingUrl} onChange={(e) => setTracking({ ...tracking, trackingUrl: e.target.value })}
                  placeholder="Tracking URL" className="w-full border rounded px-3 py-2 text-sm" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
