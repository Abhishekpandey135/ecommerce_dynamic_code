import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import api from '../utils/api';

const statusColors = {
  pending: 'text-yellow-700 bg-yellow-50',
  processing: 'text-blue-700 bg-blue-50',
  packed: 'text-indigo-700 bg-indigo-50',
  shipped: 'text-purple-700 bg-purple-50',
  delivered: 'text-green-700 bg-green-50',
  cancelled: 'text-red-700 bg-red-50',
};

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my-orders')
      .then(({ data }) => setOrders(data.orders))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEO title="My Account" url="/dashboard" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="font-playfair text-3xl mb-2">My Account</h1>
        <p className="font-cormorant text-primary tracking-widest uppercase mb-10">Order History</p>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => <div key={i} className="skeleton h-24" />)}
          </div>
        ) : orders.length === 0 ? (
          <div className="card-luxury p-12 text-center">
            <p className="font-cormorant text-xl text-dark/60 mb-6">No orders yet</p>
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card-luxury p-6">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <p className="font-playfair text-lg">{order.orderNumber}</p>
                    <p className="text-sm text-dark/50">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{order.total?.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-1 rounded capitalize ${statusColors[order.status] || 'bg-gray-50'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex gap-3 text-sm">
                      {item.image && <img src={item.image} alt="" className="w-12 h-12 object-cover rounded" />}
                      <div>
                        <p>{item.title}</p>
                        <p className="text-dark/50">Qty: {item.quantity} {item.size && `· Size: ${item.size}`}</p>
                      </div>
                      <span className="ml-auto">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                {order.trackingNumber && (
                  <p className="text-sm text-primary mt-3">Tracking: {order.trackingNumber}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;
