import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { FiPackage, FiShoppingCart, FiUsers, FiDollarSign } from 'react-icons/fi';
import api from '../utils/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-semibold mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-full ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard')
      .then(({ data }) => setData(data))
      .catch(() => setData({
        stats: { totalOrders: 0, totalCustomers: 0, totalProducts: 0, totalRevenue: 0, pendingReviews: 0, lowStockCount: 0 },
        recentOrders: [],
        monthlyRevenue: [],
      }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="animate-pulse h-64 bg-gray-200 rounded" />;

  const stats = data?.stats || {};
  const chartData = (data?.monthlyRevenue || []).map((m) => ({
    name: `${m._id?.month}/${m._id?.year}`,
    revenue: m.revenue,
    orders: m.orders,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={FiDollarSign} label="Total Revenue" value={`₹${(stats.totalRevenue || 0).toLocaleString()}`} color="bg-gold" />
        <StatCard icon={FiShoppingCart} label="Total Orders" value={stats.totalOrders || 0} color="bg-primary" />
        <StatCard icon={FiUsers} label="Customers" value={stats.totalCustomers || 0} color="bg-accent" />
        <StatCard icon={FiPackage} label="Products" value={stats.totalProducts || 0} color="bg-dark" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-playfair text-lg mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#B8860B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-playfair text-lg mb-4">Orders by Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#A86A3D" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="font-playfair text-lg">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4">Order</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Total</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recentOrders || []).map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4 font-medium">{order.orderNumber}</td>
                  <td className="p-4">{order.user?.firstName} {order.user?.lastName}</td>
                  <td className="p-4">₹{order.total?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 text-xs rounded bg-secondary/30 capitalize">{order.status}</span>
                  </td>
                  <td className="p-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {stats.lowStockCount > 0 && (
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <p className="text-accent font-medium">⚠ {stats.lowStockCount} products are low on stock</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
