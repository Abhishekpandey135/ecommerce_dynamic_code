import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import SEO from '../components/common/SEO';
import api from '../utils/api';

const OrderSuccess = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);

  useEffect(() => {
    if (!order && id) {
      api.get(`/orders/${id}`).then(({ data }) => setOrder(data.order)).catch(() => {});
    }
  }, [id, order]);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="font-playfair text-3xl text-gold mb-4">Thank You!</h1>
        <p className="text-dark/70 mb-6">Your order has been placed successfully.</p>
        <Link to="/dashboard" className="btn-primary mr-4">My Orders</Link>
        <Link to="/shop" className="btn-outline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title="Order Confirmed" />
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">✓</div>
        <h1 className="font-playfair text-3xl text-gold mb-2">Order Confirmed!</h1>
        <p className="font-cormorant text-lg text-dark/70 mb-6">Ethnic Wear · Divine Beauty — your order is on its way.</p>

        <div className="card-luxury p-6 text-left mb-8">
          <p className="text-sm text-dark/60">Order Number</p>
          <p className="font-playfair text-xl mb-4">{order.orderNumber}</p>
          <div className="space-y-2 text-sm">
            {order.items?.map((item, i) => (
              <div key={i} className="flex justify-between">
                <span>{item.title} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-medium mt-4 pt-4 border-t">
            <span>Total Paid</span>
            <span>₹{order.total?.toLocaleString()}</span>
          </div>
          <p className="text-xs text-dark/50 mt-4 capitalize">Payment: {order.paymentMethod} · Status: {order.status}</p>
        </div>

        <Link to="/dashboard" className="btn-primary mr-3">Track My Orders</Link>
        <Link to="/shop" className="btn-outline">Shop More</Link>
      </div>
    </>
  );
};

export default OrderSuccess;
